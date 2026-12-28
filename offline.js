/* J L PUBLIC SCHOOL Offline Engine v1
   Local IndexedDB snapshots + authenticated outbox.
   Only attendance, homework and results writes are queueable in this release. */
(function () {
  "use strict";
  const DB_NAME = "jlps-offline-v1";
  const SNAP = "snapshots";
  const OUTBOX = "outbox";
  let dbPromise = null, client = null, userId = null, running = false;

  function openDb() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) return reject(new Error("IndexedDB unavailable"));
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(SNAP)) db.createObjectStore(SNAP, { keyPath: "key" });
        if (!db.objectStoreNames.contains(OUTBOX)) {
          const s = db.createObjectStore(OUTBOX, { keyPath: "id" });
          s.createIndex("user_id", "user_id", { unique: false });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return dbPromise;
  }
  async function request(store, mode, action) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(store, mode);
      const req = action(tx.objectStore(store));
      if (req) {
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      } else {
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => reject(tx.error);
      }
    });
  }
  const put = (store, value) => request(store, "readwrite", s => s.put(value));
  const get = (store, key) => request(store, "readonly", s => s.get(key));
  const all = store => request(store, "readonly", s => s.getAll());
  const del = (store, key) => request(store, "readwrite", s => s.delete(key));

  function networkError(error) {
    const m = String(error && error.message || error || "").toLowerCase();
    return !navigator.onLine || /failed to fetch|fetch failed|network|offline|load failed|timeout|connection/.test(m);
  }
  async function snapshot(key, value) {
    if (!userId) return;
    if (arguments.length > 1) {
      await put(SNAP, { key: userId + ":" + key, user_id: userId, name: key, data: value, saved_at: new Date().toISOString() });
      return value;
    }
    const row = await get(SNAP, userId + ":" + key);
    return row ? row.data : null;
  }
  async function queue(table, rows, conflict, baseline) {
    if (!userId) throw new Error("A signed-in account is required for offline saving.");
    const item = {
      id: crypto.randomUUID(), user_id: userId, kind: table === "results" ? "insert" : "upsert", table,
      rows: rows.map(row => ({ ...row, id: row.id || crypto.randomUUID() })),
      conflict: conflict || null, baseline: baseline || null,
      status: "pending", created_at: new Date().toISOString()
    };
    await put(OUTBOX, item);
    await renderStatus();
    return item;
  }
  async function rpc(name, args) {
    if (name !== "principal_upsert_teacher_assignment") throw new Error("This Principal action is not approved for offline queuing.");
    if (!userId) throw new Error("A signed-in account is required for this offline action.");
    if (!navigator.onLine) {
      const assignments=await snapshot("teacherAssignments")||[];
      const existing=assignments.find(x=>x.teacher_user_id===args.p_teacher_user_id&&x.class_id===args.p_class_id);
      await put(OUTBOX,{id:crypto.randomUUID(),user_id:userId,kind:"rpc",rpc:name,args,baseline:existing?.assignment_type??null,status:"pending",created_at:new Date().toISOString()});
      await renderStatus();
      return {offline:true};
    }
    const result=await client.rpc(name,args);
    if(!result.error) return {offline:false,data:result.data};
    if(!networkError(result.error)) throw result.error;
    const assignments=await snapshot("teacherAssignments")||[];
    const existing=assignments.find(x=>x.teacher_user_id===args.p_teacher_user_id&&x.class_id===args.p_class_id);
    await put(OUTBOX,{id:crypto.randomUUID(),user_id:userId,kind:"rpc",rpc:name,args,baseline:existing?.assignment_type??null,status:"pending",created_at:new Date().toISOString()});
    await renderStatus();
    return {offline:true};
  }
  async function mergeOfflineSnapshot(table, rows) {
    const now = new Date().toISOString();
    if (table === "attendance") {
      for (const row of rows) {
        const key = "attendance:" + row.class_id + ":" + row.attendance_date;
        const current = await snapshot(key) || [];
        const next = current.filter(x => x.student_id !== row.student_id);
        next.push({ student_id: row.student_id, status: row.status });
        await snapshot(key, next);
      }
      const history = await snapshot("attendanceHistory") || [];
      const rosterById = new Map();
      for (const row of rows) {
        const roster = await snapshot("roster:" + row.class_id) || [];
        roster.forEach(x => rosterById.set(x.id, x));
      }
      const classes = await snapshot("classes") || [];
      const classMap = new Map(classes.map(x => [x.id, x]));
      let next = history.slice();
      for (const row of rows) {
        const st = rosterById.get(row.student_id) || {};
        const cls = classMap.get(row.class_id) || {};
        next = next.filter(x => !(x.student_id === row.student_id && x.attendance_date === row.attendance_date));
        next.push({ ...row, created_at: now, students: { full_name: st.full_name }, classes: { class_name: cls.class_name, section: cls.section } });
      }
      await snapshot("attendanceHistory", next);
    } else if (table === "homework") {
      const current = await snapshot("homework") || [];
      const classes = await snapshot("classes") || [];
      const classMap = new Map(classes.map(x => [x.id, x]));
      const next = current.slice();
      for (const row of rows) {
        next.push({ ...row, created_at: now, classes: classMap.get(row.class_id) || null });
      }
      await snapshot("homework", next);
    } else if (table === "results") {
      const current = await snapshot("results") || [];
      const next = current.slice();
      const classes = await snapshot("classes") || [];
      for (const row of rows) {
        let st = {};
        for (const cls of classes) {
          const roster = await snapshot("roster:" + cls.id) || [];
          st = roster.find(x => x.id === row.student_id) || st;
          if (st.id) break;
        }
        const cls = classes.find(x => x.id === st.class_id) || {};
        next.push({ ...row, created_at: now, students: { full_name: st.full_name, admission_number: st.admission_number, classes: { class_name: cls.class_name, section: cls.section } } });
      }
      await snapshot("results", next);
    }
  }
  async function attendanceBaseline(rows) {
    const baseline=[];
    const cache=new Map();
    for(const row of rows) {
      const key="attendance:"+row.class_id+":"+row.attendance_date;
      if(!cache.has(key))cache.set(key,await snapshot(key)||[]);
      const old=(cache.get(key)||[]).find(x=>x.student_id===row.student_id);
      baseline.push({student_id:row.student_id,class_id:row.class_id,attendance_date:row.attendance_date,status:old?.status??null});
    }
    return baseline;
  }
  async function save(table, rows, conflict) {
    if (!["attendance", "homework", "results"].includes(table)) throw new Error("Offline saving is not enabled for this module.");
    const payload = rows.map(row => ({ ...row, id: row.id || crypto.randomUUID() }));
    const baseline = table==="attendance" ? await attendanceBaseline(payload) : null;
    if (!navigator.onLine) {
      await queue(table, payload, conflict, baseline);
      await mergeOfflineSnapshot(table, payload);
      return { offline: true, rows: payload };
    }
    const result = table === "results"
      ? await client.from(table).insert(payload)
      : await client.from(table).upsert(payload, conflict ? { onConflict: conflict } : {});
    if (!result.error) return { offline: false, rows: payload };
    if (!networkError(result.error)) throw result.error;
    await queue(table, payload, conflict, baseline);
    await mergeOfflineSnapshot(table, payload);
    return { offline: true, rows: payload };
  }
  async function pending() {
    if (!userId) return [];
    return (await all(OUTBOX)).filter(x => x.user_id === userId && x.status === "pending").sort((a,b) => a.created_at.localeCompare(b.created_at));
  }
  async function sync() {
    if (running || !navigator.onLine || !client || !userId) return;
    running = true;
    try {
      const list = await pending();
      for (const item of list) {
        let result;
        if(item.kind==="rpc") {
          if(item.rpc==="principal_upsert_teacher_assignment" && item.baseline!==undefined) {
            const check=await client.from("teacher_assignments").select("assignment_type").eq("teacher_user_id",item.args.p_teacher_user_id).eq("class_id",item.args.p_class_id).maybeSingle();
            if(check.error) result=check;
            else {
              const currentType=check.data?.assignment_type??null;
              if(currentType===item.args.p_assignment_type) { await del(OUTBOX,item.id); continue; }
              if(currentType!==(item.baseline??null)) {
                item.status="blocked";item.last_error="Conflict: this teacher's class assignment changed on another device. The Principal must review the current assignment online.";item.failed_at=new Date().toISOString();await put(OUTBOX,item);continue;
              }
            }
          }
          if(!result) {
            result=await client.rpc(item.rpc,item.args);
            if(!result.error && result.data && result.data.success===false) result.error=new Error(result.data.error||"Server ne action reject kiya.");
          }
        } else {
          if(item.kind==="insert") {
            const ids=item.rows.map(row=>row.id).filter(Boolean);
            const existing=ids.length
              ? await client.from(item.table).select("id").in("id",ids)
              : {data:[],error:null};
            if(existing.error) result=existing;
            else {
              const found=new Set((existing.data||[]).map(row=>row.id));
              const missing=item.rows.filter(row=>!found.has(row.id));
              if(!missing.length) { await del(OUTBOX,item.id); continue; }
              result=await client.from(item.table).insert(missing);
            }
          }
          if(item.kind!=="insert" && item.table==="attendance" && Array.isArray(item.baseline)) {
            const groups=new Map();
            item.baseline.forEach(x=>{const k=x.class_id+":"+x.attendance_date;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(x);});
            let conflictFound=false;
            for(const group of groups.values()) {
              const ids=group.map(x=>x.student_id);
              const current=await client.from("attendance").select("student_id,status").in("student_id",ids).eq("attendance_date",group[0].attendance_date);
              if(current.error){result=current;break;}
              const currentMap=new Map((current.data||[]).map(x=>[x.student_id,x.status]));
              const desiredMap=new Map(item.rows.map(x=>[x.student_id,x.status]));
              if(group.some(x=>{
                const serverStatus=currentMap.get(x.student_id)??null;
                const desiredStatus=desiredMap.get(x.student_id)??null;
                return serverStatus!==(x.status??null) && serverStatus!==desiredStatus;
              })) { conflictFound=true;break; }
            }
            if(conflictFound) {
              item.status="blocked";item.last_error="Conflict: attendance changed on another device. Sync did not overwrite the newer data. The Principal or Teacher must review it online.";item.failed_at=new Date().toISOString();await put(OUTBOX,item);continue;
            }
          }
          if(!result && item.kind!=="insert") {
            const opts = item.conflict ? { onConflict: item.conflict } : {};
            result = await client.from(item.table).upsert(item.rows, opts);
          }
        }
        if (!result.error) {
          if(item.table==="attendance"&&Array.isArray(item.rows)){
            const groups=new Map();
            item.rows.forEach(row=>{
              const key=row.class_id+":"+row.attendance_date;
              if(!groups.has(key))groups.set(key,{classId:row.class_id,date:row.attendance_date});
            });
            const cachedClasses=await snapshot("classes")||[];
            for(const group of groups.values()){
              let yearId=cachedClasses.find(cls=>cls.id===group.classId)?.academic_year_id||null;
              if(!yearId){
                const classResult=await client.from("classes").select("academic_year_id").eq("id",group.classId).maybeSingle();
                if(!classResult.error)yearId=classResult.data?.academic_year_id||null;
              }
              if(yearId){
                try{
                  const alert=await client.functions.invoke("send-attendance-alert",{
                    body:{class_id:group.classId,attendance_date:group.date,academic_year_id:yearId}
                  });
                  if(alert.error||alert.data?.success===false)console.warn("Synced attendance alert could not be sent:",alert.error||alert.data?.error);
                }catch(alertError){console.warn("Synced attendance alert could not be sent:",alertError);}
              }
            }
          }
          await del(OUTBOX, item.id);
          result=null;
        } else if (networkError(result.error)) {
          break;
        } else {
          item.status = "blocked";
          item.last_error = String(result.error.message || result.error);
          item.failed_at = new Date().toISOString();
          await put(OUTBOX, item);
        }
      }
    } catch (e) { console.warn("JLPS offline sync:", e); }
    finally { running = false; await renderStatus(); }
  }
  async function counts() {
    if (!userId) return { pending: 0, blocked: 0 };
    const rows = (await all(OUTBOX)).filter(x => x.user_id === userId);
    return { pending: rows.filter(x => x.status === "pending").length, blocked: rows.filter(x => x.status === "blocked").length };
  }
  async function renderStatus() {
    const el = document.getElementById("jlpsOfflineStatus");
    if (!el) return;
    const c = await counts();
    const label = document.getElementById("jlpsOfflineStatusText");
    if (label) label.textContent = (navigator.onLine ? "🟢 Online" : "🔴 Offline") + " · " +
      (c.pending ? c.pending + " changes waiting to sync" : "All changes are synced") +
      (c.blocked ? " · " + c.blocked + " changes need review" : "");
    const btn = document.getElementById("jlpsSyncNow");
    if (btn) {
      btn.disabled = !navigator.onLine || running;
      btn.textContent = c.blocked ? "Review Sync Issues" : "Sync Now";
    }
  }
  function attachStatus() {
    const header = document.querySelector(".portal-topbar");
    if (!header) return;
    if (!document.getElementById("jlpsOfflineStatus")) {
      const bar = document.createElement("div");
      bar.id = "jlpsOfflineStatus";
      bar.style.cssText = "padding:8px 14px;background:#eef4fb;color:#173b63;font-size:13px;border-bottom:1px solid #d8e2ee;display:flex;align-items:center;gap:12px;flex-wrap:wrap";
      bar.innerHTML = '<span id="jlpsOfflineStatusText"></span><button id="jlpsSyncNow" type="button" style="padding:5px 9px;border:1px solid #b8c7d9;border-radius:7px;background:white;color:#123b70">Sync Now</button>';
      header.insertAdjacentElement("afterend", bar);
      document.getElementById("jlpsSyncNow").addEventListener("click", async () => {
        const issues=(await all(OUTBOX)).filter(x=>x.user_id===userId&&x.status==="blocked");
        if(issues.length) {
          alert(issues.map((x,i)=>(i+1)+". "+(x.last_error||"Sync needs review")).join("\n\n"));
          return;
        }
        await sync();
      });
    }
    renderStatus();
  }
  async function clearUserSnapshots() {
    if (!userId) return;
    const rows = (await all(SNAP)).filter(x => x.user_id === userId);
    for (const row of rows) await del(SNAP, row.key);
  }
  window.JLPSOffline = {
    init(sbClient) { client = sbClient; },
    setUserId(id) { userId = id || null; },
    setUser(profile) { userId = profile && profile.user_id || null; attachStatus(); if (navigator.onLine) sync(); },
    snapshot,
    save,
    rpc,
    pending,
    sync,
    renderStatus,
    clearUserSnapshots,
    isNetworkError: networkError
  };
  window.addEventListener("online", () => { sync(); renderStatus(); });
  window.addEventListener("offline", renderStatus);
})();
