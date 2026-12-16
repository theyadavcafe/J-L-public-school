
// J L PUBLIC SCHOOL - Principal Dashboard

const sb = window.supabase.createClient(
  window.SUPABASE_URL,
  window.SUPABASE_PUBLISHABLE_KEY,
  {
    auth: {
      autoRefreshToken: true,
      persistSession: true
    }
  }
);

const modules = [
  { name: "Students", icon: "🎓", desc: "Student admission aur records" },
  { name: "Teachers", icon: "👩‍🏫", desc: "Teacher accounts aur details" },
  { name: "Classes", icon: "🏫", desc: "Classes aur sections" },
  { name: "Attendance", icon: "📋", desc: "Daily student attendance" },
  { name: "Homework", icon: "📚", desc: "Homework aur assignments" },
  { name: "Fees", icon: "💰", desc: "Fees aur payment records" },
  { name: "Results", icon: "📊", desc: "Exam results aur marks" },
  { name: "Timetable", icon: "🕒", desc: "Class timetable" },
  { name: "Notices", icon: "📢", desc: "School announcements" },
  { name: "Academic Years", icon: "📅", desc: "Session aur yearly records" }
];

function safe(value) {
  return String(value || "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function addDashboardStyles() {
  if (document.getElementById("dashboard-styles")) return;

  const style = document.createElement("style");
  style.id = "dashboard-styles";
  style.textContent = `
    body { margin:0; background:#f1f5f9; font-family:Arial,sans-serif; }
    .dash-header {
      background:#123b70;color:white;padding:18px 5%;
      display:flex;justify-content:space-between;align-items:center;
      gap:12px;flex-wrap:wrap;
    }
    .dash-header h2 { margin:0;font-size:22px; }
    .dash-header p { margin:5px 0 0;font-size:13px; }
    .logout-btn {
      background:#dc3545;color:white;border:0;border-radius:7px;
      padding:11px 18px;cursor:pointer;font-weight:bold;
    }
    .dash-container { max-width:1200px;margin:auto;padding:25px 18px; }
    .welcome-box {
      background:white;padding:22px;border-radius:12px;
      margin-bottom:22px;box-shadow:0 3px 12px #0000000c;
    }
    .welcome-box h2 { color:#123b70;margin:0 0 8px; }
    .dash-grid {
      display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));
      gap:16px;
    }
    .dash-card {
      background:white;border:1px solid #e2e8f0;border-radius:12px;
      padding:22px;text-align:left;cursor:pointer;
      box-shadow:0 3px 12px #00000009;transition:.2s;
    }
    .dash-card:hover { transform:translateY(-3px);border-color:#2563eb; }
    .dash-icon { font-size:30px; }
    .dash-card h3 { margin:12px 0 6px;color:#123b70; }
    .dash-card p { margin:0;color:#64748b;font-size:13px; }
    .module-panel {
      background:white;border-radius:12px;padding:22px;
      margin-top:22px;min-height:170px;
    }
    .back-btn {
      border:0;background:#e2e8f0;padding:10px 15px;
      border-radius:7px;cursor:pointer;margin-bottom:15px;
    }
    .module-panel h2 { color:#123b70; }
    .module-panel p { line-height:1.7;color:#475569; }
    @media(max-width:600px) {
      .dash-header h2 { font-size:18px; }
      .dash-container { padding:16px 12px; }
    }
  `;
  document.head.appendChild(style);
}


async function openModule(moduleName) {
  const content = document.getElementById("dashboard-content");

  if (moduleName === "Classes") {
    content.innerHTML = `
      <h2>Classes Management</h2>
      <p>Academic Year: 2026-2027</p>

      <form id="classForm">
        <label>Class Name</label>
        <select id="className" required>
          <option value="">Select Class</option>
          ${["Nursery","LKG","UKG","Class 1","Class 2","Class 3","Class 4","Class 5","Class 6","Class 7","Class 8","Class 9","Class 10"].map(c => `<option>${c}</option>`).join("")}
        </select>

        <label>Section</label>
        <input id="sectionName" placeholder="A / B / C / D" required maxlength="5">

        <button type="submit">Add Class / Section</button>
      </form>

      <div id="classMessage"></div>
      <div id="classList">Loading classes...</div>
    `;

    const loadClasses = async () => {
      const { data, error } = await supabase
        .from("classes")
        .select("id,class_name,section,is_active")
        .order("class_name");

      const list = document.getElementById("classList");
      if (error) {
        list.textContent = "Error: " + error.message;
        return;
      }

      list.innerHTML = data.map(c => `
        <div style="padding:10px;border-bottom:1px solid #ddd">
          <b>${c.class_name} - ${c.section}</b>
          <span>${c.is_active ? "Active" : "Inactive"}</span>
          <button onclick="toggleClass('${c.id}',${c.is_active})">
            ${c.is_active ? "Deactivate" : "Activate"}
          </button>
        </div>
      `).join("");
    };

    document.getElementById("classForm").addEventListener("submit", async (e) => {
      e.preventDefault();

      const class_name = document.getElementById("className").value;
      const section = document.getElementById("sectionName").value.trim().toUpperCase();
      const msg = document.getElementById("classMessage");

      const { data: year, error: yearError } = await supabase
        .from("academic_years")
        .select("id")
        .eq("name", "2026-2027")
        .single();

      if (yearError) {
        msg.textContent = yearError.message;
        return;
      }

      const { error } = await supabase.from("classes").insert({
        academic_year_id: year.id,
        class_name,
        section,
        is_active: true
      });

      msg.textContent = error ? error.message : "Class / Section added successfully!";
      if (!error) {
        document.getElementById("classForm").reset();
        loadClasses();
      }
    });

    await loadClasses();
    return;
  }

  content.innerHTML = `
    <h2>${moduleName}</h2>
    <p>${moduleName} management section.</p>
    <p>Is module ka working feature agle steps mein banega.</p>
  `;
}

async function toggleClass(id, currentStatus) {
  const { error } = await supabase
    .from("classes")
    .update({ is_active: !currentStatus })
    .eq("id", id);

  if (error) {
    alert(error.message);
    return;
  }

  openModule("Classes");
}



checkSession();
window.login = login;
window.logout = logout;
