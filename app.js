
// J L PUBLIC SCHOOL - Integrated Portal Release 4
// Student Complete Profile + Safer Record Loading + Blue & White Dashboard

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
let profileStudents = [];
let profileClasses = [];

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

// COMMON HELPERS

function safe(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[c]);
}

function displayValue(value) {
  return value === null || value === undefined || value === ""
    ? "Not provided"
    : safe(value);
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

function formatDate(value) {
  if (!value) return "Not provided";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return safe(value);

  return date.toLocaleDateString("en-IN");
}

function formatAmount(value) {
  return "₹" + Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

function getErrorMessage(error) {
  return error?.message || "An unexpected error occurred.";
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

async function getActiveAcademicYear() {
  const { data, error } = await sb
    .from("academic_years")
    .select("id,name")
    .eq("is_active", true)
    .limit(1)
    .maybeSingle();

  if (error) throw error;

  activeAcademicYear = data || null;
  return activeAcademicYear;
}

function hasRole(...roles) {
  return !!currentProfile && roles.includes(currentProfile.role);
}

function resetProfileState() {
  selectedStudent = null;
  profileStudents = [];
  profileClasses = [];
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
    resetProfileState();
    await showDashboard(profile);

  } catch (error) {
    showMessage(getErrorMessage(error));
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
    "Students": "Admissions and complete student profiles",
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
              Academic Session: ${safe(activeAcademicYear?.name || "2026-2027")}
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

  try {
    await getActiveAcademicYear();
    const sessionLabel = document.querySelector(".portal-session");
    if (sessionLabel) {
      sessionLabel.textContent = "Academic Session: " + (activeAcademicYear?.name || "Not set");
    }
  } catch (error) {
    console.error("Academic year:", error.message);
    const sessionLabel = document.querySelector(".portal-session");
    if (sessionLabel) sessionLabel.textContent = "Academic Session: Not available";
  }

  if (role === "parent") {
    await loadParentChildren();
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

  resetProfileState();
}

// PARENT: LINKED CHILDREN

async function loadParentChildren() {
  const content = document.getElementById("dashboard-content");
  if (!content || !hasRole("parent")) return;

  content.textContent = "Family details load ho rahi hain...";

  try {
    const { data: parent, error: parentError } = await sb
      .from("parents")
      .select("id,full_name,phone")
      .eq("user_id", currentProfile.user_id)
      .single();

    if (parentError) throw parentError;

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

    if (error) throw error;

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
              <p>Admission No: ${displayValue(s.admission_number)}</p>
              <p>Class: ${safe(s.classes?.class_name || "Not assigned")}
                ${safe(s.classes?.section || "")}</p>
              <button onclick="selectChild('${safe(s.id)}')">
                View Complete Profile
              </button>
            </div>
          `;
        }).join("") || "<p>Abhi koi child linked nahi hai.</p>"}
      </div>

      <div id="child-records"></div>
    `;

  } catch (error) {
    content.textContent = "Family account error: " + getErrorMessage(error);
  }
}

async function selectChild(studentId) {
  if (!hasRole("parent")) return;

  const panel = document.getElementById("child-records");
  if (!panel) return;

  panel.textContent = "Child profile load ho rahi hai...";

  try {
    // RLS must ensure the parent can access only linked children.
    const { data, error } = await sb
      .from("students")
      .select(`
        id,admission_number,full_name,date_of_birth,admission_date,
        class_id,status,gender,father_name,father_phone,
        mother_name,mother_phone,guardian_name,guardian_relation,
        guardian_phone,address,emergency_contact_name,
        emergency_contact_phone,
        classes(class_name,section)
      `)
      .eq("id", studentId)
      .single();

    if (error) throw error;

    selectedStudent = data;

    panel.innerHTML = `
      <div class="panel">
        <h2>${safe(data.full_name)}</h2>
        <p>Admission No: ${displayValue(data.admission_number)}</p>
        <div id="parent-complete-profile"></div>
      </div>
    `;

    await showCompleteStudentProfile(data.id, "parent-complete-profile");

  } catch (error) {
    panel.textContent = "Profile load error: " + getErrorMessage(error);
  }
}

// PARENT RECORDS

async function loadChildRecords(table) {
  if (!hasRole("parent") || !selectedStudent) return;

  const target = document.getElementById("child-data");
  if (!target) return;

  target.textContent = "Loading...";

  try {
    const allowedTables = [
      "attendance",
      "homework",
      "results",
      "fee_records"
    ];

    if (!allowedTables.includes(table)) {
      throw new Error("Invalid record type.");
    }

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
              <p><b>${safe(key)}:</b> ${displayValue(value)}</p>
            `).join("")}
          </div>
        `).join("")}
      </div>
    `;

  } catch (error) {
    target.textContent = getErrorMessage(error);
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

  resetProfileState();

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

  await openDataModule(moduleName, content);
}

// STUDENT MANAGEMENT

async function openStudents(content) {
  const isPrincipal = hasRole("principal");

  content.innerHTML = `
    <h2>Student Management</h2>
    <p>Class select karke student ki complete personal aur academic profile dekhein.</p>

    <div class="panel">
      <h3>Student Complete Profile</h3>

      <label>Select Class</label>
      <select id="studentProfileClass">
        <option value="">Loading classes...</option>
      </select>

      <label>Select Student</label>
      <select id="studentProfileStudent" disabled>
        <option value="">Pehle class select karein</option>
      </select>

      <div id="studentProfileMessage" class="muted"></div>
      <div id="studentCompleteProfile"></div>
    </div>

    ${isPrincipal ? `
      <div class="panel">
        <h3>New Student Admission</h3>

        <form id="studentForm">

          <label>Admission Number *</label>
          <input id="admissionNumber" required>

          <label>Student Full Name *</label>
          <input id="studentName" required>

          <div class="form-grid">
            <div>
              <label>Date of Birth</label>
              <input id="studentDob" type="date">
            </div>
            <div>
              <label>Gender</label>
              <select id="studentGender">
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <label>Admission Date</label>
          <input id="studentAdmissionDate" type="date">

          <label>Class / Section</label>
          <select id="studentClass">
            <option value="">Select Class</option>
          </select>

          <h3>Father Details</h3>
          <label>Father Name</label>
          <input id="fatherName">
          <label>Father Mobile</label>
          <input id="fatherPhone" type="tel">

          <h3>Mother Details</h3>
          <label>Mother Name</label>
          <input id="motherName">
          <label>Mother Mobile</label>
          <input id="motherPhone" type="tel">

          <h3>Guardian Details (if applicable)</h3>
          <label>Guardian Name</label>
          <input id="guardianName">
          <label>Guardian Relation</label>
          <input id="guardianRelation" placeholder="Uncle / Aunt / Other">
          <label>Guardian Mobile</label>
          <input id="guardianPhone" type="tel">

          <h3>Address & Emergency Contact</h3>
          <label>Full Address</label>
          <textarea id="studentAddress" rows="3"></textarea>
          <label>Emergency Contact Name</label>
          <input id="emergencyName">
          <label>Emergency Contact Mobile</label>
          <input id="emergencyPhone" type="tel">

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

        <div id="familyStudentList">
          Family account ke liye neeche student checkbox select karein.
        </div>
        <button onclick="createFamilyAccount()">Create Family Account</button>
        <div id="familyResult"></div>
      </div>
    ` : ""}

    <div class="panel">
      <h3>Student Records</h3>
      <div id="studentList">Loading students...</div>
    </div>
  `;

  if (isPrincipal) {
    await loadAdmissionClasses();

    document.getElementById("studentForm")
      ?.addEventListener("submit", saveStudent);
  }

  await loadProfileClasses();
  await loadStudents();

  document.getElementById("studentProfileClass")
    ?.addEventListener("change", loadProfileStudents);

  document.getElementById("studentProfileStudent")
    ?.addEventListener("change", async event => {
      if (event.target.value) {
        await showCompleteStudentProfile(
          event.target.value,
          "studentCompleteProfile"
        );
      }
    });
}

// LOAD CLASSES FOR ADMISSION

async function loadAdmissionClasses() {
  const select = document.getElementById("studentClass");
  if (!select) return;

  try {
    const year = await getActiveAcademicYear();

    if (!year) {
      select.innerHTML = "<option value=''>Active academic year nahi mila</option>";
      return;
    }

    const { data, error } = await sb
      .from("classes")
      .select("id,class_name,section")
      .eq("academic_year_id", year.id)
      .eq("is_active", true)
      .order("class_name");

    if (error) throw error;

    select.innerHTML = `
      <option value="">Select Class</option>
      ${(data || []).map(c => `
        <option value="${safe(c.id)}">
          ${safe(c.class_name)} - ${safe(c.section)}
        </option>
      `).join("")}
    `;

  } catch (error) {
    select.innerHTML = "<option value=''>Class loading error</option>";
    console.error(error);
  }
}

// PROFILE CLASS OPTIONS

async function loadProfileClasses() {
  const select = document.getElementById("studentProfileClass");
  const message = document.getElementById("studentProfileMessage");

  if (!select) return;

  select.innerHTML = "<option value=''>Loading classes...</option>";

  try {
    let classes = [];

    if (hasRole("principal")) {
      const year = await getActiveAcademicYear();

      if (!year) throw new Error("Active academic year nahi mila.");

      const { data, error } = await sb
        .from("classes")
        .select("id,class_name,section")
        .eq("academic_year_id", year.id)
        .eq("is_active", true)
        .order("class_name");

      if (error) throw error;
      classes = data || [];

    } else if (hasRole("teacher")) {
      const { data, error } = await sb
        .from("teacher_assignments")
        .select(`
          class_id,
          classes (
            id,class_name,section,is_active,academic_year_id
          )
        `)
        .eq("teacher_user_id", currentProfile.user_id);

      if (error) throw error;

      const year = await getActiveAcademicYear();

      classes = (data || [])
        .map(item => item.classes)
        .filter(item =>
          item &&
          item.is_active &&
          (!year || item.academic_year_id === year.id)
        );

      const unique = new Map();
      classes.forEach(item => unique.set(item.id, item));
      classes = Array.from(unique.values());
    }

    profileClasses = classes;

    select.innerHTML = `
      <option value="">Select Class</option>
      ${classes.map(c => `
        <option value="${safe(c.id)}">
          ${safe(c.class_name)} - ${safe(c.section)}
        </option>
      `).join("")}
    `;

    if (!classes.length && message) {
      message.textContent = "Aapke liye koi active assigned class nahi mili.";
    }

  } catch (error) {
    select.innerHTML = "<option value=''>Class load nahi hui</option>";
    if (message) message.textContent = getErrorMessage(error);
  }
}

// PROFILE STUDENT OPTIONS

async function loadProfileStudents() {
  const classSelect = document.getElementById("studentProfileClass");
  const studentSelect = document.getElementById("studentProfileStudent");
  const message = document.getElementById("studentProfileMessage");
  const profileBox = document.getElementById("studentCompleteProfile");

  if (!classSelect || !studentSelect) return;

  const classId = classSelect.value;

  studentSelect.disabled = true;
  studentSelect.innerHTML = "<option value=''>Loading students...</option>";

  if (profileBox) profileBox.innerHTML = "";
  if (message) message.textContent = "";

  if (!classId) {
    studentSelect.innerHTML = "<option value=''>Pehle class select karein</option>";
    return;
  }

  // Teacher selection must be limited to assigned classes.
  if (
    hasRole("teacher") &&
    !profileClasses.some(item => item.id === classId)
  ) {
    studentSelect.innerHTML = "<option value=''>Not permitted</option>";
    if (message) message.textContent = "Aap is class ke assigned teacher nahi hain.";
    return;
  }

  try {
    const { data, error } = await sb
      .from("students")
      .select("id,full_name,admission_number")
      .eq("class_id", classId)
      .eq("status", "active")
      .order("full_name");

    if (error) throw error;

    profileStudents = data || [];

    studentSelect.innerHTML = `
      <option value="">Select Student</option>
      ${profileStudents.map(student => `
        <option value="${safe(student.id)}">
          ${safe(student.full_name)}
          ${student.admission_number
            ? " - " + safe(student.admission_number)
            : ""}
        </option>
      `).join("")}
    `;

    studentSelect.disabled = false;

    if (!profileStudents.length && message) {
      message.textContent = "Is class mein active student nahi mila.";
    }

  } catch (error) {
    studentSelect.innerHTML = "<option value=''>Student load error</option>";
    if (message) message.textContent = getErrorMessage(error);
  }
}

// SAVE NEW STUDENT

async function saveStudent(event) {
  event.preventDefault();

  if (!hasRole("principal")) return;

  const message = document.getElementById("studentMessage");

  const payload = {
    admission_number: document.getElementById("admissionNumber").value.trim(),
    full_name: document.getElementById("studentName").value.trim(),
    date_of_birth: document.getElementById("studentDob").value || null,
    gender: document.getElementById("studentGender").value || null,
    admission_date: document.getElementById("studentAdmissionDate").value || null,
    class_id: document.getElementById("studentClass").value || null,

    father_name: document.getElementById("fatherName").value.trim() || null,
    father_phone: document.getElementById("fatherPhone").value.trim() || null,
    mother_name: document.getElementById("motherName").value.trim() || null,
    mother_phone: document.getElementById("motherPhone").value.trim() || null,

    guardian_name: document.getElementById("guardianName").value.trim() || null,
    guardian_relation: document.getElementById("guardianRelation").value.trim() || null,
    guardian_phone: document.getElementById("guardianPhone").value.trim() || null,

    address: document.getElementById("studentAddress").value.trim() || null,
    emergency_contact_name: document.getElementById("emergencyName").value.trim() || null,
    emergency_contact_phone: document.getElementById("emergencyPhone").value.trim() || null,

    status: "active"
  };

  if (!payload.admission_number || !payload.full_name) {
    message.textContent = "Admission number aur student name zaroori hain.";
    return;
  }

  message.textContent = "Student save ho raha hai...";

  try {
    const { error } = await sb.from("students").insert(payload);
    if (error) throw error;

    message.textContent = "Student admission successfully save ho gaya!";
    document.getElementById("studentForm").reset();

    await loadStudents();
    await loadProfileStudents();

  } catch (error) {
    message.textContent = "Save error: " + getErrorMessage(error);
  }
}

// STUDENT LIST

async function loadStudents() {
  const list = document.getElementById("studentList");
  if (!list) return;

  list.textContent = "Loading students...";

  try {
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

    if (error) throw error;

    list.innerHTML = `
      <table>
        <thead>
          <tr>
            <th>Admission No.</th>
            <th>Name</th>
            <th>Class</th>
            <th>Status</th>
            <th>Profile</th>
            ${hasRole("principal") ? "<th>Select Family</th>" : ""}
          </tr>
        </thead>
        <tbody>
          ${(data || []).map(s => `
            <tr>
              <td>${displayValue(s.admission_number)}</td>
              <td>${safe(s.full_name)}</td>
              <td>${safe(s.classes?.class_name || "Not assigned")}
                ${safe(s.classes?.section || "")}</td>
              <td>${displayValue(s.status)}</td>
              <td>
                <button onclick="showCompleteStudentProfile('${safe(s.id)}','studentCompleteProfile')">
                  View
                </button>
              </td>
              ${hasRole("principal") ? `
                <td>
                  <input type="checkbox" class="family-student"
                    value="${safe(s.id)}" style="width:auto">
                </td>
              ` : ""}
            </tr>
          `).join("")}
        </tbody>
      </table>
      ${!data?.length ? "<p>Abhi koi student record nahi hai.</p>" : ""}
    `;

  } catch (error) {
    list.textContent = "Student loading error: " + getErrorMessage(error);
  }
}

// COMPLETE STUDENT PROFILE

async function showCompleteStudentProfile(
  studentId,
  targetId = "studentCompleteProfile"
) {
  const target = document.getElementById(targetId);
  if (!target || !currentProfile) return;

  // Student access is checked against the fetched class, not the current dropdown.
  // This allows the View button in the student list while still restricting teachers.
  target.innerHTML = "<p>Complete student profile load ho rahi hai...</p>";

  try {
    const { data: student, error: studentError } = await sb
      .from("students")
      .select(`
        id,admission_number,full_name,date_of_birth,admission_date,
        class_id,status,gender,father_name,father_phone,
        mother_name,mother_phone,guardian_name,guardian_relation,
        guardian_phone,address,emergency_contact_name,
        emergency_contact_phone,created_at,
        classes(class_name,section)
      `)
      .eq("id", studentId)
      .single();

    if (studentError) throw studentError;

    if (
      hasRole("teacher") &&
      !profileClasses.some(item => item.id === student.class_id)
    ) {
      target.textContent = "Aapko is student ki profile dekhne ki permission nahi hai.";
      return;
    }

    selectedStudent = student;

    const [
      attendanceResult,
      feeResult,
      homeworkResult,
      resultResult
    ] = await Promise.all([
      sb.from("attendance")
        .select("attendance_date,status")
        .eq("student_id", studentId)
        .order("attendance_date", { ascending: false })
        .limit(500),

      sb.from("fee_records")
        .select("id,fee_title,amount,due_date,academic_year_id,created_at")
        .eq("student_id", studentId)
        .order("created_at", { ascending: false }),

      student.class_id
        ? sb.from("homework")
            .select("id,title,subject,description,due_date,created_at,class_id")
            .eq("class_id", student.class_id)
            .order("created_at", { ascending: false })
            .limit(100)
        : Promise.resolve({ data: [], error: null }),

      sb.from("results")
        .select("exam_name,subject,marks_obtained,max_marks,academic_year_id,created_at")
        .eq("student_id", studentId)
        .order("created_at", { ascending: false })
        .limit(500)
    ]);

    if (attendanceResult.error) throw attendanceResult.error;
    if (feeResult.error) throw feeResult.error;
    if (homeworkResult.error) throw homeworkResult.error;
    if (resultResult.error) throw resultResult.error;

    const attendance = attendanceResult.data || [];
    const fees = feeResult.data || [];
    const homework = homeworkResult.data || [];
    const results = resultResult.data || [];

    let payments = [];

    const feeIds = fees.map(fee => fee.id).filter(Boolean);

    if (feeIds.length) {
      const { data, error } = await sb
        .from("fee_payments")
        .select("fee_record_id,amount_paid,payment_date,payment_method,receipt_number")
        .in("fee_record_id", feeIds)
        .order("payment_date", { ascending: false });

      if (error) throw error;
      payments = data || [];
    }

    const totalFees = fees.reduce(
      (sum, fee) => sum + Number(fee.amount || 0), 0
    );

    const totalPaid = payments.reduce(
      (sum, payment) => sum + Number(payment.amount_paid || 0), 0
    );

    const presentCount = attendance.filter(
      item => item.status === "present"
    ).length;

    const absentCount = attendance.filter(
      item => item.status === "absent"
    ).length;

    const lateCount = attendance.filter(
      item => item.status === "late"
    ).length;

    const attendanceNote = attendance.length >= 500
      ? "<p class='muted'>Latest 500 attendance records shown. Older records may not be included.</p>"
      : "";

    target.innerHTML = `
      <div class="panel student-profile-card">

        <div class="row between">
          <div>
            <h2>${safe(student.full_name)}</h2>
            <p class="muted">Complete Student Profile</p>
          </div>
          <span class="tag">${safe(student.status || "active")}</span>
        </div>

        <div class="profile-section">
          <h3>🎓 Basic Information</h3>
          <div class="profile-grid">
            <div><b>Admission Number</b><p>${displayValue(student.admission_number)}</p></div>
            <div><b>Student Name</b><p>${displayValue(student.full_name)}</p></div>
            <div><b>Date of Birth</b><p>${formatDate(student.date_of_birth)}</p></div>
            <div><b>Gender</b><p>${displayValue(student.gender)}</p></div>
            <div><b>Admission Date</b><p>${formatDate(student.admission_date)}</p></div>
            <div><b>Class</b><p>${displayValue(student.classes?.class_name)} ${safe(student.classes?.section || "")}</p></div>
            <div><b>Student Status</b><p>${displayValue(student.status)}</p></div>
          </div>
        </div>

        <div class="profile-section">
          <h3>👨 Father Details</h3>
          <div class="profile-grid">
            <div><b>Father Name</b><p>${displayValue(student.father_name)}</p></div>
            <div><b>Father Mobile</b><p>${displayValue(student.father_phone)}</p></div>
          </div>
        </div>

        <div class="profile-section">
          <h3>👩 Mother Details</h3>
          <div class="profile-grid">
            <div><b>Mother Name</b><p>${displayValue(student.mother_name)}</p></div>
            <div><b>Mother Mobile</b><p>${displayValue(student.mother_phone)}</p></div>
          </div>
        </div>

        <div class="profile-section">
          <h3>👪 Guardian Details</h3>
          <div class="profile-grid">
            <div><b>Guardian Name</b><p>${displayValue(student.guardian_name)}</p></div>
            <div><b>Relation</b><p>${displayValue(student.guardian_relation)}</p></div>
            <div><b>Guardian Mobile</b><p>${displayValue(student.guardian_phone)}</p></div>
          </div>
        </div>

        <div class="profile-section">
          <h3>📍 Address & Emergency Contact</h3>
          <div class="profile-grid">
            <div><b>Address</b><p>${displayValue(student.address)}</p></div>
            <div><b>Emergency Contact Name</b><p>${displayValue(student.emergency_contact_name)}</p></div>
            <div><b>Emergency Contact Mobile</b><p>${displayValue(student.emergency_contact_phone)}</p></div>
          </div>
        </div>

        <div class="profile-section">
          <h3>📋 Attendance Summary</h3>
          <div class="profile-stats">
            <div><b>${presentCount}</b><span>Present</span></div>
            <div><b>${absentCount}</b><span>Absent</span></div>
            <div><b>${lateCount}</b><span>Late</span></div>
          </div>

          ${attendanceNote}

          ${attendance.length ? `
            <div class="profile-table-wrap">
              <table>
                <thead><tr><th>Date</th><th>Status</th></tr></thead>
                <tbody>
                  ${attendance.map(item => `
                    <tr>
                      <td>${formatDate(item.attendance_date)}</td>
                      <td>${displayValue(item.status)}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          ` : "<p class='muted'>Attendance record abhi available nahi hai.</p>"}
        </div>

        <div class="profile-section">
          <h3>💰 Fee Records & Payments</h3>

          <div class="profile-stats">
            <div><b>${formatAmount(totalFees)}</b><span>Total Fee Records</span></div>
            <div><b>${formatAmount(totalPaid)}</b><span>Total Payments</span></div>
            <div><b>${formatAmount(Math.max(0, totalFees - totalPaid))}</b><span>Difference</span></div>
          </div>

          <p class="muted">
            Difference sirf fee records ke amount aur listed payments ka calculation hai.
            Discounts, waivers ya adjustments alag se record kiye gaye hon to yeh balance unhe include nahi karta.
          </p>

          ${fees.length ? `
            <div class="profile-table-wrap">
              <table>
                <thead>
                  <tr><th>Fee</th><th>Amount</th><th>Due Date</th></tr>
                </thead>
                <tbody>
                  ${fees.map(fee => `
                    <tr>
                      <td>${displayValue(fee.fee_title)}</td>
                      <td>${formatAmount(fee.amount)}</td>
                      <td>${formatDate(fee.due_date)}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          ` : "<p class='muted'>Fee record abhi available nahi hai.</p>"}

          <h4>Payment History</h4>

          ${payments.length ? `
            <div class="profile-table-wrap">
              <table>
                <thead>
                  <tr><th>Date</th><th>Amount</th><th>Method</th><th>Receipt</th></tr>
                </thead>
                <tbody>
                  ${payments.map(payment => `
                    <tr>
                      <td>${formatDate(payment.payment_date)}</td>
                      <td>${formatAmount(payment.amount_paid)}</td>
                      <td>${displayValue(payment.payment_method)}</td>
                      <td>${displayValue(payment.receipt_number)}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          ` : "<p class='muted'>Payment history abhi available nahi hai.</p>"}
        </div>

        <div class="profile-section">
          <h3>📚 Homework Records</h3>

          ${homework.length ? `
            ${homework.map(item => `
              <div class="class-row">
                <b>${displayValue(item.title)}</b>
                <p>Subject: ${displayValue(item.subject)}</p>
                <p>Details: ${displayValue(item.description)}</p>
                <p>Due Date: ${formatDate(item.due_date)}</p>
              </div>
            `).join("")}
          ` : "<p class='muted'>Homework record abhi available nahi hai.</p>"}
        </div>

        <div class="profile-section">
          <h3>📊 Examination Results</h3>

          ${results.length ? `
            <div class="profile-table-wrap">
              <table>
                <thead>
                  <tr><th>Exam</th><th>Subject</th><th>Marks</th><th>Maximum</th></tr>
                </thead>
                <tbody>
                  ${results.map(item => `
                    <tr>
                      <td>${displayValue(item.exam_name)}</td>
                      <td>${displayValue(item.subject)}</td>
                      <td>${displayValue(item.marks_obtained)}</td>
                      <td>${displayValue(item.max_marks)}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          ` : "<p class='muted'>Examination result abhi available nahi hai.</p>"}
        </div>

      </div>
    `;

  } catch (error) {
    target.innerHTML = `
      <div class="panel">
        <h3>Profile load nahi ho payi</h3>
        <p>${safe(getErrorMessage(error))}</p>
      </div>
    `;
  }
}

// CREATE FAMILY ACCOUNT

async function createFamilyAccount() {
  if (!hasRole("principal")) {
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

  if (!result) return;

  if (!full_name || !phone || !normalizePhone(phone)) {
    result.textContent = "Parent name aur sahi 10 digit mobile number bharein.";
    return;
  }

  if (!student_ids.length) {
    result.textContent = "Kam se kam ek student select karein.";
    return;
  }

  if (!confirm("Selected students ke liye Family Login create karna hai?")) {
    return;
  }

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

    // Temporary password is shown only in this response.
    // Never save it to a database or local storage.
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
    result.textContent = "Family account error: " + getErrorMessage(error);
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
  if (!hasRole("principal")) {
    content.textContent = "Aapko permission nahi hai.";
    return;
  }

  content.innerHTML = `
    <h2>Classes Management</h2>
    <p>Active Academic Year ke liye classes aur sections manage karein.</p>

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

    try {
      const year = await getActiveAcademicYear();

      if (!year) {
        list.textContent = "Active academic year nahi mila.";
        return;
      }

      const { data, error } = await sb
        .from("classes")
        .select("id,class_name,section,is_active")
        .eq("academic_year_id", year.id)
        .order("class_name");

      if (error) throw error;

      list.innerHTML = (data || []).map(c => `
        <div class="class-row">
          <b>${safe(c.class_name)} - ${safe(c.section)}</b>
          <span>${c.is_active ? "Active" : "Inactive"}</span>
          <button onclick="toggleClass('${safe(c.id)}',${Boolean(c.is_active)})">
            ${c.is_active ? "Deactivate" : "Activate"}
          </button>
        </div>
      `).join("") || "<p>Abhi koi class nahi mili.</p>";

    } catch (error) {
      list.textContent = getErrorMessage(error);
    }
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

      try {
        const year = await getActiveAcademicYear();

        if (!year) {
          message.textContent = "Active academic year nahi mila.";
          return;
        }

        const { error } = await sb.from("classes").insert({
          academic_year_id: year.id,
          class_name,
          section,
          is_active: true
        });

        if (error) throw error;

        message.textContent = "Class / Section successfully add ho gaya!";
        document.getElementById("classForm").reset();
        await loadClasses();

      } catch (error) {
        message.textContent = getErrorMessage(error);
      }
    });

  await loadClasses();
}

// MONTHLY HOMEWORK CLEANUP

async function openHomeworkCleanup(content) {
  if (!hasRole("principal", "teacher")) {
    content.textContent = "Aapko permission nahi hai.";
    return;
  }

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

  if (!month || !preview || !hasRole("principal", "teacher")) return;

  if (button) button.disabled = true;
  preview.textContent = "Loading homework records...";

  try {
    const [year, monthNumber] = month.split("-").map(Number);

    if (
      !Number.isInteger(year) ||
      !Number.isInteger(monthNumber) ||
      monthNumber < 1 ||
      monthNumber > 12
    ) {
      throw new Error("Valid month select karein.");
    }

    const start = new Date(year, monthNumber - 1, 1);
    const end = new Date(year, monthNumber, 1);

    let query = sb.from("homework").select(`
      id,title,subject,created_at,class_id,
      classes(class_name,section)
    `)
      .gte("created_at", start.toISOString())
      .lt("created_at", end.toISOString())
      .order("created_at", { ascending: false });

    if (hasRole("teacher")) {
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
    preview.textContent = "Preview error: " + getErrorMessage(error);
  } finally {
    if (button) button.disabled = false;
  }
}

async function confirmHomeworkCleanup(month) {
  if (!hasRole("principal", "teacher")) return;

  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) {
    alert("Invalid month.");
    return;
  }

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
    preview.textContent = "Delete failed: " + getErrorMessage(error);
  }
}

// ACTIVATE / DEACTIVATE CLASS

async function toggleClass(id, currentStatus) {
  if (!hasRole("principal")) return;

  try {
    const { error } = await sb
      .from("classes")
      .update({ is_active: !currentStatus })
      .eq("id", id);

    if (error) throw error;

    await openModule("Classes");

  } catch (error) {
    alert(getErrorMessage(error));
  }
}

// LOGOUT

async function logout() {
  const { error } = await sb.auth.signOut();

  if (error) {
    alert(error.message);
    return;
  }

  currentProfile = null;
  resetProfileState();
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


async function openDataModule(moduleName, content) {
  const configs = {
    "Attendance": {table:"attendance", title:"Attendance Records", columns:"attendance_date,status,student_id,class_id", order:"attendance_date"},
    "Homework": {table:"homework", title:"Homework & Assignments", columns:"title,subject,description,due_date,class_id,created_at", order:"created_at"},
    "Fees": {table:"fee_records", title:"Fee Records (Teachers: view only)", columns:"fee_title,amount,due_date,student_id,academic_year_id", order:"created_at"},
    "Results": {table:"results", title:"Examination Results", columns:"exam_name,subject,marks_obtained,max_marks,student_id,academic_year_id", order:"created_at"},
    "Timetable": {table:"timetable", title:"Class Timetable", columns:"day_of_week,subject,start_time,end_time,class_id,teacher_user_id", order:"day_of_week"},
    "Notices": {table:"notices", title:"School Notices", columns:"title,message,created_at,published_by", order:"created_at"}
  };
  if (moduleName === "Teachers") {
    content.innerHTML = "<h2>Teacher Directory & Assignments</h2><div class='panel' id='genericModuleRows'>Loading...</div>";
    const {data,error}=await sb.from("teacher_assignments").select("teacher_user_id,class_id,is_class_incharge,classes(class_name,section)").order("created_at",{ascending:false});
    if(error) throw error;
    const ids=[...new Set((data||[]).map(x=>x.teacher_user_id))];
    const {data:profiles,error:pe}=ids.length?await sb.from("profiles").select("user_id,full_name,phone").in("user_id",ids):{data:[],error:null};
    if(pe) throw pe;
    const map=new Map((profiles||[]).map(p=>[p.user_id,p]));
    document.getElementById("genericModuleRows").innerHTML=(data||[]).map(a=>{const p=map.get(a.teacher_user_id)||{};return "<p><b>"+safe(p.full_name||"Teacher")+"</b> · "+safe(p.phone||"")+" — "+safe(a.classes?.class_name||"")+" "+safe(a.classes?.section||"")+(a.is_class_incharge?" (Class In-charge)":"")+"</p>";}).join("")||"No teacher assignments.";
    return;
  }
  if (moduleName === "Academic Years") {
    content.innerHTML="<h2>Academic Years</h2><div class='panel' id='genericModuleRows'>Loading...</div>";
    const {data,error}=await sb.from("academic_years").select("name,start_date,end_date,is_active").order("start_date",{ascending:false});
    if(error) throw error;
    document.getElementById("genericModuleRows").innerHTML=(data||[]).map(y=>"<p><b>"+safe(y.name)+"</b> · "+formatDate(y.start_date)+" to "+formatDate(y.end_date)+" · "+(y.is_active?"ACTIVE":"Inactive")+"</p>").join("")||"No academic years.";
    return;
  }
  const cfg=configs[moduleName];
  if(!cfg){content.textContent="Module not available.";return;}
  content.innerHTML="<h2>"+safe(cfg.title)+"</h2><div class='panel'><p>Records are loaded according to your signed-in role and Supabase Row Level Security.</p><div id='genericModuleRows'>Loading records...</div></div>";
  const {data,error}=await sb.from(cfg.table).select(cfg.columns).order(cfg.order,{ascending:false}).limit(200);
  if(error) throw error;
  const rows=data||[];
  const box=document.getElementById("genericModuleRows");
  if(!rows.length){box.textContent="No records found.";return;}
  box.innerHTML=rows.map(row=>"<article class='panel'>"+Object.entries(row).map(([k,v])=>"<p><b>"+safe(k.replace(/_/g," "))+":</b> "+safe(v===null?"—":v)+"</p>").join("")+"</article>").join("");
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
window.showCompleteStudentProfile = showCompleteStudentProfile;

// START

changeLoginType();
checkSession();
