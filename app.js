
// J L PUBLIC SCHOOL - Integrated Portal Release 2
// Blue & White Professional Dashboard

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

let currentProfile = null;
let selectedStudent = null;
let activeAcademicYear = null;

const modules = [
  { name: "Students", icon: "🎓", roles: ["principal", "teacher"] },
  { name: "Teachers", icon: "👩‍🏫", roles: ["principal"] },
  { name: "Classes", icon: "🏫", roles: ["principal"] },
  { name: "Attendance", icon: "📋", roles: ["principal", "teacher", "parent"] },
  { name: "Homework", icon: "📚", roles: ["principal", "teacher", "parent"] },
  { name: "Homework Cleanup", icon: "🧹", roles: ["principal", "teacher"] },
  { name: "Fees", icon: "💰", roles: ["principal", "teacher", "parent"] },
  { name: "Results", icon: "📊", roles: ["principal", "teacher", "parent"] },
  { name: "Timetable", icon: "🕒", roles: ["principal", "teacher", "parent"] },
  { name: "Notices", icon: "📢", roles: ["principal", "teacher", "parent"] },
  { name: "Academic Years", icon: "📅", roles: ["principal"] }
];

function safe(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[c]);
}

function showMessage(message, isError = true) {
  const element = document.getElementById("message");
  if (element) {
    element.textContent = message;
    element.style.color = isError ? "#dc2626" : "#15803d";
  }
}

function normalizePhone(value) {
  const digits = String(value || "").replace(/\D/g, "");

  if (digits.length === 10) return "91" + digits;
  if (digits.length === 12 && digits.startsWith("91")) return digits;

  return null;
}

function changeLoginType() {
  const role = document.getElementById("role")?.value;
  const input = document.getElementById("email");
  const label = document.getElementById("loginIdLabel");

  if (!input || !label) return;

  if (role === "parent") {
    label.textContent = "Family Mobile Number";
    input.type = "tel";
    input.placeholder = "10 digit mobile number";
  } else {
    label.textContent = "Email Address";
    input.type = "email";
    input.placeholder = "Enter email address";
  }

  input.value = "";
  showMessage("");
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
  const loginId = document.getElementById("email")?.value.trim();
  const password = document.getElementById("password")?.value;
  const selectedRole = document.getElementById("role")?.value;
  const button = document.getElementById("loginButton");

  if (!loginId || !password) {
    showMessage("Mobile/Email aur password dono bharo.");
    return;
  }

  let email;

  if (selectedRole === "parent") {
    const phoneDigits = normalizePhone(loginId);

    if (!phoneDigits) {
      showMessage("Sahi 10 digit Indian mobile number bharo.");
      return;
    }

    email = `family-${phoneDigits}@jlps-login.invalid`;
  } else {
    email = loginId.toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showMessage("Sahi email address bharo.");
      return;
    }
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
      throw new Error("Galat Login Type select kiya hai.");
    }

    currentProfile = profile;
    await showDashboard(profile);

  } catch (error) {
    showMessage(error.message || "Login nahi ho paya.");
  } finally {
    if (button) {
      button.disabled = false;
      button.textContent = "Login";
    }
  }
}

// PROFESSIONAL DASHBOARD
async function showDashboard(profile) {
  currentProfile = profile;

  const role = profile.role;
  const name = profile.full_name || role.toUpperCase();

  const allowedModules = modules.filter(item =>
    item.roles.includes(role)
  );

  const descriptions = {
    "Students": "Admissions and student records",
    "Teachers": "Teacher information and management",
    "Classes": "Classes and sections",
    "Attendance": "Student attendance records",
    "Homework": "Homework and assignments",
    "Homework Cleanup": "Monthly homework management",
    "Fees": "Fee records and payments",
    "Results": "Examinations and marks",
    "Timetable": "Class schedules",
    "Notices": "School announcements",
    "Academic Years": "Academic session management"
  };

  document.body.innerHTML = `
    <div class="portal-shell" id="portalShell">

      <div class="portal-overlay"
        onclick="togglePortalSidebar()"></div>

      <aside class="portal-sidebar">

        <div class="portal-brand">
          <div class="portal-brand-logo">JL</div>
          <div>
            <h2>J L PUBLIC SCHOOL</h2>
            <p>School Management Portal</p>
          </div>
        </div>

        <div class="portal-nav-title">Main Menu</div>

        <nav class="portal-nav">

          <button class="active" id="nav-dashboard"
            onclick="showPortalHome()">
            <span class="portal-nav-icon">⌂</span>
            Dashboard
          </button>

          ${allowedModules.map((item, index) => `
            <button id="nav-module-${index}"
              onclick="openModule('${safe(item.name)}')">
              <span class="portal-nav-icon">${item.icon}</span>
              ${safe(item.name)}
            </button>
          `).join("")}

        </nav>

        <div class="portal-sidebar-bottom">
          <div class="portal-nav-title">Account</div>
          <button onclick="logout()">
            <span class="portal-nav-icon">↪</span>
            Logout
          </button>
        </div>

      </aside>

      <div class="portal-main-area">

        <header class="portal-topbar">

          <div class="portal-topbar-left">
            <button class="portal-menu-toggle"
              onclick="togglePortalSidebar()">☰</button>

            <div>
              <h2>J L PUBLIC SCHOOL</h2>
              <p>School Management System</p>
            </div>
          </div>

          <div class="portal-user">

            <div class="portal-avatar">
              ${safe(name.charAt(0).toUpperCase())}
            </div>

            <div class="portal-user-details">
              <div class="portal-user-name">${safe(name)}</div>
              <div class="portal-user-role">${safe(role.toUpperCase())}</div>
            </div>

            <button class="portal-logout" onclick="logout()">
              Logout
            </button>

          </div>
        </header>

        <main class="portal-content">

          <section class="portal-welcome" id="portalWelcome">
            <h1>Namaste, ${safe(name)}!</h1>
            <p>J L PUBLIC SCHOOL Portal mein aapka swagat hai.</p>

            <span class="portal-session">
              Academic Session: 2026-2027
            </span>
          </section>

          <section id="portalHome">

            <div class="portal-section-heading">
              <h2>School Dashboard</h2>
            </div>

            <div class="portal-module-grid">

              ${allowedModules.map(item => `
                <button class="portal-module-card"
                  onclick="openModule('${safe(item.name)}')">

                  <span class="portal-module-icon">${item.icon}</span>

                  <h3>${safe(item.name)}</h3>

                  <p>${safe(descriptions[item.name] || "Open module")}</p>

                </button>
              `).join("")}

            </div>
          </section>

          <section class="portal-module-content"
            id="dashboard-content">

            <h2>Welcome to School Dashboard</h2>
            <p>Apna module kholne ke liye sidebar ya dashboard card par click karein.</p>

          </section>

        </main>
      </div>
    </div>
  `;

  if (role === "parent") {
    await loadParentChildren();
  }

  if (role === "principal") {
    const { data } = await sb
      .from("academic_years")
      .select("id,name")
      .eq("is_active", true)
      .limit(1)
      .maybeSingle();

    activeAcademicYear = data || null;
  }
}

// SIDEBAR
function togglePortalSidebar() {
  document.getElementById("portalShell")
    ?.classList.toggle("sidebar-open");
}

function showPortalHome() {
  const home = document.getElementById("portalHome");
  const welcome = document.getElementById("portalWelcome");
  const content = document.getElementById("dashboard-content");

  if (home) home.style.display = "block";
  if (welcome) welcome.style.display = "block";

  if (content) {
    content.innerHTML = `
      <h2>Welcome to School Dashboard</h2>
      <p>Apna module kholne ke liye sidebar ya dashboard card par click karein.</p>
    `;
  }

  document.querySelectorAll(".portal-nav button")
    .forEach(button => button.classList.remove("active"));

  document.getElementById("nav-dashboard")
    ?.classList.add("active");

  document.getElementById("portalShell")
    ?.classList.remove("sidebar-open");
}

// PARENT: LOAD LINKED CHILDREN
async function loadParentChildren() {
  const content = document.getElementById("dashboard-content");
  if (!content) return;

  const { data: parent, error: parentError } = await sb
    .from("parents")
    .select("id,full_name,phone")
    .eq("user_id", currentProfile.user_id)
    .single();

  if (parentError) {
    content.textContent = "Family account error: " + parentError.message;
    return;
  }

  const { data: links, error } = await sb
    .from("parent_students")
    .select(`
      student_id,
      relation,
      students (
        id,
        full_name,
        admission_number,
        class_id,
        classes (class_name,section)
      )
    `)
    .eq("parent_id", parent.id);

  if (error) {
    content.textContent = "Children load error: " + error.message;
    return;
  }

  const children = (links || []).filter(x => x.students);

  content.innerHTML = `
    <h2>Family Dashboard</h2>
    <p>Family: ${safe(parent.full_name)}</p>
    <p>Mobile: ${safe(parent.phone)}</p>
    <h3>Apne bachche ko select karein</h3>

    <div class="dashboard-grid">
      ${children.map(link => {
        const s = link.students;
        return `
          <div class="module-card">
            <h3>${safe(s.full_name)}</h3>
            <p>Admission No: ${safe(s.admission_number)}</p>
            <p>Class: ${safe(s.classes?.class_name || "Not assigned")}
              ${safe(s.classes?.section || "")}</p>
            <button onclick="selectChild('${safe(s.id)}')">
              View Records
            </button>
          </div>
        `;
      }).join("") || "<p>Abhi koi child linked nahi hai.</p>"}
    </div>

    <div id="child-records"></div>
  `;
}

async function selectChild(studentId) {
  const { data, error } = await sb
    .from("students")
    .select("id,full_name,admission_number,class_id")
    .eq("id", studentId)
    .single();

  if (error) {
    alert(error.message);
    return;
  }

  selectedStudent = data;

  const panel = document.getElementById("child-records");
  if (!panel) return;

  panel.innerHTML = `
    <div class="panel">
      <h2>${safe(data.full_name)}</h2>
      <p>Admission No: ${safe(data.admission_number)}</p>
      <h3>Student Records</h3>
      <button onclick="loadChildRecords('attendance')">Attendance</button>
      <button onclick="loadChildRecords('homework')">Homework</button>
      <button onclick="loadChildRecords('results')">Results</button>
      <button onclick="loadChildRecords('fee_records')">Fees</button>
      <div id="child-data"></div>
    </div>
  `;
}

async function loadChildRecords(table) {
  if (!selectedStudent) return;

  const target = document.getElementById("child-data");
  if (!target) return;

  target.textContent = "Loading...";

  try {
    let query = sb.from(table).select("*");

    if (table === "homework") {
      query = query.eq("class_id", selectedStudent.class_id);
    } else {
      query = query.eq("student_id", selectedStudent.id);
    }

    const { data, error } = await query.limit(100);

    if (error) throw error;

    if (!data?.length) {
      target.textContent = "Abhi koi record nahi mila.";
      return;
    }

    target.innerHTML = `
      <div class="panel">
        <h3>${safe(table)}</h3>
        ${data.map(row => `
          <div class="class-row">
            ${Object.entries(row).map(([key, value]) => `
              <p><b>${safe(key)}:</b> ${safe(value)}</p>
            `).join("")}
          </div>
        `).join("")}
      </div>
    `;
  } catch (error) {
    target.textContent = error.message;
  }
}

// MODULE ROUTER
async function openModule(moduleName) {
  const content = document.getElementById("dashboard-content");
  if (!content || !currentProfile) return;

  const permitted = modules.some(item =>
    item.name === moduleName &&
    item.roles.includes(currentProfile.role)
  );

  if (!permitted) {
    content.textContent = "Aapko permission nahi hai.";
    return;
  }

  document.getElementById("portalHome")?.style.setProperty("display", "none");
  document.getElementById("portalWelcome")?.style.setProperty("display", "none");

  document.querySelectorAll(".portal-nav button")
    .forEach(button => button.classList.remove("active"));

  const moduleIndex = modules
    .filter(item => item.roles.includes(currentProfile.role))
    .findIndex(item => item.name === moduleName);

  document.getElementById(`nav-module-${moduleIndex}`)
    ?.classList.add("active");

  document.getElementById("portalShell")
    ?.classList.remove("sidebar-open");

  if (moduleName === "Students") {
    await openStudents(content);
    return;
  }

  if (moduleName === "Classes") {
    await openClasses(content);
    return;
  }

  if (moduleName === "Homework Cleanup") {
    await openHomeworkCleanup(content);
    return;
  }

  content.innerHTML = `
    <h2>${safe(moduleName)}</h2>
    <p>Is module ka complete management agle development release mein aayega.</p>
  `;
}

// STUDENTS AND ADMISSION
async function openStudents(content) {
  content.innerHTML = `
    <h2>Student Management</h2>

    ${currentProfile.role === "principal" ? `
      <div class="panel">
        <h3>New Student Admission</h3>

        <form id="studentForm">
          <label>Admission Number</label>
          <input id="admissionNumber" required>

          <label>Student Full Name</label>
          <input id="studentName" required>

          <label>Date of Birth</label>
          <input id="studentDob" type="date">

          <label>Admission Date</label>
          <input id="studentAdmissionDate" type="date">

          <label>Class / Section</label>
          <select id="studentClass">
            <option value="">Select Class</option>
          </select>

          <button type="submit">Save Student Admission</button>
        </form>

        <p id="studentMessage"></p>
      </div>

      <div class="panel">
        <h3>Create Family Account</h3>
        <p>Ek ya adhik students select karke unke liye ek shared Family Login banayein.</p>

        <label>Family / Parent Full Name</label>
        <input id="familyName" placeholder="Parent full name">

        <label>Family Mobile Number</label>
        <input id="familyPhone" type="tel" placeholder="10 digit mobile number">

        <label>Relation</label>
        <select id="familyRelation">
          <option value="Parent">Parent</option>
          <option value="Father">Father</option>
          <option value="Mother">Mother</option>
          <option value="Guardian">Guardian</option>
        </select>

        <div id="familyStudentList">Loading students...</div>
        <button onclick="createFamilyAccount()">Create Family Account</button>
        <div id="familyResult"></div>
      </div>
    ` : ""}

    <div class="panel">
      <h3>Student Records</h3>
      <div id="studentList">Loading students...</div>
    </div>
  `;

  if (currentProfile.role === "principal") {
    await loadAdmissionClasses();
    document.getElementById("studentForm")
      ?.addEventListener("submit", saveStudent);
  }

  await loadStudents();
}

async function loadAdmissionClasses() {
  const select = document.getElementById("studentClass");
  if (!select) return;

  const { data: year } = await sb
    .from("academic_years")
    .select("id")
    .eq("name", "2026-2027")
    .single();

  if (!year) return;

  const { data, error } = await sb
    .from("classes")
    .select("id,class_name,section")
    .eq("academic_year_id", year.id)
    .eq("is_active", true)
    .order("class_name");

  if (error) {
    select.innerHTML = "<option value=''>Class loading error</option>";
    return;
  }

  select.innerHTML = `
    <option value="">Select Class</option>
    ${(data || []).map(c => `
      <option value="${safe(c.id)}">
        ${safe(c.class_name)} - ${safe(c.section)}
      </option>
    `).join("")}
  `;
}

async function saveStudent(event) {
  event.preventDefault();

  const message = document.getElementById("studentMessage");

  const admission_number =
    document.getElementById("admissionNumber").value.trim();

  const full_name =
    document.getElementById("studentName").value.trim();

  const date_of_birth =
    document.getElementById("studentDob").value || null;

  const admission_date =
    document.getElementById("studentAdmissionDate").value || null;

  const class_id =
    document.getElementById("studentClass").value || null;

  if (!admission_number || !full_name) {
    message.textContent = "Admission number aur student name zaroori hain.";
    return;
  }

  message.textContent = "Student save ho raha hai...";

  const { error } = await sb.from("students").insert({
    admission_number,
    full_name,
    date_of_birth,
    admission_date,
    class_id,
    status: "active"
  });

  if (error) {
    message.textContent = "Save error: " + error.message;
    return;
  }

  message.textContent = "Student admission successfully save ho gaya!";
  document.getElementById("studentForm").reset();

  await loadStudents();
}

async function loadStudents() {
  const list = document.getElementById("studentList");
  if (!list) return;

  const { data, error } = await sb
    .from("students")
    .select(`
      id,
      admission_number,
      full_name,
      status,
      class_id,
      classes(class_name,section)
    `)
    .order("created_at", { ascending: false });

  if (error) {
    list.textContent = error.message;
    return;
  }

  list.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Admission No.</th>
          <th>Name</th>
          <th>Class</th>
          ${currentProfile.role === "principal" ? "<th>Select Family</th>" : ""}
        </tr>
      </thead>
      <tbody>
        ${(data || []).map(s => `
          <tr>
            <td>${safe(s.admission_number)}</td>
            <td>${safe(s.full_name)}</td>
            <td>${safe(s.classes?.class_name || "Not assigned")}
              ${safe(s.classes?.section || "")}</td>
            ${currentProfile.role === "principal" ? `
              <td>
                <input type="checkbox" class="family-student"
                  value="${safe(s.id)}"
                  style="width:auto">
              </td>
            ` : ""}
          </tr>
        `).join("")}
      </tbody>
    </table>
    ${!data?.length ? "<p>Abhi koi student record nahi hai.</p>" : ""}
  `;

  if (currentProfile.role === "principal") {
    const familyList = document.getElementById("familyStudentList");
    if (familyList) {
      familyList.textContent =
        "Students ki list upar table mein checkbox se select karein.";
    }
  }
}

// CREATE FAMILY ACCOUNT
async function createFamilyAccount() {
  if (currentProfile?.role !== "principal") {
    alert("Only Principal can create family accounts.");
    return;
  }

  const full_name = document.getElementById("familyName")?.value.trim();
  const phone = document.getElementById("familyPhone")?.value.trim();
  const relation = document.getElementById("familyRelation")?.value;

  const student_ids = Array.from(
    document.querySelectorAll(".family-student:checked")
  ).map(input => input.value);

  const result = document.getElementById("familyResult");

  if (!full_name || !phone || !normalizePhone(phone)) {
    result.textContent = "Parent name aur sahi 10 digit mobile number bharein.";
    return;
  }

  if (!student_ids.length) {
    result.textContent = "Kam se kam ek student select karein.";
    return;
  }

  if (!confirm(
    "Selected students ke liye Family Login create karna hai?"
  )) return;

  result.textContent = "Family account create ho raha hai...";

  try {
    const { data, error } = await sb.functions.invoke(
      "create-user-account",
      {
        body: {
          full_name,
          phone,
          student_ids,
          relation
        }
      }
    );

    if (error) throw error;

    if (!data?.success) {
      throw new Error(data?.message || "Family account create nahi hua.");
    }

    result.innerHTML = `
      <div class="panel">
        <h3 class="success">Family Account Created</h3>
        <p><b>Family:</b> ${safe(data.full_name)}</p>
        <p><b>Mobile:</b> ${safe(data.login_mobile)}</p>
        <p><b>Children:</b> ${safe(data.student_count)}</p>
        <p><b>Initial Password:</b></p>
        <input id="newFamilyPassword" readonly
          value="${safe(data.password)}">
        <button onclick="copyFamilyPassword()">Copy Password</button>
        <p class="muted">
          Is password ko abhi securely family ko de dein.
          Baad mein original password retrieve nahi kiya ja sakta.
        </p>
      </div>
    `;

    document.getElementById("familyName").value = "";
    document.getElementById("familyPhone").value = "";
    document.querySelectorAll(".family-student:checked")
      .forEach(input => input.checked = false);

  } catch (error) {
    result.textContent =
      "Family account error: " + error.message;
  }
}

function copyFamilyPassword() {
  const input = document.getElementById("newFamilyPassword");
  if (!input) return;

  input.select();
  input.setSelectionRange(0, 99999);

  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(input.value)
      .then(() => alert("Password copied."))
      .catch(() => alert("Password select karke copy karein."));
  } else {
    document.execCommand("copy");
    alert("Password copied.");
  }
}

// CLASSES MANAGEMENT
async function openClasses(content) {
  content.innerHTML = `
    <h2>Classes Management</h2>
    <p>Academic Year: 2026-2027</p>

    <form id="classForm">
      <label>Class Name</label>
      <select id="className" required>
        <option value="">Select Class</option>
        ${["Nursery","LKG","UKG","Class 1","Class 2","Class 3",
          "Class 4","Class 5","Class 6","Class 7","Class 8",
          "Class 9","Class 10"]
          .map(c => `<option value="${c}">${c}</option>`).join("")}
      </select>

      <label>Section</label>
      <input id="sectionName" placeholder="A / B / C / D"
        required maxlength="5">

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
      list.textContent = yearError.message;
      return;
    }

    const { data, error } = await sb
      .from("classes")
      .select("id,class_name,section,is_active")
      .eq("academic_year_id", year.id)
      .order("class_name");

    if (error) {
      list.textContent = error.message;
      return;
    }

    list.innerHTML = (data || []).map(c => `
      <div class="class-row">
        <b>${safe(c.class_name)} - ${safe(c.section)}</b>
        <span>${c.is_active ? "Active" : "Inactive"}</span>
        <button onclick="toggleClass('${safe(c.id)}',${Boolean(c.is_active)})">
          ${c.is_active ? "Deactivate" : "Activate"}
        </button>
      </div>
    `).join("") || "<p>Abhi koi class nahi mili.</p>";
  }

  document.getElementById("classForm")
    .addEventListener("submit", async event => {
      event.preventDefault();

      const class_name = document.getElementById("className").value;
      const section = document.getElementById("sectionName")
        .value.trim().toUpperCase();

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

      const { error } = await sb.from("classes").insert({
        academic_year_id: year.id,
        class_name,
        section,
        is_active: true
      });

      if (error) {
        message.textContent = error.message;
        return;
      }

      message.textContent = "Class / Section successfully add ho gaya!";
      document.getElementById("classForm").reset();
      await loadClasses();
    });

  await loadClasses();
}

// MONTHLY HOMEWORK CLEANUP
async function openHomeworkCleanup(content) {
  content.innerHTML = `
    <h2>Monthly Homework Cleanup</h2>
    <p>Selected month ka homework preview karke delete karein.</p>

    <div class="cleanup-warning">
      Warning: Delete kiya gaya homework permanently remove ho sakta hai.
      Pehle records check karein.
    </div>

    <label>Select Month</label>
    <input type="month" id="cleanupMonth">

    <button id="previewCleanupButton"
      onclick="previewHomeworkCleanup()">
      Preview Homework
    </button>

    <div id="cleanupPreview">
      <p>Month select karke preview karein.</p>
    </div>
  `;

  const now = new Date();

  document.getElementById("cleanupMonth").value =
    now.getFullYear() + "-" +
    String(now.getMonth() + 1).padStart(2, "0");
}

async function previewHomeworkCleanup() {
  const month = document.getElementById("cleanupMonth")?.value;
  const preview = document.getElementById("cleanupPreview");
  const button = document.getElementById("previewCleanupButton");

  if (!month || !preview) return;

  if (button) button.disabled = true;
  preview.textContent = "Loading homework records...";

  try {
    const [year, monthNumber] = month.split("-").map(Number);
    const start = new Date(year, monthNumber - 1, 1);
    const end = new Date(year, monthNumber, 1);

    let query = sb.from("homework").select(`
      id,title,subject,created_at,class_id,
      classes(class_name,section)
    `)
      .gte("created_at", start.toISOString())
      .lt("created_at", end.toISOString())
      .order("created_at", { ascending: false });

    if (currentProfile.role === "teacher") {
      const { data: assignments, error } = await sb
        .from("teacher_assignments")
        .select("class_id")
        .eq("teacher_user_id", currentProfile.user_id)
        .eq("is_class_incharge", true);

      if (error) throw error;

      const ids = (assignments || []).map(x => x.class_id);

      if (!ids.length) {
        preview.textContent = "Aap Class In-charge nahi hain.";
        return;
      }

      query = query.in("class_id", ids);
    }

    const { data, error } = await query;
    if (error) throw error;

    const records = data || [];

    preview.innerHTML = `
      <h3>Homework Records: ${records.length}</h3>
      <p>Selected Month: ${safe(month)}</p>

      ${records.map(item => `
        <div class="class-row">
          <b>${safe(item.title)}</b>
          <p>Subject: ${safe(item.subject)}</p>
          <p>Class: ${safe(item.classes?.class_name)}
            - ${safe(item.classes?.section)}</p>
          <small>${safe(item.created_at)}</small>
        </div>
      `).join("") || "<p>Koi record nahi mila.</p>"}

      ${records.length ? `
        <button onclick="confirmHomeworkCleanup('${safe(month)}')">
          Delete ${records.length} Homework Records
        </button>
      ` : ""}
    `;

  } catch (error) {
    preview.textContent = "Preview error: " + error.message;
  } finally {
    if (button) button.disabled = false;
  }
}

async function confirmHomeworkCleanup(month) {
  if (!currentProfile) return;

  if (!confirm(
    month + " ka homework permanently delete karna hai? Undo nahi ho sakta."
  )) return;

  const preview = document.getElementById("cleanupPreview");
  if (!preview) return;

  preview.textContent = "Deleting homework...";

  try {
    const { data, error } = await sb.rpc(
      "delete_homework_for_month",
      { p_month: month + "-01" }
    );

    if (error) throw error;

    preview.innerHTML = `
      <h3>Cleanup Result</h3>
      <p>Deleted records: ${safe(data)}</p>
      <button onclick="previewHomeworkCleanup()">Refresh Preview</button>
    `;
  } catch (error) {
    preview.textContent = "Delete failed: " + error.message;
  }
}

// ACTIVATE / DEACTIVATE CLASS
async function toggleClass(id, currentStatus) {
  if (currentProfile?.role !== "principal") return;

  const { error } = await sb
    .from("classes")
    .update({ is_active: !currentStatus })
    .eq("id", id);

  if (error) {
    alert(error.message);
    return;
  }

  await openModule("Classes");
}

// LOGOUT
async function logout() {
  const { error } = await sb.auth.signOut();

  if (error) {
    alert(error.message);
    return;
  }

  currentProfile = null;
  selectedStudent = null;
  window.location.reload();
}

// RESTORE SESSION
async function checkSession() {
  try {
    const { data, error } = await sb.auth.getSession();
    if (error) throw error;

    if (!data.session) return;

    const profile = await getProfile(data.session.user.id);
    currentProfile = profile;
    await showDashboard(profile);

  } catch (error) {
    console.error("Session error:", error.message);
  }
}

// GLOBAL FUNCTIONS
window.login = login;
window.logout = logout;
window.changeLoginType = changeLoginType;
window.openModule = openModule;
window.toggleClass = toggleClass;
window.previewHomeworkCleanup = previewHomeworkCleanup;
window.confirmHomeworkCleanup = confirmHomeworkCleanup;
window.createFamilyAccount = createFamilyAccount;
window.copyFamilyPassword = copyFamilyPassword;
window.selectChild = selectChild;
window.loadChildRecords = loadChildRecords;
window.togglePortalSidebar = togglePortalSidebar;
window.showPortalHome = showPortalHome;

// START
changeLoginType();
checkSession();
