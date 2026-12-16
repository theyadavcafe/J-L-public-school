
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

function openModule(name) {
  const module = modules.find(item => item.name === name);
  if (!module) return;

  document.getElementById("module-panel").innerHTML = `
    <button class="back-btn" onclick="showHome()">← Dashboard par wapas</button>
    <h2>${module.icon} ${safe(module.name)}</h2>
    <p>${safe(module.desc)}</p>
    <p><b>Agla kaam:</b> Is section ka database connection aur management
    forms banaye jayenge. Abhi yahan real records add ya edit nahi ho sakte.</p>
  `;

  document.getElementById("module-panel").scrollIntoView({
    behavior: "smooth"
  });
}

function showHome() {
  document.getElementById("module-panel").innerHTML = `
    <h2>Welcome to Principal Dashboard</h2>
    <p>School management ke liye upar diye gaye section select karein.</p>
  `;
}

function showDashboard(profile) {
  addDashboardStyles();

  const name = safe(profile.full_name || "Principal");
  const role = safe(profile.role);

  document.body.innerHTML = `
    <header class="dash-header">
      <div>
        <h2>🏫 J L PUBLIC SCHOOL</h2>
        <p>School Management Portal</p>
      </div>
      <button class="logout-btn" onclick="logout()">Logout</button>
    </header>

    <main class="dash-container">
      <section class="welcome-box">
        <h2>Namaste, ${name} ji! 👋</h2>
        <p>Aapka ${role} dashboard taiyaar hai.</p>
        <p>Yahan se aap school ke alag-alag sections manage kar sakte hain.</p>
      </section>

      <h2 style="color:#123b70;margin-bottom:16px;">School Management</h2>

      <section class="dash-grid">
        ${modules.map(item => `
          <button class="dash-card"
            onclick="openModule('${item.name}')">
            <div class="dash-icon">${item.icon}</div>
            <h3>${safe(item.name)}</h3>
            <p>${safe(item.desc)}</p>
          </button>
        `).join("")}
      </section>

      <section class="module-panel" id="module-panel">
        <h2>Welcome to Principal Dashboard</h2>
        <p>School management ke liye koi section select karein.</p>
      </section>
    </main>
  `;
}

window.openModule = openModule;
window.showHome = showHome;

window.logout = async function () {
  const { error } = await sb.auth.signOut();

  if (error) {
    alert("Logout nahi hua: " + error.message);
    return;
  }

  location.reload();
};

window.login = async function () {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const selectedRole = document.getElementById("role").value;

  const message = document.getElementById("message");

  if (!email || !password) {
    message.textContent = "Email aur password bharein.";
    return;
  }

  message.textContent = "Login ho raha hai...";

  const { data, error } = await sb.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    message.textContent = "Login failed: " + error.message;
    return;
  }

  const { data: profile, error: profileError } = await sb
    .from("profiles")
    .select("full_name, role")
    .eq("user_id", data.user.id)
    .maybeSingle();

  if (profileError || !profile) {
    await sb.auth.signOut();
    message.textContent = "School profile nahi mila.";
    return;
  }

  if (profile.role !== selectedRole) {
    await sb.auth.signOut();
    message.textContent = "Galat login type select kiya hai.";
    return;
  }

  showDashboard(profile);
};

// Existing login session check
async function checkSession() {
  const { data } = await sb.auth.getSession();

  if (!data.session) return;

  const { data: profile, error } = await sb
    .from("profiles")
    .select("full_name, role")
    .eq("user_id", data.session.user.id)
    .maybeSingle();

  if (!error && profile) {
    showDashboard(profile);
  }
}

checkSession();
