
// J L PUBLIC SCHOOL - Complete Login & Dashboard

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
  { name: "Students", icon: "🎓", desc: "Student admission aur records", roles: ["principal", "teacher"] },
  { name: "Teachers", icon: "👩‍🏫", desc: "Teacher details", roles: ["principal"] },
  { name: "Classes", icon: "🏫", desc: "Classes aur sections", roles: ["principal"] },
  { name: "Attendance", icon: "📋", desc: "Daily student attendance", roles: ["principal", "teacher", "parent", "student"] },
  { name: "Homework", icon: "📚", desc: "Homework aur assignments", roles: ["principal", "teacher", "parent", "student"] },
  { name: "Fees", icon: "💰", desc: "Fees aur payment records", roles: ["principal", "teacher", "parent"] },
  { name: "Results", icon: "📊", desc: "Exam results aur marks", roles: ["principal", "teacher", "parent", "student"] },
  { name: "Timetable", icon: "🕒", desc: "Class timetable", roles: ["principal", "teacher", "parent", "student"] },
  { name: "Notices", icon: "📢", desc: "School announcements", roles: ["principal", "teacher", "parent", "student"] },
  { name: "Academic Years", icon: "📅", desc: "Session aur yearly records", roles: ["principal"] }
];

let currentProfile = null;

function safe(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function showMessage(message, isError = true) {
  const element = document.getElementById("message");
  if (element) {
    element.textContent = message;
    element.style.color = isError ? "#dc2626" : "#15803d";
  }
}

async function getProfile(userId) {
  const { data, error } = await sb
    .from("profiles")
    .select("*")
    .eq("user_id", userId)
    .single();

  if (error) throw error;
  return data;
}

// LOGIN
async function login() {
  const email = document.getElementById("email")?.value.trim();
  const password = document.getElementById("password")?.value;
  const selectedRole = document.getElementById("role")?.value;
  const button = document.querySelector(".login-box button");

  if (!email || !password) {
    showMessage("Email aur password dono bharo.");
    return;
  }

  if (button) {
    button.disabled = true;
    button.textContent = "Logging in...";
  }

  showMessage("Login ho raha hai...", false);

  try {
    const { data, error } = await sb.auth.signInWithPassword({
      email,
      password
    });

    if (error) throw error;

    const profile = await getProfile(data.user.id);

    if (profile.role !== selectedRole) {
      await sb.auth.signOut();
      throw new Error("Aapne galat Login Type select kiya hai.");
    }

    currentProfile = profile;
    showDashboard(profile);

  } catch (error) {
    showMessage(error.message || "Login nahi ho paya.");
  } finally {
    if (button) {
      button.disabled = false;
      button.textContent = "Login";
    }
  }
}

// DASHBOARD
function showDashboard(profile) {
  currentProfile = profile;

  const role = profile.role;
  const allowedModules = modules.filter(item =>
    item.roles.includes(role)
  );

  document.body.innerHTML = `
    <header class="dash-header">
      <div>
        <h2>J L PUBLIC SCHOOL</h2>
        <p>${safe(profile.name || role.toUpperCase())} | ${safe(role.toUpperCase())}</p>
      </div>
      <button class="logout-btn" onclick="logout()">Logout</button>
    </header>

    <main class="dash-container">
      <section class="welcome-box">
        <h2>Namaste, ${safe(profile.name || "Welcome")}!</h2>
        <p>J L PUBLIC SCHOOL Portal mein aapka swagat hai.</p>
        <p>Academic Session: 2026-2027</p>
      </section>

      <section class="dash-grid">
        ${allowedModules.map(item => `
          <button class="dash-card"
            onclick="openModule('${safe(item.name)}')">
            <span class="dash-icon">${item.icon}</span>
            <h3>${safe(item.name)}</h3>
            <p>${safe(item.desc)}</p>
          </button>
        `).join("")}
      </section>

      <section class="module-panel" id="dashboard-content">
        <h2>School Dashboard</h2>
        <p>Apna module kholne ke liye upar kisi card par click karein.</p>
      </section>
    </main>
  `;

  addDashboardStyles();
}

// DASHBOARD DESIGN
function addDashboardStyles() {
  if (document.getElementById("dashboard-styles")) return;

  const style = document.createElement("style");
  style.id = "dashboard-styles";
  style.textContent = `
    body {
      margin:0;
      background:#f1f5f9;
      font-family:Arial,sans-serif;
    }
    .dash-header {
      background:#123b70;
      color:white;
      padding:18px 5%;
      display:flex;
      justify-content:space-between;
      align-items:center;
      gap:12px;
      flex-wrap:wrap;
    }
    .dash-header h2 { margin:0;font-size:22px; }
    .dash-header p { margin:5px 0 0;font-size:13px; }
    .logout-btn {
      background:#dc3545;
      color:white;
      border:0;
      border-radius:7px;
      padding:11px 18px;
      cursor:pointer;
      font-weight:bold;
    }
    .dash-container {
      max-width:1200px;
      margin:auto;
      padding:25px 18px;
    }
    .welcome-box,.module-panel {
      background:white;
      padding:22px;
      border-radius:12px;
      margin-bottom:22px;
      box-shadow:0 3px 12px #0000000c;
    }
    .welcome-box h2,.module-panel h2 { color:#123b70; }
    .dash-grid {
      display:grid;
      grid-template-columns:repeat(auto-fit,minmax(190px,1fr));
      gap:16px;
    }
    .dash-card {
      background:white;
      border:1px solid #e2e8f0;
      border-radius:12px;
      padding:22px;
      text-align:left;
      cursor:pointer;
      box-shadow:0 3px 12px #00000009;
    }
    .dash-card:hover { border-color:#2563eb; }
    .dash-icon { font-size:30px; }
    .dash-card h3 { color:#123b70; }
    .dash-card p { color:#64748b;font-size:13px; }
    .module-panel { margin-top:22px; }
    .module-panel input,.module-panel select {
      display:block;
      width:100%;
      max-width:400px;
      box-sizing:border-box;
      padding:12px;
      margin:8px 0 16px;
      border:1px solid #cbd5e1;
      border-radius:7px;
    }
    .module-panel button {
      background:#123b70;
      color:white;
      border:0;
      padding:10px 15px;
      margin:5px;
      border-radius:7px;
      cursor:pointer;
    }
    .class-row {
      padding:13px 5px;
      border-bottom:1px solid #e2e8f0;
    }
    .class-row span { margin-left:10px;color:#64748b; }
    @media(max-width:600px) {
      .dash-header h2 { font-size:18px; }
      .dash-container { padding:16px 12px; }
    }
  `;
  document.head.appendChild(style);
}

// MODULES
async function openModule(moduleName) {
  const content = document.getElementById("dashboard-content");
  if (!content || !currentProfile) return;

  const permitted = modules.some(item =>
    item.name === moduleName && item.roles.includes(currentProfile.role)
  );

  if (!permitted) {
    content.textContent = "Aapko is module ki permission nahi hai.";
    return;
  }

  if (moduleName !== "Classes") {
    content.innerHTML = `
      <h2>${safe(moduleName)}</h2>
      <p>${safe(moduleName)} ka working feature abhi develop hona baaki hai.</p>
    `;
    return;
  }

  content.innerHTML = `
    <h2>Classes Management</h2>
    <p>Academic Year: 2026-2027</p>

    <form id="classForm">
      <label>Class Name</label>
      <select id="className" required>
        <option value="">Select Class</option>
        ${["Nursery","LKG","UKG","Class 1","Class 2","Class 3","Class 4","Class 5","Class 6","Class 7","Class 8","Class 9","Class 10"]
          .map(c => `<option value="${c}">${c}</option>`).join("")}
      </select>

      <label>Section</label>
      <input id="sectionName" placeholder="A / B / C / D" required maxlength="5">

      <button type="submit">Add Class / Section</button>
    </form>

    <p id="classMessage"></p>
    <div id="classList">Loading classes...</div>
  `;

  async function loadClasses() {
    const list = document.getElementById("classList");
    if (!list) return;

    const { data: year, error: yearError } = await sb
      .from("academic_years")
      .select("id")
      .eq("name", "2026-2027")
      .single();

    if (yearError) {
      list.textContent = "Academic year error: " + yearError.message;
      return;
    }

    const { data, error } = await sb
      .from("classes")
      .select("id,class_name,section,is_active")
      .eq("academic_year_id", year.id)
      .order("class_name");

    if (error) {
      list.textContent = "Classes error: " + error.message;
      return;
    }

    list.innerHTML = data.map(c => `
      <div class="class-row">
        <b>${safe(c.class_name)} - ${safe(c.section)}</b>
        <span>${c.is_active ? "Active" : "Inactive"}</span>
        <button onclick="toggleClass('${safe(c.id)}',${Boolean(c.is_active)})">
          ${c.is_active ? "Deactivate" : "Activate"}
        </button>
      </div>
    `).join("") || "<p>Abhi koi class nahi mili.</p>";
  }

  document.getElementById("classForm").addEventListener("submit", async event => {
    event.preventDefault();

    const class_name = document.getElementById("className").value;
    const section = document.getElementById("sectionName").value.trim().toUpperCase();
    const message = document.getElementById("classMessage");

    if (!/^[A-Z0-9]{1,5}$/.test(section)) {
      message.textContent = "Section mein sirf letters aur numbers use karein.";
      return;
    }

    const { data: year, error: yearError } = await sb
      .from("academic_years")
      .select("id")
      .eq("name", "2026-2027")
      .single();

    if (yearError) {
      message.textContent = yearError.message;
      return;
    }

    const { data: existing, error: checkError } = await sb
      .from("classes")
      .select("id")
      .eq("academic_year_id", year.id)
      .eq("class_name", class_name)
      .eq("section", section);

    if (checkError) {
      message.textContent = checkError.message;
      return;
    }

    if (existing.length > 0) {
      message.textContent = "Ye class aur section pehle se maujood hai.";
      return;
    }

    const { error } = await sb.from("classes").insert({
      academic_year_id: year.id,
      class_name,
      section,
      is_active: true
    });

    if (error) {
      message.textContent = "Save error: " + error.message;
      return;
    }

    message.textContent = "Class / Section successfully add ho gaya!";
    document.getElementById("classForm").reset();
    await loadClasses();
  });

  await loadClasses();
}

// ACTIVATE / DEACTIVATE CLASS
async function toggleClass(id, currentStatus) {
  const { error } = await sb
    .from("classes")
    .update({ is_active: !currentStatus })
    .eq("id", id);

  if (error) {
    alert("Update error: " + error.message);
    return;
  }

  await openModule("Classes");
}

// LOGOUT
async function logout() {
  const { error } = await sb.auth.signOut();

  if (error) {
    alert("Logout error: " + error.message);
    return;
  }

  currentProfile = null;
  window.location.reload();
}

// RESTORE EXISTING SESSION
async function checkSession() {
  try {
    const { data, error } = await sb.auth.getSession();
    if (error) throw error;

    if (!data.session) return;

    const profile = await getProfile(data.session.user.id);
    currentProfile = profile;
    showDashboard(profile);

  } catch (error) {
    console.error("Session error:", error.message);
  }
}

// HTML BUTTONS KE LIYE GLOBAL FUNCTIONS
window.login = login;
window.logout = logout;
window.openModule = openModule;
window.toggleClass = toggleClass;

// START
checkSession();
