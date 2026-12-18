
// J L PUBLIC SCHOOL - Integrated Portal Release 4
// Student Complete Profile + Safer Record Loading + Blue & White Dashboard

const sb = window.supabase.createClient(
  window.SUPABASE_URL,
  window.SUPABASE_PUBLISHABLE_KEY,
  { auth: { autoRefreshToken: true, persistSession: true } }
);
window.JLPSOffline?.init(sb);


/* English / Hindi portal language selector */
const JLPS_LANGUAGE_PACK = {
  hi: {
    "Home":"होम","About":"हमारे बारे में","Contact":"संपर्क","Login":"लॉगिन",
    "Welcome to J L PUBLIC SCHOOL":"जे एल पब्लिक स्कूल में आपका स्वागत है","Education is the key to success.":"शिक्षा सफलता की कुंजी है।",
    "Portal Login":"पोर्टल लॉगिन","About Our School":"हमारे विद्यालय के बारे में","School Portal Login":"स्कूल पोर्टल लॉगिन",
    "Select Login Type":"लॉगिन का प्रकार चुनें","Parent":"अभिभावक","Teacher":"शिक्षक","Principal":"प्रधानाचार्य",
    "Password":"पासवर्ड","Enter password":"पासवर्ड दर्ज करें","Contact Us":"हमसे संपर्क करें","View School Location":"विद्यालय का स्थान देखें",
    "Students":"विद्यार्थी","Teachers":"शिक्षक","Classes":"कक्षाएँ","Attendance":"उपस्थिति","Homework":"गृहकार्य",
    "Homework Cleanup":"गृहकार्य हटाएँ","Results":"परिणाम","Timetable":"समय-सारणी","Notices":"सूचनाएँ",
    "Academic Years":"शैक्षणिक सत्र","Parent Mobile Logins":"अभिभावक मोबाइल लॉगिन","Year-end Cleanup":"सत्र समाप्ति सफाई",
    "Student Complete Profile":"विद्यार्थी की पूरी जानकारी","New Student Admission":"नया प्रवेश","Student Records":"विद्यार्थी रिकॉर्ड",
    "Save Student Admission":"प्रवेश सुरक्षित करें","Admission Number *":"प्रवेश संख्या *","Student Full Name *":"विद्यार्थी का पूरा नाम *",
    "Date of Birth":"जन्म तिथि","Gender":"लिंग","Admission Date":"प्रवेश तिथि","Class / Section":"कक्षा / सेक्शन",
    "Father Details":"पिता का विवरण","Father Name":"पिता का नाम","Father Mobile":"पिता का मोबाइल","Mother Details":"माता का विवरण",
    "Mother Name":"माता का नाम","Mother Mobile":"माता का मोबाइल","Guardian Details":"अभिभावक का विवरण","Guardian Name":"अभिभावक का नाम",
    "Guardian Relation":"अभिभावक से संबंध","Guardian Mobile":"अभिभावक का मोबाइल","Address & Emergency Contact":"पता और आपातकालीन संपर्क",
    "Full Address":"पूरा पता","Emergency Contact Name":"आपातकालीन संपर्क का नाम","Emergency Contact Mobile":"आपातकालीन संपर्क मोबाइल",
    "Select Class":"कक्षा चुनें","Select Student":"विद्यार्थी चुनें","Not provided":"जानकारी उपलब्ध नहीं","Not assigned":"आवंटित नहीं",
    "Loading...":"लोड हो रहा है...","Loading students...":"विद्यार्थियों की सूची लोड हो रही है...","Fees":"शुल्क",
    "Add":"जोड़ें","Save":"सुरक्षित करें","Cancel":"रद्द करें","Update":"अपडेट करें","Delete":"हटाएँ","Edit":"संपादित करें",
    "Search":"खोजें","Submit":"जमा करें","Name":"नाम","Mobile":"मोबाइल","Class":"कक्षा","Section":"सेक्शन",
    "Date":"तिथि","Status":"स्थिति","Amount":"राशि","Payment":"भुगतान","Total":"कुल","Balance":"बाकी राशि",
    "Paid":"जमा","Pending":"बाकी","Present":"उपस्थित","Absent":"अनुपस्थित","Select Gender":"लिंग चुनें",
    "Male":"पुरुष","Female":"महिला","Other":"अन्य","Enable Alerts":"अलर्ट चालू करें","🔔 Enable Alerts":"🔔 अलर्ट चालू करें",
    "✓ Background Alerts Enabled":"✓ बैकग्राउंड अलर्ट चालू हैं","Install App":"ऐप इंस्टॉल करें","📲 Install App":"📲 ऐप इंस्टॉल करें",
    "Logout":"लॉगआउट","Forgot password?":"पासवर्ड भूल गए?","View Complete Profile":"पूरी जानकारी देखें",
    "Select Child":"बच्चा चुनें","Choose Student":"विद्यार्थी चुनें"
  },
  hinglish: {
    "Home":"Home","About":"School ke baare mein","Contact":"Sampark","Login":"Login",
    "Welcome to J L PUBLIC SCHOOL":"J L PUBLIC SCHOOL mein aapka swagat hai","Education is the key to success.":"Shiksha safalta ki kunji hai.",
    "Portal Login":"Portal Login","About Our School":"Hamare School ke baare mein","School Portal Login":"School Portal Login",
    "Select Login Type":"Login ka type chunein","Parent":"Abhibhavak","Teacher":"Teacher","Principal":"Principal",
    "Password":"Password","Enter password":"Password daalein","Contact Us":"Humse sampark karein","View School Location":"School ka location dekhein",
    "Students":"Students","Teachers":"Teachers","Classes":"Classes","Attendance":"Hazri","Homework":"Home Work",
    "Homework Cleanup":"Homework saaf karein","Results":"Result","Timetable":"Time Table","Notices":"Notices",
    "Academic Years":"Academic Session","Parent Mobile Logins":"Parent Mobile Login","Year-end Cleanup":"Session end safai",
    "Student Complete Profile":"Student ki poori jankari","New Student Admission":"Naya Admission","Student Records":"Student Records",
    "Save Student Admission":"Admission save karein","Admission Number *":"Admission Number *","Student Full Name *":"Student ka poora naam *",
    "Date of Birth":"Janam ki tareekh","Gender":"Gender","Admission Date":"Admission ki tareekh","Class / Section":"Class / Section",
    "Father Details":"Father ki details","Father Name":"Father ka naam","Father Mobile":"Father ka mobile","Mother Details":"Mother ki details",
    "Mother Name":"Mother ka naam","Mother Mobile":"Mother ka mobile","Guardian Details":"Guardian ki details","Guardian Name":"Guardian ka naam",
    "Guardian Relation":"Guardian se rishta","Guardian Mobile":"Guardian ka mobile","Address & Emergency Contact":"Address aur Emergency Contact",
    "Full Address":"Poora address","Emergency Contact Name":"Emergency contact ka naam","Emergency Contact Mobile":"Emergency contact mobile",
    "Select Class":"Class chunein","Select Student":"Student chunein","Not provided":"Di nahi gayi","Not assigned":"Assign nahi hai",
    "Loading...":"Load ho raha hai...","Loading students...":"Students load ho rahe hain...","Fees":"Fees",
    "Add":"Add karein","Save":"Save karein","Cancel":"Cancel","Update":"Update karein","Delete":"Delete karein",
    "Edit":"Edit karein","Search":"Search karein","Submit":"Submit karein","Name":"Naam","Mobile":"Mobile",
    "Class":"Class","Section":"Section","Date":"Date","Status":"Status","Amount":"Amount","Payment":"Payment",
    "Total":"Total","Balance":"Baaki","Paid":"Jama","Pending":"Baaki","Present":"Present","Absent":"Absent",
    "Select Gender":"Gender chunein","Male":"Male","Female":"Female","Other":"Other","Enable Alerts":"Alerts chalu karein",
    "🔔 Enable Alerts":"🔔 Alerts chalu karein","✓ Background Alerts Enabled":"✓ Background alerts chalu hain",
    "Install App":"App install karein","📲 Install App":"📲 App install karein","Logout":"Logout",
    "Forgot password?":"Password bhool gaye?","View Complete Profile":"Poori details dekhein"
  }
};

// Additional translations used across the live dashboard and forms.
Object.assign(JLPS_LANGUAGE_PACK.hi, {
  "Language / भाषा":"भाषा चुनें","Language":"भाषा","Dashboard":"डैशबोर्ड","Open module":"मॉड्यूल खोलें",
  "Academic Session:":"शैक्षणिक सत्र:","Academic year:":"शैक्षणिक वर्ष:","Not set":"निर्धारित नहीं",
  "Not available":"उपलब्ध नहीं","Add Homework":"गृहकार्य जोड़ें","Select Date":"तिथि चुनें",
  "Homework Date":"गृहकार्य की तिथि","Due Date":"जमा करने की तिथि","Subject":"विषय",
  "Description":"विवरण","Instructions":"निर्देश","Save Homework":"गृहकार्य सुरक्षित करें",
  "Publish Homework":"गृहकार्य प्रकाशित करें","Select Subject":"विषय चुनें","Select Section":"सेक्शन चुनें",
  "Select Academic Year":"शैक्षणिक सत्र चुनें","Choose Class":"कक्षा चुनें","Choose Date":"तिथि चुनें",
  "No records found.":"कोई रिकॉर्ड नहीं मिला।","No students found.":"कोई विद्यार्थी नहीं मिला।",
  "No homework found.":"कोई गृहकार्य नहीं मिला।","No classes assigned.":"कोई कक्षा आवंटित नहीं है।",
  "Assigned Classes":"आवंटित कक्षाएँ","Class In-charge":"कक्षा प्रभारी","Teacher Details":"शिक्षक विवरण",
  "Create Teacher Account":"शिक्षक खाता बनाएँ","Teacher Name":"शिक्षक का नाम","Teacher Mobile Number":"शिक्षक का मोबाइल नंबर",
  "Assign Class":"कक्षा आवंटित करें","Remove Assignment":"आवंटन हटाएँ","Edit Details":"विवरण बदलें",
  "Deactivate":"निष्क्रिय करें","Reactivate":"फिर सक्रिय करें","View Only":"केवल देखने की अनुमति",
  "Fee Records":"शुल्क रिकॉर्ड","Fee Payments":"शुल्क भुगतान","Add Fee":"शुल्क जोड़ें",
  "Record Payment":"भुगतान दर्ज करें","Payment Date":"भुगतान की तिथि","Payment Method":"भुगतान का तरीका",
  "Receipt Number":"रसीद संख्या","Examination":"परीक्षा","Marks":"अंक","Maximum Marks":"अधिकतम अंक",
  "Save Result":"परिणाम सुरक्षित करें","Add Result":"परिणाम जोड़ें","Class Timetable":"कक्षा समय-सारणी",
  "Day":"दिन","Period":"पीरियड","Start Time":"शुरू होने का समय","End Time":"समाप्त होने का समय",
  "Add Notice":"सूचना जोड़ें","Notice Title":"सूचना का शीर्षक","Notice Message":"सूचना का संदेश",
  "Publish Notice":"सूचना प्रकाशित करें","Allow Teacher to Publish Notices":"शिक्षक को सूचना प्रकाशित करने दें",
  "Enable Alerts":"अलर्ट चालू करें","Logout":"लॉग आउट","Confirm":"पुष्टि करें","Back":"वापस",
  "Refresh":"रीफ्रेश करें","Download":"डाउनलोड करें","Download Full Excel Backup":"पूरे स्कूल का Excel बैकअप डाउनलोड करें",
  "Select Student":"विद्यार्थी चुनें","Student Name":"विद्यार्थी का नाम","Roll Number":"अनुक्रमांक",
  "Admission Number":"प्रवेश संख्या","Father's Name":"पिता का नाम","Mother's Name":"माता का नाम",
  "Phone Number":"फोन नंबर","Address":"पता","Save Changes":"बदलाव सुरक्षित करें",
  "One-time Combined Homework":"एक साथ सभी विषयों का गृहकार्य",
  "Class":"कक्षा","Due Date (optional)":"जमा करने की तिथि (वैकल्पिक)",
  "Publish All Selected Subjects Together":"चुने हुए सभी विषयों का गृहकार्य एक साथ प्रकाशित करें",
  "Published Homework":"प्रकाशित गृहकार्य","Homework for Your Children":"आपके बच्चों का गृहकार्य",
  "Hindi":"हिंदी","English":"अंग्रेज़ी","Mathematics":"गणित","Science":"विज्ञान","SST":"सामाजिक अध्ययन",
  "GK":"सामान्य ज्ञान","GS":"सामान्य अध्ययन","Computer":"कंप्यूटर","Sanskrit":"संस्कृत",
  "Drawing / Art":"चित्रकला","Moral Science":"नैतिक शिक्षा","Physical Education":"शारीरिक शिक्षा",
  "EVS":"पर्यावरण अध्ययन","Urdu":"उर्दू","Art & Craft":"कला एवं शिल्प",
  "Value Education":"मूल्य शिक्षा","Library":"पुस्तकालय",
  "Other Subject":"अन्य विषय",
  "Enter subject name":"विषय का नाम लिखें",
  "Weekly Schedule":"साप्ताहिक समय-सारणी","Add Period":"पीरियड जोड़ें",
  "Assigned Teacher (optional)":"आवंटित शिक्षक (वैकल्पिक)",
  "Periods are arranged by day and start time.":"पीरियड दिन और शुरू होने के समय के अनुसार व्यवस्थित हैं।",
  "Monday":"सोमवार","Tuesday":"मंगलवार","Wednesday":"बुधवार","Thursday":"गुरुवार",
  "Friday":"शुक्रवार","Saturday":"शनिवार","Sunday":"रविवार",
  "Publishing all selected subjects...":"सभी चुने हुए विषयों का गृहकार्य प्रकाशित हो रहा है...",
  "Choose a class, tick the subjects that need homework, and enter the work for each. All selected subjects will be published together.":"कक्षा चुनें, जिन विषयों का गृहकार्य देना है उन पर टिक करें और प्रत्येक का गृहकार्य लिखें। सभी चुने हुए विषय एक साथ प्रकाशित होंगे।",
  "Write homework here...":"यहाँ गृहकार्य लिखें...",
  "Please select your assigned class first.":"कृपया पहले अपनी आवंटित कक्षा चुनें।",
  "Please select at least one subject.":"कृपया कम से कम एक विषय चुनें।",
  "Please complete every checked subject or untick it.":"कृपया हर चुने हुए विषय का गृहकार्य लिखें या उसका टिक हटाएँ.",
  " homework is empty. Enter the homework or untick that subject.":" का गृहकार्य खाली है। गृहकार्य लिखें या उस विषय का टिक हटाएँ।",
  "All selected subjects have been published together.":"सभी चुने हुए विषयों का गृहकार्य एक साथ प्रकाशित हो गया है।"
});
Object.assign(JLPS_LANGUAGE_PACK.hinglish, {
  "Language / भाषा":"Language chunein","Dashboard":"Dashboard","Open module":"Module kholein",
  "Academic Session:":"Academic Session:","Academic year:":"Academic year:","Not set":"Set nahi hai",
  "Not available":"Available nahi","Add Homework":"Homework add karein","Select Date":"Date chunein",
  "Homework Date":"Homework ki date","Due Date":"Jama karne ki date","Subject":"Subject",
  "Description":"Details","Instructions":"Instructions","Save Homework":"Homework save karein",
  "Publish Homework":"Homework publish karein","Select Subject":"Subject chunein","Select Section":"Section chunein",
  "Select Academic Year":"Academic Session chunein","Choose Class":"Class chunein","Choose Date":"Date chunein",
  "No records found.":"Koi record nahi mila.","No students found.":"Koi student nahi mila.",
  "No homework found.":"Koi homework nahi mila.","No classes assigned.":"Koi class assign nahi hai.",
  "Assigned Classes":"Assigned Classes","Class In-charge":"Class In-charge","Teacher Details":"Teacher ki details",
  "Create Teacher Account":"Teacher account banayein","Teacher Name":"Teacher ka naam","Teacher Mobile Number":"Teacher ka mobile number",
  "Assign Class":"Class assign karein","Remove Assignment":"Assignment hata dein","Edit Details":"Details edit karein",
  "Deactivate":"Deactivate karein","Reactivate":"Dobara active karein","View Only":"Sirf dekh sakte hain",
  "Fee Records":"Fees records","Fee Payments":"Fees payment","Add Fee":"Fees add karein",
  "Record Payment":"Payment record karein","Payment Date":"Payment ki date","Payment Method":"Payment ka tareeka",
  "Receipt Number":"Receipt number","Examination":"Exam","Marks":"Marks","Maximum Marks":"Maximum marks",
  "Save Result":"Result save karein","Add Result":"Result add karein","Class Timetable":"Class Time Table",
  "Day":"Day","Period":"Period","Start Time":"Start time","End Time":"End time",
  "Add Notice":"Notice add karein","Notice Title":"Notice ka title","Notice Message":"Notice ka message",
  "Publish Notice":"Notice publish karein","Allow Teacher to Publish Notices":"Teacher ko notice publish karne dein",
  "Confirm":"Confirm karein","Back":"Wapas","Refresh":"Refresh karein","Download":"Download karein",
  "Save Changes":"Changes save karein","Student Name":"Student ka naam","Roll Number":"Roll number",
  "Admission Number":"Admission number","Father's Name":"Father ka naam","Mother's Name":"Mother ka naam",
  "Phone Number":"Phone number","Address":"Address",
  "One-time Combined Homework":"Ek saath sabhi subjects ka homework",
  "Due Date (optional)":"Due date (optional)",
  "Publish All Selected Subjects Together":"Selected subjects ka homework ek saath publish karein",
  "Published Homework":"Published Homework","Homework for Your Children":"Aapke bachchon ka Homework",
  "Hindi":"Hindi","English":"English","Mathematics":"Maths","Science":"Science","SST":"SST",
  "GK":"GK","GS":"GS","Computer":"Computer","Sanskrit":"Sanskrit",
  "Drawing / Art":"Drawing / Art","Moral Science":"Moral Science","Physical Education":"Physical Education",
  "EVS":"EVS","Urdu":"Urdu","Art & Craft":"Art & Craft",
  "Value Education":"Value Education","Library":"Library",
  "Other Subject":"Other Subject",
  "Enter subject name":"Subject ka naam likhein",
  "Weekly Schedule":"Weekly Time Table","Add Period":"Period add karein",
  "Assigned Teacher (optional)":"Assigned Teacher (optional)",
  "Periods are arranged by day and start time.":"Periods day aur start time ke hisaab se hain.",
  "Monday":"Monday","Tuesday":"Tuesday","Wednesday":"Wednesday","Thursday":"Thursday",
  "Friday":"Friday","Saturday":"Saturday","Sunday":"Sunday",
  "Publishing all selected subjects...":"Sabhi selected subjects ka homework publish ho raha hai...",
  "Choose a class, tick the subjects that need homework, and enter the work for each. All selected subjects will be published together.":"Class chunein, jin subjects ka homework dena hai unhe tick karein aur har subject ka homework likhein. Sab ek saath publish honge.",
  "Write homework here...":"Homework yahan likhein...",
  "Please select your assigned class first.":"Pehle apni assigned class select karein.",
  "Please select at least one subject.":"Kam se kam ek subject select karein.",
  "Please complete every checked subject or untick it.":"Har selected subject ka homework likhein ya uska tick hata dein.",
  " homework is empty. Enter the homework or untick that subject.":" ka homework khaali hai. Homework likhein ya uska tick hata dein.",
  "All selected subjects have been published together.":"Sabhi selected subjects ka homework ek saath publish ho gaya hai.",
  "Choose a class, tick the subjects that need homework, and enter the work for each. All selected subjects will be published together.":"Class chunein, jin subjects ka homework dena hai unhe tick karein aur har subject ka homework likhein. Sab ek saath publish honge.",
  "Write homework here...":"Homework yahan likhein...",
  "Please select your assigned class first.":"Pehle apni assigned class select karein.",
  "Please select at least one subject.":"Kam se kam ek subject select karein.",
  " homework is empty. Enter the homework or untick that subject.":" ka homework khaali hai. Homework likhein ya uska tick hata dein.",
  "All selected subjects have been published together.":"Sabhi selected subjects ka homework ek saath publish ho gaya hai."
});
let jlpsCurrentLanguage = "en";
const jlpsOriginalText = new WeakMap();
const jlpsOriginalAttributes = new WeakMap();
function jlpsTranslateNode(node) {
  if (!node || node.nodeType !== Node.TEXT_NODE) return;
  if (!jlpsOriginalText.has(node)) jlpsOriginalText.set(node,node.nodeValue);
  const original=jlpsOriginalText.get(node), key=original.trim();
  if (!key) return;
  const translated=jlpsCurrentLanguage==="en" ? original : (JLPS_LANGUAGE_PACK[jlpsCurrentLanguage]?.[key] ?? original);
  if (node.nodeValue!==translated) node.nodeValue=translated;
}
function jlpsTranslateElement(element) {
  if (!element || element.nodeType!==Node.ELEMENT_NODE || ["SCRIPT","STYLE","NOSCRIPT","CODE","PRE"].includes(element.tagName)) return;
  const walker=document.createTreeWalker(element,NodeFilter.SHOW_TEXT), nodes=[];
  while(walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(jlpsTranslateNode);
  ["placeholder","title","aria-label"].forEach(attr=>{
    if(!element.hasAttribute(attr)) return;
    let original=jlpsOriginalAttributes.get(element);
    if(!original){original={};jlpsOriginalAttributes.set(element,original);}
    if(!(attr in original)) original[attr]=element.getAttribute(attr);
    const value=original[attr];
    element.setAttribute(attr,jlpsCurrentLanguage==="en"?value:(JLPS_LANGUAGE_PACK[jlpsCurrentLanguage]?.[value]??value));
  });
}
function setPortalLanguage(language) {
  jlpsCurrentLanguage=["en","hi"].includes(language)?language:"en";
  try{localStorage.setItem("jlps_language",jlpsCurrentLanguage);}catch(_){}
  jlpsTranslateElement(document.body);
  document.querySelectorAll("[data-jlps-language]").forEach(select=>select.value=jlpsCurrentLanguage);
}
function createLanguageSelect() {
  const select=document.createElement("select");
  select.dataset.jlpsLanguage="true";select.setAttribute("aria-label","Select language");
  select.style.cssText="padding:8px 10px;border-radius:7px;border:1px solid #cbd5e1;font-weight:700;background:white;color:#123b70;max-width:116px";
  select.className='portal-language-select';
   select.innerHTML='<option value="en">English</option><option value="hi">हिन्दी</option>';
  select.value=jlpsCurrentLanguage;select.addEventListener("change",()=>setPortalLanguage(select.value));
  return select;
}
function addPortalLanguageSelectors() {
  // Public homepage: keep the language picker immediately visible in the
  // school header, before a visitor reaches the login form.
  const header=document.querySelector(".header");
  if(header&&!header.querySelector(".public-language-picker")) {
    const wrap=document.createElement("div");
    wrap.className="public-language-picker";
    const label=document.createElement("span");
    label.textContent="Language / भाषा";
    wrap.appendChild(label);
    wrap.appendChild(createLanguageSelect());
    header.appendChild(wrap);
  }
  // Signed-in portal: keep language selection in the sidebar account list.
  const sidebarBottom=document.querySelector(".portal-sidebar-bottom");
  if(sidebarBottom&&!sidebarBottom.querySelector("[data-jlps-language]")) {
    const wrap=document.createElement("div");
    wrap.className="portal-sidebar-language";
    const label=document.createElement("label");
    label.textContent="Language";
    label.appendChild(createLanguageSelect());
    wrap.appendChild(label);
    sidebarBottom.insertBefore(wrap,sidebarBottom.querySelector(".portal-nav-title"));
  }
}
function initializePortalLanguages() {
  try{jlpsCurrentLanguage=localStorage.getItem("jlps_language")||"en";}catch(_){jlpsCurrentLanguage="en";}
  if(!["en","hi"].includes(jlpsCurrentLanguage)) jlpsCurrentLanguage="en";
  addPortalLanguageSelectors();jlpsTranslateElement(document.body);
  if(!window.__jlpsLanguageObserver) {
    window.__jlpsLanguageObserver=new MutationObserver(records=>{
      records.forEach(record=>record.addedNodes.forEach(node=>{
        if(node.nodeType===Node.TEXT_NODE) jlpsTranslateNode(node);
        else if(node.nodeType===Node.ELEMENT_NODE) jlpsTranslateElement(node);
      }));
      addPortalLanguageSelectors();
    });
    window.__jlpsLanguageObserver.observe(document.body,{childList:true,subtree:true});
  }
}

let currentProfile = null;
let selectedStudent = null;
let activeAcademicYear = null;
let profileStudents = [];
let profileClasses = [];

let pwaInstallPrompt = null;
let noticeRealtimeChannel = null;
let portalServiceWorkerRegistration = null;

async function initializePWA() {
  if ("serviceWorker" in navigator) {
    try {
      portalServiceWorkerRegistration = await navigator.serviceWorker.register("./sw.js", { scope: "./" });
      navigator.serviceWorker.addEventListener("message", event => {
        if (event.data?.type === "OPEN_NOTICES" && currentProfile?.role === "parent") openModule("Notices");
      });
    } catch (error) {
      console.warn("PWA service worker:", error);
    }
  }
  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    pwaInstallPrompt = event;
    updateInstallButton();
  });
  window.addEventListener("appinstalled", () => {
    pwaInstallPrompt = null;
    updateInstallButton();
  });
}

async function warmOfflineSchoolData() {
  if (!navigator.onLine || !currentProfile || !["principal","teacher"].includes(currentProfile.role)) return;
  try {
    const yr = await sb.from("academic_years").select("id,name").eq("is_active",true).limit(1).maybeSingle();
    if (!yr.error && yr.data) await window.JLPSOffline?.snapshot("activeAcademicYear",yr.data);
    const teacherList = await sb.from("profiles").select("user_id,full_name,phone,can_publish_notices,is_active").eq("role","teacher").order("full_name");
    if (!teacherList.error) await window.JLPSOffline?.snapshot("teacherProfiles",teacherList.data||[]);
    let classes = [];
    if (currentProfile.role === "principal") {
      const cr = await sb.from("classes").select("id,class_name,section,academic_year_id,is_active").eq("is_active",true).eq("academic_year_id",yr.data?.id);
      if (!cr.error) classes = cr.data || [];
      const ta = await sb.from("teacher_assignments").select("id,teacher_user_id,class_id,is_class_incharge,assignment_type,classes(class_name,section)").order("created_at",{ascending:false});
      if (!ta.error) await window.JLPSOffline?.snapshot("teacherAssignments",ta.data||[]);
    } else {
      const ar = await sb.from("teacher_assignments").select("id,class_id,is_class_incharge,classes(id,class_name,section,academic_year_id,is_active)").eq("teacher_user_id",currentProfile.user_id);
      if (!ar.error) {
        const rows = ar.data || [];
        await window.JLPSOffline?.snapshot("teacherAssignments",rows);
        classes = rows.map(x=>x.classes).filter(x=>x && x.is_active && x.academic_year_id===yr.data?.id);
        await window.JLPSOffline?.snapshot("teacherIsClassIncharge",rows.some(x=>x.is_class_incharge));
      }
    }
    await window.JLPSOffline?.snapshot("classes",classes);
    for (const cls of classes) {
      const sr = await sb.from("students").select("id,full_name,admission_number,roll_number,class_id,status").eq("class_id",cls.id).eq("status","active").order("roll_number",{ascending:true,nullsFirst:false}).order("full_name",{ascending:true});
      if (!sr.error) await window.JLPSOffline?.snapshot("roster:"+cls.id,sr.data||[]);
    }
    const [ar,hr,rr,tr] = await Promise.all([
      sb.from("attendance").select("id,student_id,class_id,attendance_date,status,students(full_name,admission_number),classes(class_name,section)").order("attendance_date",{ascending:false}).limit(500),
      sb.from("homework").select("id,batch_id,class_id,title,subject,description,due_date,created_at,classes(class_name,section)").order("created_at",{ascending:false}).limit(300),
      sb.from("results").select("id,student_id,exam_name,subject,marks_obtained,max_marks,created_at,students(full_name,admission_number,classes(class_name,section))").order("created_at",{ascending:false}).limit(300),
      sb.from("timetable").select("id,class_id,day_of_week,subject,start_time,end_time,teacher_user_id,classes(class_name,section)").order("start_time").limit(300)
    ]);
    if (!ar.error) {
      await window.JLPSOffline?.snapshot("attendanceHistory",ar.data||[]);
      const groupedAttendance = new Map();
      (ar.data||[]).forEach(row=>{
        const key=row.class_id+":"+row.attendance_date;
        if(!groupedAttendance.has(key))groupedAttendance.set(key,[]);
        groupedAttendance.get(key).push({student_id:row.student_id,status:row.status});
      });
      for(const [key,rows] of groupedAttendance) await window.JLPSOffline?.snapshot("attendance:"+key,rows);
    }
    if (!hr.error) await window.JLPSOffline?.snapshot("homework",hr.data||[]);
    if (!rr.error) await window.JLPSOffline?.snapshot("results",rr.data||[]);
    if (!tr.error) await window.JLPSOffline?.snapshot("timetable",tr.data||[]);
  } catch (error) { console.warn("Offline data warm-up:",error); }
}

function ensurePortalQuickActions() {
  const user = document.querySelector(".portal-user");
  if (!user) return;
  if (!document.getElementById("installPortalApp")) {
    const install = document.createElement("button");
    install.id = "installPortalApp";
    install.type = "button";
    install.textContent = "📲 Install App";
    install.style.cssText = "background:#eaf2ff;color:#123b70;border:1px solid #c9dcf5;border-radius:8px;padding:9px 11px;font-weight:700;cursor:pointer";
    install.addEventListener("click", installSchoolApp);
    user.insertBefore(install, user.querySelector(".portal-logout"));
  }
  if (currentProfile?.role === "parent" && !document.getElementById("enableParentNotifications")) {
    const notify = document.createElement("button");
    notify.id = "enableParentNotifications";
    notify.type = "button";
    notify.textContent = "🔔 Enable Alerts";
    notify.style.cssText = "background:#fff7e6;color:#8a4b08;border:1px solid #f5d59a;border-radius:8px;padding:9px 11px;font-weight:700;cursor:pointer";
    notify.addEventListener("click", enableParentNotifications);
    user.insertBefore(notify, user.querySelector(".portal-logout"));
  }
  updateInstallButton();
}

function updateInstallButton() {
  const buttons = [document.getElementById("installPortalApp"), document.getElementById("installAppPublic")].filter(Boolean);
  if (!buttons.length) return;
  const installed = window.matchMedia?.("(display-mode: standalone)").matches || window.navigator.standalone;
  buttons.forEach(button => {
    button.textContent = installed ? "✓ App Installed" : (button.id === "installAppPublic" ? "📲 मोबाइल में ऐप डाउनलोड करें" : "📲 Install App");
    button.disabled = !!installed;
  });
}

async function installSchoolApp() {
  if (pwaInstallPrompt) {
    pwaInstallPrompt.prompt();
    await pwaInstallPrompt.userChoice;
    pwaInstallPrompt = null;
    updateInstallButton();
    return;
  }
  alert("Chrome menu (⋮) खोलें और 'Install app' या 'Add to Home screen' चुनें।");
}

async function enableParentNotifications() {
  if (currentProfile?.role !== "parent") return;
  const button = document.getElementById("enableParentNotifications");
  if (button) { button.disabled = true; button.textContent = "कृपया प्रतीक्षा करें…"; }
  try {
    if (!("Notification" in window)) {
      throw new Error("इस browser में notifications supported नहीं हैं। Android Chrome में portal खोलें।");
    }
    if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
      throw new Error("इस browser में Background Push उपलब्ध नहीं है। Android Chrome इस्तेमाल करें।");
    }
    let permission = Notification.permission;
    if (permission === "default") permission = await Notification.requestPermission();
    if (permission !== "granted") {
      throw new Error("Notification अनुमति नहीं मिली। Chrome Site Settings में Notifications को Allow करें।");
    }

    // Background Push registration must not depend on Realtime being available.
    const subscription = await registerParentPushSubscription();
    try { await subscribeToParentNoticeUpdates(); }
    catch (realtimeError) { console.warn("Realtime alerts unavailable; Push remains enabled:", realtimeError); }

    if (!subscription?.endpoint) throw new Error("Push subscription endpoint सेव नहीं हुआ।");
    if (button) { button.textContent = "✓ Background Alerts Enabled"; button.disabled = false; }
    alert("इस फोन का Background Push registration सेव हो गया है और server key सुरक्षित रूप से configure है। ऐप बंद रहने पर नोटिस भेजे जा सकते हैं, बशर्ते फोन में इंटरनेट और Notifications चालू हों।");
  } catch (error) {
    console.error("Background push setup:", error);
    if (button) { button.disabled = false; button.textContent = "🔔 Enable / Repair Alerts"; }
    alert("Background Push setup पूरा नहीं हुआ: " + getErrorMessage(error) + "\\nChrome में साइट/ऐप खोलकर दोबारा कोशिश करें।");
  }
}

function urlBase64ToUint8Array(value) {
  const padding = "=".repeat((4 - value.length % 4) % 4);
  const raw = atob((value + padding).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from([...raw].map(char => char.charCodeAt(0)));
}
async function registerParentPushSubscription() {
  if (currentProfile?.role !== "parent") throw new Error("केवल Parent account alerts चालू कर सकता है।");
  if (!("serviceWorker" in navigator) || !("PushManager" in window)) throw new Error("इस browser में background push supported नहीं है। Android Chrome में installed app खोलें।");
  const registration = portalServiceWorkerRegistration || await navigator.serviceWorker.ready;
  const { data: vapidConfig, error: vapidError } = await sb.functions.invoke("web-push-vapid-config", { body: {} });
  if (vapidError) throw vapidError;
  if (!vapidConfig?.success || !vapidConfig?.publicKey) throw new Error(vapidConfig?.error || "Push server key available nahi hai.");
  const applicationServerKey = urlBase64ToUint8Array(vapidConfig.publicKey);
  let subscription = await registration.pushManager.getSubscription();
  const existingKey = subscription?.options?.applicationServerKey;
  if (subscription && existingKey) {
    const oldBytes = Array.from(new Uint8Array(existingKey));
    const newBytes = Array.from(applicationServerKey);
    if (oldBytes.length !== newBytes.length || oldBytes.some((byte,index) => byte !== newBytes[index])) {
      await subscription.unsubscribe();
      subscription = null;
    }
  }
  if (!subscription) subscription = await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey });
  const { data: sessionData, error: sessionError } = await sb.auth.getSession();
  if (sessionError) throw sessionError;
  const userId = sessionData?.session?.user?.id;
  if (!userId) throw new Error("Parent login session नहीं मिला।");
  const payload = subscription.toJSON();
  const { error } = await sb.from("push_subscriptions").upsert({ user_id: userId, endpoint: payload.endpoint, subscription: payload }, { onConflict: "endpoint" });
  if (error) throw error;
  return subscription;
}
async function sendNoticeBackgroundPush(noticeId) {
  const { data, error } = await sb.functions.invoke("send-notice-push", { body: { notice_id: noticeId } });
  if (error) throw error;
  if (!data?.success) throw new Error(data?.error || "Push notification send नहीं हुआ।");
  return data;
}

async function subscribeToParentNoticeUpdates() {
  if (currentProfile?.role !== "parent" || noticeRealtimeChannel) return;
  noticeRealtimeChannel = sb.channel("parent-school-notices-" + currentProfile.user_id)
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "notices" }, async payload => {
      const notice = payload.new || {};
      const title = notice.title || "School Notice";
      const body = String(notice.message || "A new notice has been published.").slice(0, 220);
      try {
        const registration = portalServiceWorkerRegistration || await navigator.serviceWorker.ready;
        await registration.showNotification("J L PUBLIC SCHOOL: " + title, {
          body,
          icon: "./icon.svg",
          badge: "./icon.svg",
          tag: "school-notice-" + (notice.id || Date.now()),
          data: { url: "./", noticeId: notice.id }
        });
      } catch (error) {
        console.warn("Notice notification:", error);
      }
    })
    .subscribe(status => console.log("Parent notice alerts:", status));
}



const modules = [
  { name: "Students", icon: "🎓", roles: ["principal", "teacher"] },
  { name: "Teachers", icon: "👩‍🏫", roles: ["principal"] },
  { name: "Classes", icon: "🏫", roles: ["principal"] },
  { name: "Attendance", icon: "📋", roles: ["principal", "teacher", "parent"] },
  { name: "Homework", icon: "📚", roles: ["principal", "teacher", "parent"] },
  { name: "Homework Cleanup", icon: "🧹", roles: ["principal", "teacher"] },
  { name: "Results", icon: "📊", roles: ["principal", "teacher", "parent"] },
  { name: "Timetable", icon: "🕒", roles: ["principal", "teacher", "parent"] },
  { name: "Fees", icon: "💳", roles: ["principal", "teacher"] },
  { name: "Notices", icon: "📢", roles: ["principal", "teacher", "parent"] },
  { name: "Academic Years", icon: "📅", roles: ["principal"] },
  { name: "Student Promotion", icon: "🎓", roles: ["principal"] },
  { name: "Parent Mobile Logins", icon: "📱", roles: ["principal"] },
  { name: "Year-end Cleanup", icon: "🗂️", roles: ["principal"] }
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

  const normalized = digits.length === 11 && digits.startsWith("0") ? digits.slice(1) : digits;
  if (normalized.length === 10) return "91" + normalized;
  if (normalized.length === 12 && normalized.startsWith("91")) return normalized;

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

  if (role === "parent" || role === "teacher") {
    label.textContent = role === "parent" ? "Parent Mobile Number" : "Teacher Mobile Number";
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
  try {
    const { data, error } = await sb.from("profiles").select("*").eq("user_id", userId).single();
    if (error) throw error;
    await window.JLPSOffline?.snapshot("profile", data);
    return data;
  } catch (error) {
    if (!window.JLPSOffline?.isNetworkError(error)) throw error;
    const cached = await window.JLPSOffline?.snapshot("profile");
    if (cached) return cached;
    throw new Error("Is device par pehle online login nahi hua. Pehli baar login ke liye internet zaroori hai.");
  }
}

async function getActiveAcademicYear() {
  try {
    const { data, error } = await sb.from("academic_years").select("id,name").eq("is_active", true).limit(1).maybeSingle();
    if (error) throw error;
    activeAcademicYear = data || null;
    await window.JLPSOffline?.snapshot("activeAcademicYear", activeAcademicYear);
    return activeAcademicYear;
  } catch (error) {
    if (!window.JLPSOffline?.isNetworkError(error)) throw error;
    activeAcademicYear = await window.JLPSOffline?.snapshot("activeAcademicYear");
    if (activeAcademicYear) return activeAcademicYear;
    throw new Error("Academic session offline cache mein nahi mila. Internet par ek baar portal kholkar sync karein.");
  }
}

function hasRole(...roles) {
  return !!currentProfile && roles.includes(currentProfile.role);
}

function resetProfileState() {
  selectedStudent = null;
  profileStudents = [];
  profileClasses = [];
}


// PRIVATE SUPER ADMIN ENTRY (URL-only entry; not a security boundary)
function showSuperAdminLogin() {
  const roleSelect = document.getElementById("role");
  if (!roleSelect) return;
  roleSelect.value = "super_admin";
  changeLoginType();
  const input = document.getElementById("email");
  if (input) { input.type = "email"; input.placeholder = "Super Admin email"; input.focus(); }
  showMessage("Super Admin login", false);
}

// SUPER ADMIN PASSWORD RECOVERY
function ensureSuperAdminRecoveryLink() {
  let button = document.getElementById("superAdminForgotPassword");
  if (!button) {
    button = document.createElement("button");
    button.id = "superAdminForgotPassword";
    button.type = "button";
    button.textContent = "Forgot password?";
    button.style.cssText = "display:none;position:relative;z-index:10;pointer-events:auto;background:transparent;color:#1d4ed8;border:0;text-decoration:underline;margin:12px auto 0;padding:8px 12px;cursor:pointer";
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      sendSuperAdminPasswordReset();
    });
    const loginButton = document.getElementById("loginButton");
    const message = document.getElementById("message");
    const container = loginButton?.parentNode || document.querySelector(".login-box");
    if (container) {
      if (message && message.parentNode === container) container.insertBefore(button, message);
      else container.appendChild(button);
    }
  }
  return button;
}
function showSuperAdminLogin() {
  const roleSelect = document.getElementById("role");
  if (!roleSelect) return;
  roleSelect.value = "super_admin";
  changeLoginType();
  const input = document.getElementById("email");
  if (input) { input.type = "email"; input.placeholder = "Super Admin email"; input.focus(); }
  ensureSuperAdminRecoveryLink();
  const forgot = document.getElementById("superAdminForgotPassword");
  if (forgot) forgot.style.display = "inline-block";
  showMessage("Super Admin login", false);
}
async function sendSuperAdminPasswordReset() {
  const email = document.getElementById("email")?.value.trim().toLowerCase();
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    showMessage("Pehle Super Admin ka registered email address bharo.");
    return;
  }
  const redirectTo = window.location.origin + window.location.pathname + "?portal=superadmin#login";
  showMessage("Password reset email bheja ja raha hai...", false);
  const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo });
  if (error) { showMessage("Reset email nahi bheja ja saka: " + getErrorMessage(error)); return; }
  showMessage("Agar is email par account hai, password reset link bhej diya gaya hai. Inbox aur Spam folder check karein.", false);
}
function showSuperAdminNewPasswordForm() {
  const box = document.querySelector(".login-box");
  if (!box || document.getElementById("superAdminNewPasswordForm")) return;
  const form = document.createElement("div");
  form.id = "superAdminNewPasswordForm";
  form.style.cssText = "margin-top:18px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc";
  form.innerHTML = '<h3>Set New Super Admin Password</h3><label for="newSuperAdminPassword">New password</label><input id="newSuperAdminPassword" type="password" autocomplete="new-password" placeholder="Enter new password" style="width:100%;margin:8px 0"><label for="confirmSuperAdminPassword">Confirm password</label><input id="confirmSuperAdminPassword" type="password" autocomplete="new-password" placeholder="Confirm new password" style="width:100%;margin:8px 0"><button id="saveSuperAdminPassword" type="button">Update Password</button>';
  box.appendChild(form);
  document.getElementById("saveSuperAdminPassword").onclick = updateSuperAdminPassword;
}
async function updateSuperAdminPassword() {
  const password = document.getElementById("newSuperAdminPassword")?.value || "";
  const confirm = document.getElementById("confirmSuperAdminPassword")?.value || "";
  if (password.length < 8) { showMessage("Password kam se kam 8 characters ka rakhein."); return; }
  if (password !== confirm) { showMessage("Dono passwords match nahi kar rahe."); return; }
  const button = document.getElementById("saveSuperAdminPassword");
  if (button) { button.disabled = true; button.textContent = "Updating..."; }
  const { data, error } = await sb.auth.updateUser({ password });
  if (error) {
    showMessage("Password update nahi hua: " + getErrorMessage(error));
    if (button) { button.disabled = false; button.textContent = "Update Password"; }
    return;
  }
  const { data: profileData, error: profileError } = await sb.from("profiles").select("role").eq("user_id", data.user.id).single();
  if (profileError || profileData?.role !== "super_admin") {
    await sb.auth.signOut();
    showMessage("Password update hua, lekin account Super Admin verify nahi hua. Principal se sampark karein.");
    return;
  }
  await sb.auth.signOut();
  const form = document.getElementById("superAdminNewPasswordForm");
  if (form) form.remove();
  const forgot = document.getElementById("superAdminForgotPassword");
  if (forgot) forgot.style.display = "inline-block";
  const passwordInput = document.getElementById("password");
  if (passwordInput) passwordInput.value = "";
  showMessage("Password successfully update ho gaya. Ab naye password se login karein.", false);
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

  if (selectedRole === "parent" || selectedRole === "teacher") {
    const phoneDigits = normalizePhone(loginId);

    if (!phoneDigits) {
      showMessage("Sahi 10 digit Indian mobile number bharo.");
      return;
    }

    const accountPrefix = selectedRole === "parent" ? "family-" : "teacher-";
    email = `${accountPrefix}${phoneDigits}@jlps-login.invalid`;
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
    window.JLPSOffline?.setUserId(data.user.id);

    const profile = await getProfile(data.user.id);

    if (profile.role !== selectedRole) {
      await sb.auth.signOut();
      throw new Error("Galat Login Type select kiya hai.");
    }
currentProfile = profile;
    resetProfileState();
    await showDashboard(profile);

  } catch (error) {
    if (selectedRole === "super_admin") {
      await sb.auth.signOut();
      currentProfile = null;
    }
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
  window.JLPSOffline?.setUser(profile);

  const role = profile.role;
  const isSuperAdmin = role === "super_admin";
  const name = profile.full_name || (isSuperAdmin ? "Super Admin" : role.toUpperCase());

  // Class-in-charge-only tools should not appear for other teachers.
  let teacherIsClassIncharge = false;
  if (role === "teacher") {
    try {
      const assignmentCheck = await sb.from("teacher_assignments").select("id")
        .eq("teacher_user_id", profile.user_id).eq("is_class_incharge", true).limit(1);
      if (assignmentCheck.error) throw assignmentCheck.error;
      teacherIsClassIncharge = (assignmentCheck.data || []).length > 0;
      await window.JLPSOffline?.snapshot("teacherIsClassIncharge", teacherIsClassIncharge);
    } catch (error) {
      if (!window.JLPSOffline?.isNetworkError(error)) throw error;
      teacherIsClassIncharge = !!(await window.JLPSOffline?.snapshot("teacherIsClassIncharge"));
    }
  }

  // Super Admin gets a dedicated read-only oversight dashboard.
  const allowedModules = isSuperAdmin ? [] : modules.filter(item =>
    item.roles.includes(role) &&
    (item.name !== "Homework Cleanup" || role === "principal" || teacherIsClassIncharge)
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
            <h1>Welcome, ${safe(name)}!</h1>
            <p>Welcome to the J L PUBLIC SCHOOL portal.</p>
            <span class="portal-session">
              Academic Session: ${safe(activeAcademicYear?.name || "2026-2027")}
            </span>
          </section>

          <section id="portalHome">
            ${isSuperAdmin ? `
              <div class="portal-section-heading">
                <h2>Super Admin Control Center</h2>
              </div>
              <p class="muted">School system ka read-only overview. Data dekh sakte hain; school records mein badlav Principal account se hi hoga.</p>
              <div id="superAdminOverview" class="portal-module-grid" style="margin-top:18px">
                <div class="portal-module-card"><h3>Loading overview...</h3><p>Checking school data…</p></div>
              </div>
            ` : `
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
            `}
          </section>

          <section class="portal-module-content"
            id="dashboard-content">
            <h2>Welcome to School Dashboard</h2>
            <p>Select a module from the sidebar or a dashboard card.</p>
          </section>

        </main>
      </div>
    </div>
  `;

  ensurePortalQuickActions();
  window.JLPSOffline?.setUser(profile);
  if (navigator.onLine) warmOfflineSchoolData();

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
    if ("Notification" in window && Notification.permission === "granted") await subscribeToParentNoticeUpdates();
  } else if (isSuperAdmin) {
    await loadSuperAdminOverview();
  }
}

async function openSuperAdminData(table, label) {
  if (currentProfile?.role !== "super_admin") return;
  const allowed = ["students","classes","attendance","homework","fee_records","fee_payments","profiles","parents","school_backup_logs","results","timetable","teacher_assignments"];
  if (!allowed.includes(table)) return;
  const content = document.getElementById("dashboard-content");
  if (!content) return;
  content.innerHTML = '<div class="panel"><h2>' + safe(label) + '</h2><p>Records load ho rahe hain...</p></div>';
  try {
    let query = sb.from(table).select("*").limit(50);
    if (table === "profiles") query = query.in("role", ["teacher","principal","super_admin"]);
    const { data, error } = await query;
    if (error) throw error;
    const rows = data || [];
    content.innerHTML = '<div class="panel"><button type="button" onclick="showPortalHome()">← Back to overview</button><h2>' + safe(label) + '</h2><p>Latest 50 records (read-only)</p>' +
      (rows.length ? rows.map((row, index) => '<details class="class-row"><summary>Record ' + (index+1) + '</summary>' +
        Object.entries(row).map(([key,value]) => '<p><b>' + safe(key) + ':</b> ' + displayValue(typeof value === "object" ? JSON.stringify(value) : value) + '</p>').join("") +
      '</details>').join("") : '<p>No records found.</p>') + '</div>';
    document.getElementById("portalHome")?.style.setProperty("display","none");
    document.getElementById("portalWelcome")?.style.setProperty("display","none");
  } catch (error) {
    content.innerHTML = '<div class="panel"><button type="button" onclick="showPortalHome()">← Back</button><h2>' + safe(label) + '</h2><p>' + safe(getErrorMessage(error)) + '</p></div>';
  }
}

async function loadSuperAdminOverview() {
  const target = document.getElementById("superAdminOverview");
  if (!target || currentProfile?.role !== "super_admin") return;

  const countRows = [
    ["Students", "students", null],
    ["Classes", "classes", null],
    ["Attendance Entries", "attendance", null],
    ["Homework Entries", "homework", null],
    ["Fee Records", "fee_records", null],
    ["Fee Payments", "fee_payments", null],
    ["Teachers", "profiles", "teacher"],
    ["Parent Mobile Logins", "parents", null],
    ["Backup Logs", "school_backup_logs", null]
  ];

  target.innerHTML = '<div class="portal-module-card"><h3>Loading...</h3><p>Records count ho rahe hain.</p></div>';
  const results = await Promise.all(countRows.map(async ([label, table, role]) => {
    let query = sb.from(table).select("*", { count: "exact", head: true });
    if (role) query = query.eq("role", role);
    const { count, error } = await query;
    return { label, count, error };
  }));

  target.innerHTML = results.map(item => `
    <button type="button" class="portal-module-card super-admin-data-card" onclick="openSuperAdminData('${safe(countRows[results.indexOf(item)][1])}','${safe(item.label)}')">
      <span class="portal-module-icon">📊</span>
      <h3>${safe(item.label)}</h3>
      <p style="font-size:24px;font-weight:700;color:#123b70;margin-top:10px">${item.error ? "—" : Number(item.count || 0).toLocaleString("en-IN")}</p>
      <p>${item.error ? safe(item.error.message) : "Click to view records →"}</p>
    </button>
  `).join("") + `
    <div class="portal-module-card" style="grid-column:1/-1;cursor:default">
      <h3>Access & Security</h3>
      <p>Super Admin access is read-only. Student, fee, attendance, homework, account creation, backup and cleanup changes remain restricted to the Principal and their authorized workflows.</p>
    </div>
  `;
}

// SIDEBAR

function togglePortalSidebar() {
  document.getElementById("portalShell")
    ?.classList.toggle("sidebar-open");
}

function showPortalHome(fromHistory = false) {
  if (!fromHistory && currentProfile && window.history?.pushState) {
    window.history.pushState({ jlpsPortal: true, jlpsHome: true }, "", window.location.pathname + window.location.search);
  }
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

  content.textContent = "Parent account details load ho rahi hain...";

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
          status,
          classes (class_name,section)
        )
      `)
      .eq("parent_id", parent.id);

    if (error) throw error;

    const children = (links || []).filter(x => x.students);

    content.innerHTML = `
      <h2>Parent Dashboard</h2>
      <p>Parent: ${safe(parent.full_name)}</p>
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
              ${String(s.status || "").toLowerCase() === "left" ? '<p><b>Status:</b> School Left · Purani fee/payment history yahan available rahegi.</p>' : ""}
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
    content.textContent = "Parent account error: " + getErrorMessage(error);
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

    if (table === "fee_records") {
      const { data, error } = await sb.from("fee_records")
        .select("id,fee_title,fee_type,amount,due_date,fee_month,fee_payments(amount_paid,payment_date,payment_method,receipt_number)")
        .eq("student_id", selectedStudent.id)
        .order("fee_month", { ascending: true, nullsFirst: false })
        .limit(500);
      if (error) throw error;
      const rows = data || [];
      if (!rows.length) { target.textContent = "Abhi koi fee record nahi mila."; return; }
      const total = rows.reduce((sum,row)=>sum+Number(row.amount||0),0);
      const paidTotal = rows.reduce((sum,row)=>sum+(row.fee_payments||[]).reduce((v,p)=>v+Number(p.amount_paid||0),0),0);
      const balance = Math.max(0,total-paidTotal);
      target.innerHTML = '<div class="panel"><h3>Fees & Payment Summary</h3><div class="profile-grid"><div><b>Total Fee</b><p>'+formatAmount(total)+'</p></div><div><b>Total Paid</b><p>'+formatAmount(paidTotal)+'</p></div><div><b>Total Outstanding</b><p><strong>'+formatAmount(balance)+'</strong></p></div></div>'+
        rows.map(row=>{
          const payments=row.fee_payments||[],paid=payments.reduce((v,p)=>v+Number(p.amount_paid||0),0),remaining=Math.max(0,Number(row.amount)-paid);
          const month=row.fee_month?new Date(row.fee_month+"T00:00:00").toLocaleDateString("en-IN",{month:"long",year:"numeric"}):row.fee_title;
          const status=remaining<=0?"Paid":paid>0?"Part Paid":"Unpaid";
          return '<div class="class-row"><b>'+safe(month)+'</b><p>Fee: '+formatAmount(row.amount)+' · Paid: '+formatAmount(paid)+' · <strong>Remaining: '+formatAmount(remaining)+'</strong></p><small>Status: '+status+' · Due date: '+safe(formatDate(row.due_date))+'</small>'+
            payments.map(p=>'<p><small>Payment: '+safe(formatDate(p.payment_date))+' · '+formatAmount(p.amount_paid)+' · '+safe(p.payment_method||"")+'</small></p>').join("")+'</div>';
        }).join("")+'</div>';
      return;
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

async function openModule(moduleName, fromHistory = false) {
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

  // Keep browser Back navigation inside the portal.
  if (!fromHistory && window.history?.pushState) {
    if (!window.history.state?.jlpsPortal) window.history.replaceState({ jlpsPortal: true, jlpsHome: true }, "", window.location.pathname + window.location.search);
    if (window.history.state?.jlpsModule !== moduleName) window.history.pushState({ jlpsPortal: true, jlpsModule: moduleName }, "", "#module=" + encodeURIComponent(moduleName));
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

  try {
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
  } catch (error) {
    console.error("Module load error:", error);
    content.innerHTML = '<div class="panel"><h2>Module load nahi ho paya</h2><p>' + safe(getErrorMessage(error)) + '</p><button onclick="openModule(\'' + safe(moduleName) + '\')">Retry</button></div>';
  }
}

// STUDENT MANAGEMENT

async function openStudents(content) {
  const isPrincipal = hasRole("principal");
  let teacherInchargeClasses = [];

  if (hasRole("teacher")) {
    const year = await getActiveAcademicYear();
    if (year) {
      const { data, error } = await sb.from("teacher_assignments")
        .select("class_id,classes(id,class_name,section,is_active,academic_year_id)")
        .eq("teacher_user_id", currentProfile.user_id)
        .eq("is_class_incharge", true);
      if (error) throw error;
      teacherInchargeClasses = (data || [])
        .map(x => x.classes)
        .filter(c => c && c.is_active && c.academic_year_id === year.id);
    }
  }
  const canTeacherAdd = hasRole("teacher") && teacherInchargeClasses.length > 0;
  const canAddStudent = isPrincipal || canTeacherAdd;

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

    ${canAddStudent ? `
      <div class="panel">
        <h3>New Student Admission</h3>

        <form id="studentForm">

          <label>Admission Number *</label>
          <input id="admissionNumber" required>

          <label>Student Full Name *</label>
          <input id="studentName" required>

          <label>Class Roll Number *</label>
          <input id="studentRollNumber" type="number" min="1" step="1" required placeholder="1, 2, 3...">
          <small class="muted">Is class mein har student ka roll number alag hona chahiye.</small>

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
          <select id="studentClass" ${canTeacherAdd ? "required" : ""}>
            <option value="">Select Class</option>
          </select>
          ${isPrincipal ? `
            <label>Admission Fee Override (₹) — optional</label>
            <input id="studentAdmissionFeeOverride" type="number" min="0" step="0.01" placeholder="Blank chhodein to class-wise annual fee lagegi">
            <small class="muted">Agar is student ki admission fee class rate se alag hai, yahan amount dein. Warna class-wise rate automatically lagegi.</small>
          ` : '<small class="muted">Aap sirf apni Class In-charge wali class mein student add kar sakte hain. Parent login Principal baad mein link karenge.</small>'}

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

          <div class="panel">
            <label><input id="useGuardianDetails" type="checkbox" style="width:auto"> Father aur Mother ki details available nahi hain — Guardian details add karein</label>
            <div id="guardianFields" style="display:none">
              <h3>Guardian Details</h3>
              <label>Guardian Name</label><input id="guardianName">
              <label>Guardian Relation</label><input id="guardianRelation" placeholder="Uncle / Aunt / Other">
              <label>Guardian Mobile</label><input id="guardianPhone" type="tel">
            </div>
          </div>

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

    ` : ""}

    <div class="panel">
      <h3>Student Records</h3>
      <div id="studentList">Loading students...</div>
    </div>
  `;

  if (canAddStudent) {
    if (isPrincipal) {
      await loadAdmissionClasses();
      document.getElementById("studentForm")?.addEventListener("submit", saveStudent);
    } else {
      const classSelect = document.getElementById("studentClass");
      classSelect.innerHTML = '<option value="">Select Your In-charge Class</option>' +
        teacherInchargeClasses.map(c => '<option value="' + safe(c.id) + '">' +
          safe(c.class_name) + ' - ' + safe(c.section) + '</option>').join("");
      document.getElementById("studentForm")?.addEventListener("submit", saveTeacherStudent);
    }
    document.getElementById("useGuardianDetails")?.addEventListener("change", event => {
      const fields = document.getElementById("guardianFields");
      if (fields) fields.style.display = event.target.checked ? "block" : "none";
    });
  }

  await loadProfileClasses();
  await loadStudents();

  document.getElementById("familyPhone")?.addEventListener("blur", lookupFamilyByPhone);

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

// CLASS-IN-CHARGE TEACHER STUDENT ADMISSION

async function saveTeacherStudent(event) {
  event.preventDefault();
  if (!hasRole("teacher")) return;

  const message = document.getElementById("studentMessage");
  const payload = {
    admission_number: document.getElementById("admissionNumber").value.trim(),
    full_name: document.getElementById("studentName").value.trim(),
    roll_number: Number(document.getElementById("studentRollNumber").value),
    date_of_birth: document.getElementById("studentDob").value || null,
    gender: document.getElementById("studentGender").value || null,
    admission_date: document.getElementById("studentAdmissionDate").value || null,
    class_id: document.getElementById("studentClass").value || null,
    father_name: document.getElementById("fatherName").value.trim() || null,
    father_phone: document.getElementById("fatherPhone").value.trim() || null,
    mother_name: document.getElementById("motherName").value.trim() || null,
    mother_phone: document.getElementById("motherPhone").value.trim() || null,
    guardian_name: document.getElementById("useGuardianDetails")?.checked ? (document.getElementById("guardianName").value.trim() || null) : null,
    guardian_relation: document.getElementById("useGuardianDetails")?.checked ? (document.getElementById("guardianRelation").value.trim() || null) : null,
    guardian_phone: document.getElementById("useGuardianDetails")?.checked ? (document.getElementById("guardianPhone").value.trim() || null) : null,
    address: document.getElementById("studentAddress").value.trim() || null,
    emergency_contact_name: document.getElementById("emergencyName").value.trim() || null,
    emergency_contact_phone: document.getElementById("emergencyPhone").value.trim() || null
  };

  if (!payload.admission_number || !payload.full_name || !payload.class_id || !/^\d+$/.test(payload.roll_number) || Number(payload.roll_number) < 1) {
    message.textContent = "Admission number, student name, In-charge class aur valid roll number zaroori hain.";
    return;
  }

  message.textContent = "Student save ho raha hai...";
  try {
    const { data, error } = await sb.rpc("teacher_create_student_for_incharge", { p_student: payload });
    if (error) throw error;
    if (!data?.success) throw new Error("Student admission save nahi hua.");
    message.textContent = "Student successfully add ho gaya. Parent login aur fee setup Principal link/configure karenge.";
    document.getElementById("studentForm").reset();
    const guardianFields = document.getElementById("guardianFields");
    if (guardianFields) guardianFields.style.display = "none";
    await loadStudents();
    await loadProfileStudents();
  } catch (error) {
    message.textContent = "Student save error: " + getErrorMessage(error);
  }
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
          !!year && item.academic_year_id === year.id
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
      .select("id,full_name,admission_number,roll_number")
      .eq("class_id", classId)
      .eq("status", "active")
      .order("roll_number",{ascending:true,nullsFirst:false})
      .order("full_name",{ascending:true});

    if (error) throw error;

    profileStudents = data || [];

    studentSelect.innerHTML = `
      <option value="">Select Student</option>
      ${profileStudents.map(student => `
        <option value="${safe(student.id)}">
          ${student.roll_number ? "#" + safe(student.roll_number) + " - " : ""}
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
    roll_number: document.getElementById("studentRollNumber").value.trim(),
    date_of_birth: document.getElementById("studentDob").value || null,
    gender: document.getElementById("studentGender").value || null,
    admission_date: document.getElementById("studentAdmissionDate").value || null,
    class_id: document.getElementById("studentClass").value || null,

    father_name: document.getElementById("fatherName").value.trim() || null,
    father_phone: document.getElementById("fatherPhone").value.trim() || null,
    mother_name: document.getElementById("motherName").value.trim() || null,
    mother_phone: document.getElementById("motherPhone").value.trim() || null,

    guardian_name: document.getElementById("useGuardianDetails")?.checked ? (document.getElementById("guardianName").value.trim() || null) : null,
    guardian_relation: document.getElementById("useGuardianDetails")?.checked ? (document.getElementById("guardianRelation").value.trim() || null) : null,
    guardian_phone: document.getElementById("useGuardianDetails")?.checked ? (document.getElementById("guardianPhone").value.trim() || null) : null,

    address: document.getElementById("studentAddress").value.trim() || null,
    emergency_contact_name: document.getElementById("emergencyName").value.trim() || null,
    emergency_contact_phone: document.getElementById("emergencyPhone").value.trim() || null,

    status: "active"
  };

  if (!payload.admission_number || !payload.full_name || !Number.isInteger(payload.roll_number) || payload.roll_number < 1) {
    message.textContent = "Admission number, student name aur valid positive class roll number zaroori hain.";
    return;
  }

  const admissionOverrideInput = document.getElementById("studentAdmissionFeeOverride")?.value || "";
  if (admissionOverrideInput.trim() !== "") {
    const overrideAmount = Number(admissionOverrideInput);
    if (!payload.class_id) { message.textContent = "Admission fee override ke liye pehle class select karein."; return; }
    if (!Number.isFinite(overrideAmount) || overrideAmount < 0) { message.textContent = "Admission fee override valid amount hona chahiye."; return; }
  }

  message.textContent = "Student save ho raha hai...";

  try {
    const { data: created, error } = await sb.from("students").insert(payload).select("id").single();
    if (error) throw error;
    let admissionFeeNote = "";
    const overrideRaw = document.getElementById("studentAdmissionFeeOverride")?.value;
    try {
      if (overrideRaw !== undefined && overrideRaw.trim() !== "") {
        const overrideAmount = Number(overrideRaw);
        if (!Number.isFinite(overrideAmount) || overrideAmount < 0) throw new Error("Admission fee override valid amount hona chahiye.");
        const { data: admissionClass, error: classYearError } = await sb.from("classes").select("academic_year_id").eq("id", payload.class_id).single();
        if (classYearError) throw classYearError;
        if (!admissionClass?.academic_year_id) throw new Error("Selected class ka academic session nahi mila.");
        const { error: overrideError } = await sb.from("student_admission_fee_overrides").upsert({
          student_id: created.id, academic_year_id: admissionClass.academic_year_id, amount: overrideAmount,
          reason: "Principal admission-time override", created_by: (await sb.auth.getUser()).data.user?.id
        }, { onConflict: "student_id,academic_year_id" });
        if (overrideError) throw overrideError;
      }
      const { data: admissionFeeResult, error: admissionFeeError } = await sb.rpc("principal_create_admission_fee", { p_student_id: created.id });
      if (admissionFeeError) throw admissionFeeError;
      admissionFeeNote = admissionFeeResult?.created
        ? " Annual Admission Fee: " + formatAmount(admissionFeeResult.amount) + " ka record ban gaya."
        : " Admission fee record nahi bana: " + (admissionFeeResult?.reason || "Class-wise annual fee abhi set nahi hai.") + " Principal Fees module mein rate set kar sakte hain.";
    } catch (feeSetupError) {
      admissionFeeNote = " Student save ho gaya, lekin admission fee setup mein dikkat aayi: " + getErrorMessage(feeSetupError);
    }
    message.textContent = "Student admission successfully save ho gaya!" + admissionFeeNote;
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
    let studentsQuery = sb
      .from("students")
      .select(`
        id,
        admission_number,
        full_name,
        roll_number,
        status,
        class_id,
        classes(class_name,section)
      `)
      .order("roll_number", { ascending: true, nullsFirst: false })
      .order("full_name", { ascending: true });

    if (hasRole("teacher")) {
      const assignedClassIds = profileClasses.map(item => item.id);
      if (!assignedClassIds.length) {
        list.innerHTML = "<p>Aapki active academic session mein koi class assigned nahi hai.</p>";
        return;
      }
      studentsQuery = studentsQuery.in("class_id", assignedClassIds).eq("status", "active");
    }
    const { data, error } = await studentsQuery;
    if (error) throw error;

    list.innerHTML = `
      <table>
        <thead>
          <tr>
            <th>Roll No.</th>
            <th>Admission No.</th>
            <th>Name</th>
            <th>Class</th>
            <th>Status</th>
            <th>Profile</th>
            ${hasRole("principal") ? "<th>School Status</th><th>Select Family</th>" : ""}
          </tr>
        </thead>
        <tbody>
          ${(data || []).map(s => `
            <tr>
              <td>${displayValue(s.roll_number)}</td>
              <td>${displayValue(s.admission_number)}</td>
              <td>${safe(s.full_name)}</td>
              <td>${safe(s.classes?.class_name || "Not assigned")}
                ${safe(s.classes?.section || "")}</td>
              <td>${String(s.status).toLowerCase() === "left" ? "School Left" : displayValue(s.status)}</td>
              <td>
                <button onclick="showCompleteStudentProfile('${safe(s.id)}','studentCompleteProfile')">
                  View
                </button>
              </td>
              ${hasRole("principal") ? `
                <td>
                  ${String(s.status).toLowerCase() === "active"
                    ? '<button type="button" class="secondary" data-mark-student-left="' + safe(s.id) + '">Mark as Left</button>'
                    : '<span class="muted">No action</span>'}
                </td>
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

    if (hasRole("principal")) {
      list.querySelectorAll("[data-mark-student-left]").forEach(button => {
        button.addEventListener("click", () => markStudentLeft(button.dataset.markStudentLeft));
      });
    }

  } catch (error) {
    list.textContent = "Student loading error: " + getErrorMessage(error);
  }
}

async function markStudentLeft(studentId) {
  if (!hasRole("principal") || !studentId) return;
  const student = (await sb.from("students").select("full_name,status").eq("id", studentId).maybeSingle()).data;
  if (!student) { alert("Student record nahi mila."); return; }
  if (String(student.status).toLowerCase() === "left") {
    alert("Yeh student pehle hi School Left mark hai.");
    return;
  }
  if (!confirm(
    student.full_name + " ko School Left mark karna hai?\\n\\n" +
    "• Parent login band nahi hoga.\\n" +
    "• Parent-student link bana rahega; Parent purani fees aur payments dekh sakega.\\n" +
    "• Purane fee records, receipts aur advance history safe rahegi.\\n" +
    "• Is student ki future monthly/admission fee generation ruk jayegi.\\n" +
    "• Attendance, Results, Fees aur Parent login/link history delete nahi hogi."
  )) return;

  try {
    const { data, error } = await sb.rpc("principal_mark_student_left", { p_student_id: studentId });
    if (error) throw error;
    if (!data?.success) throw new Error("Student status update nahi hua.");
    alert("Student ko School Left mark kar diya. Attendance, Results, Fees aur Parent login/link history safe hai.");
    await loadStudents();
    await loadProfileStudents();
  } catch (error) {
    alert("Student status update failed: " + getErrorMessage(error));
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
      resultResult,
      receiptResult,
      enrollmentResult
    ] = await Promise.all([
      sb.from("attendance")
        .select("attendance_date,status")
        .eq("student_id", studentId)
        .order("attendance_date", { ascending: false })
        .limit(500),

      sb.from("fee_records")
        .select("id,fee_title,fee_type,amount,gross_amount,discount_amount,due_date,fee_month,academic_year_id,created_at")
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
        .limit(500),

      sb.from("fee_receipts")
        .select("id,amount_received,payment_date,payment_method,receipt_number,amount_applied,amount_credited")
        .eq("student_id", studentId)
        .order("payment_date", { ascending: false }),

      hasRole("principal")
        ? sb.from("student_enrollments")
            .select("academic_year_id,enrollment_status,created_at,academic_years(name),classes(class_name,section)")
            .eq("student_id", studentId)
            .order("created_at", { ascending: false })
        : Promise.resolve({ data: [], error: null })
    ]);

    if (attendanceResult.error) throw attendanceResult.error;
    if (feeResult.error) throw feeResult.error;
    if (homeworkResult.error) throw homeworkResult.error;
    if (resultResult.error) throw resultResult.error;
    if (receiptResult.error) throw receiptResult.error;
    if (enrollmentResult.error) throw enrollmentResult.error;

    const attendance = attendanceResult.data || [];
    const enrollments = enrollmentResult.data || [];
    const fees = feeResult.data || [];
    const homework = homeworkResult.data || [];
    const results = resultResult.data || [];
    const receipts = receiptResult.data || [];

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
    const { data: creditData, error: creditError } = await sb.from("student_fee_credits")
      .select("remaining_amount").eq("student_id", studentId).gt("remaining_amount", 0);
    if (creditError) throw creditError;
    const advanceBalance = (creditData || []).reduce((sum, item) => sum + Number(item.remaining_amount || 0), 0);
    const totalDiscount = fees.reduce((sum, fee) => sum + Number(fee.discount_amount || 0), 0);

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

        ${hasRole("principal") ? '<button type="button" data-edit-student>Edit Student Details</button>' : ''}
        <div class="row between">
          <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap">
<div style="width:104px;height:104px;display:grid;place-items:center;border-radius:14px;background:#eaf1fa;color:#123b70;font-size:36px">🎓</div>
            <div><h2>${safe(student.full_name)}</h2>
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

        \${hasRole("principal") ? \`
          <div class="profile-section">
            <h3>🎓 Academic Session History</h3>
            \${enrollments.length ? \`
              <div class="profile-table-wrap">
                <table>
                  <thead><tr><th>Session</th><th>Class / Section</th><th>Enrollment Status</th></tr></thead>
                  <tbody>
                    \${enrollments.map(item => \`
                      <tr>
                        <td>\${displayValue(item.academic_years?.name)}</td>
                        <td>\${displayValue(item.classes?.class_name)} \${safe(item.classes?.section || "")}</td>
                        <td>\${displayValue(item.enrollment_status)}</td>
                      </tr>
                    \`).join("")}
                  </tbody>
                </table>
              </div>
            \` : "<p class='muted'>Academic session history abhi available nahi hai.</p>"}
          </div>
        \` : ""}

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

        ${!student.father_name && !student.mother_name && (student.guardian_name || student.guardian_phone) ? `
          <div class="profile-section">
            <h3>👪 Guardian Details</h3>
            <div class="profile-grid">
              <div><b>Guardian Name</b><p>${displayValue(student.guardian_name)}</p></div>
              <div><b>Relation</b><p>${displayValue(student.guardian_relation)}</p></div>
              <div><b>Guardian Mobile</b><p>${displayValue(student.guardian_phone)}</p></div>
            </div>
          </div>
        ` : ""}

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
            <div><b>${formatAmount(totalFees)}</b><span>Net Fee</span></div>
            <div><b>${formatAmount(totalDiscount)}</b><span>Discount</span></div>
            <div><b>${formatAmount(totalPaid)}</b><span>Paid / Adjusted</span></div>
            <div><b>${formatAmount(Math.max(0, totalFees - totalPaid))}</b><span>Remaining</span></div>
            <div><b>${formatAmount(advanceBalance)}</b><span>Advance Balance</span></div>
          </div>

          <p class="muted">
            Net Fee = Original Fee − Discount. Extra payment remains in Advance Balance and is adjusted against future monthly fees.
          </p>

          ${hasRole("principal") ? `
            <div class="panel" data-student-fee-editor>
              <h4>Record Fee Payment</h4>
              <p class="muted">Pehle purane dues adjust honge. Extra amount Advance Balance mein save hoga aur agle mahine ki fee mein automatic use hoga.</p>
              <label>Amount Received (₹)</label>
              <input data-payment-amount type="number" min="0.01" step="0.01">
              <label>Payment Date</label>
              <input data-payment-date type="date" value="${new Date().toISOString().slice(0,10)}">
              <label>Payment Method</label>
              <select data-payment-method><option>Cash</option><option>UPI</option><option>Bank Transfer</option><option>Cheque</option><option>Other</option></select>
              <label>Receipt Number (optional)</label>
              <input data-payment-receipt>
              <button type="button" data-add-student-payment>Save Payment</button>
              <p data-payment-message></p>
            </div>
          ` : ""}
          
          ${fees.length ? `
            <div class="profile-table-wrap">
              <table>
                <thead>
                  <tr><th>Fee Type / Description</th><th>Original Fee</th><th>Discount</th><th>Net Payable</th><th>Due Date</th></tr>
                </thead>
                <tbody>
                  ${fees.map(fee => `
                    <tr>
                      <td>${displayValue(fee.fee_title)}</td>
                      <td>${formatAmount(fee.gross_amount ?? fee.amount)}</td>
                      <td>${formatAmount(fee.discount_amount || 0)}</td>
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
                  <tr><th>Fee / Month</th><th>Payment Date</th><th>Amount</th><th>Method</th><th>Receipt</th></tr>
                </thead>
                <tbody>
                  ${payments.map(payment => `
                    <tr>
                      <td>${displayValue(fees.find(fee => fee.id === payment.fee_record_id)?.fee_title || "Fee")}</td>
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
          <h4>Receipt History (Full Amount Received)</h4>
          ${receipts.length ? `
            <div class="profile-table-wrap">
              <table>
                <thead><tr><th>Date</th><th>Received</th><th>Applied</th><th>Advance Added</th><th>Method</th><th>Receipt</th></tr></thead>
                <tbody>
                  ${receipts.map(receipt => `
                    <tr>
                      <td>${formatDate(receipt.payment_date)}</td>
                      <td>${formatAmount(receipt.amount_received)}</td>
                      <td>${formatAmount(receipt.amount_applied)}</td>
                      <td>${formatAmount(receipt.amount_credited)}</td>
                      <td>${displayValue(receipt.payment_method)}</td>
                      <td>${displayValue(receipt.receipt_number)}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          ` : "<p class='muted'>Receipt history abhi available nahi hai.</p>"}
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
    const feeEditor = target.querySelector("[data-student-fee-editor]");
    feeEditor?.querySelector("[data-add-student-payment]")?.addEventListener("click", async () => {
      const amount_paid = Number(feeEditor.querySelector("[data-payment-amount]").value);
      const payment_date = feeEditor.querySelector("[data-payment-date]").value;
      const payment_method = feeEditor.querySelector("[data-payment-method]").value;
      const receipt_number = feeEditor.querySelector("[data-payment-receipt]").value.trim() || null;
      const message = feeEditor.querySelector("[data-payment-message]");
      if (!Number.isFinite(amount_paid) || amount_paid <= 0 || !payment_date) { message.textContent = "Valid amount aur payment date bharein."; return; }
      try {
        const { data, error } = await sb.rpc("record_student_fee_payment", {
          p_student_id: studentId, p_amount: amount_paid, p_payment_date: payment_date,
          p_payment_method: payment_method, p_receipt_number: receipt_number
        });
        if (error) throw error;
        message.textContent = "Payment saved. Advance balance added: " + formatAmount(data?.advance_credit_added || 0);
        await showCompleteStudentProfile(studentId, targetId);
      } catch (error) { message.textContent = getErrorMessage(error); }
    });

    target.querySelector("[data-edit-student]")?.addEventListener("click", () => editStudentProfile(studentId, targetId));

  } catch (error) {
    target.innerHTML = `
      <div class="panel">
        <h3>Profile load nahi ho payi</h3>
        <p>${safe(getErrorMessage(error))}</p>
      </div>
    `;
  }
}

async function editStudentProfile(studentId, targetId = "studentCompleteProfile") {
  if (!hasRole("principal")) return;
  const target = document.getElementById(targetId);
  if (!target) return;
  let panel = document.getElementById("studentEditPanel");
  if (panel) panel.remove();
  panel = document.createElement("div");
  panel.id = "studentEditPanel";
  panel.className = "panel";
  panel.textContent = "Student edit form load ho raha hai...";
  target.appendChild(panel);
  try {
    const [studentResult, year] = await Promise.all([
      sb.from("students").select("*").eq("id", studentId).single(),
      getActiveAcademicYear()
    ]);
    if (studentResult.error) throw studentResult.error;
    const student = studentResult.data;
    const classesResult = await sb.from("classes").select("id,class_name,section,academic_year_id,is_active").order("class_name");
    if (classesResult.error) throw classesResult.error;
    let classes = (classesResult.data || []).filter(x => x.academic_year_id === year?.id && x.is_active);
    const currentClass = (classesResult.data || []).find(x => x.id === student.class_id);
    if (currentClass && !classes.some(x => x.id === currentClass.id)) classes.unshift(currentClass);
    const field = (label, id, value, type = "text") =>
      '<label for="' + id + '">' + label + '</label><input id="' + id + '" type="' + type + '" value="' + safe(value || "") + '">';
    panel.innerHTML =
      '<h3>Edit Student Details</h3><p class="muted">Student details badlenge; attendance, fees, homework aur results history safe rahegi.</p>' +
      '<form id="studentEditForm">' +
      field("Admission Number *","editAdmissionNumber",student.admission_number) +
      field("Student Full Name *","editStudentName",student.full_name) +
      field("Date of Birth","editStudentDob",student.date_of_birth,"date") +
      '<label>Gender</label><select id="editStudentGender"><option value="">Not set</option>' +
      ["Male","Female","Other"].map(x=>'<option value="'+x+'" '+(student.gender===x?"selected":"")+'>'+x+'</option>').join("") +
      '</select>' +
      field("Admission Date","editAdmissionDate",student.admission_date,"date") +
      '<label>Class / Section</label><select id="editStudentClass"><option value="">Not assigned</option>' +
      classes.map(x=>'<option value="'+safe(x.id)+'" '+(x.id===student.class_id?"selected":"")+'>'+safe(x.class_name)+' - '+safe(x.section||"")+'</option>').join("") +
      '</select><label>Status</label><select id="editStudentStatus">' +
      ["active","inactive","graduated","transferred",...(String(student.status).toLowerCase()==="left"?["left"]:[])].map(x=>'<option value="'+x+'" '+(String(student.status).toLowerCase()===x?"selected":"")+'>'+x[0].toUpperCase()+x.slice(1)+'</option>').join("") +
      '</select>' +
      field("Father Name","editFatherName",student.father_name) +
      field("Father Mobile","editFatherPhone",student.father_phone,"tel") +
      field("Mother Name","editMotherName",student.mother_name) +
      field("Mother Mobile","editMotherPhone",student.mother_phone,"tel") +
      '<label><input type="checkbox" id="editUseGuardian" style="width:auto" '+(!student.father_name && !student.mother_name ? 'checked' : '')+'> Father aur Mother details available nahi hain — Guardian details add/edit karein</label>' +
      '<div id="editGuardianFields" style="display:'+(!student.father_name && !student.mother_name ? 'block' : 'none')+'">' +
      field("Guardian Name","editGuardianName",student.guardian_name) +
      field("Guardian Relation","editGuardianRelation",student.guardian_relation) +
      field("Guardian Mobile","editGuardianPhone",student.guardian_phone,"tel") + '</div>' +
      field("Emergency Contact Name","editEmergencyName",student.emergency_contact_name) +
      field("Emergency Contact Mobile","editEmergencyPhone",student.emergency_contact_phone,"tel") +
      '<label for="editStudentAddress">Full Address</label><textarea id="editStudentAddress" rows="3">'+safe(student.address||"")+'</textarea>' +
      '<button type="submit">Save Student Changes</button> <button type="button" id="cancelStudentEdit">Cancel</button><p id="studentEditMessage"></p></form>';
    document.getElementById("cancelStudentEdit").addEventListener("click",()=>panel.remove());
    const guardianToggle = document.getElementById("editUseGuardian");
    guardianToggle?.addEventListener("change", () => {
      document.getElementById("editGuardianFields").style.display = guardianToggle.checked ? "block" : "none";
    });
    document.getElementById("studentEditForm").addEventListener("submit",async event=>{
      event.preventDefault();
      const button=event.submitter;
      if(button)button.disabled=true;
      const value=id=>document.getElementById(id).value.trim();
      const status=document.getElementById("studentEditMessage");
      const payload={
        admission_number:value("editAdmissionNumber"),full_name:value("editStudentName"),
        date_of_birth:value("editStudentDob")||null,gender:value("editStudentGender")||null,
        admission_date:value("editAdmissionDate")||null,class_id:value("editStudentClass")||null,
        status:value("editStudentStatus"),father_name:value("editFatherName")||null,
        father_phone:value("editFatherPhone")||null,mother_name:value("editMotherName")||null,
        mother_phone:value("editMotherPhone")||null,
        guardian_name:guardianToggle?.checked ? (value("editGuardianName")||null) : null,
        guardian_relation:guardianToggle?.checked ? (value("editGuardianRelation")||null) : null,
        guardian_phone:guardianToggle?.checked ? (value("editGuardianPhone")||null) : null,
        emergency_contact_name:value("editEmergencyName")||null,
        emergency_contact_phone:value("editEmergencyPhone")||null,address:value("editStudentAddress")||null
      };
      if(!payload.admission_number||!payload.full_name){status.textContent="Admission number aur student name zaroori hain.";if(button)button.disabled=false;return;}
      if(String(student.status).toLowerCase()==="left" && payload.status!=="left" && !confirm("Yeh student School Left mark hai. Status badalne se student record dobara active/inactive ho sakta hai. Kya aap waqai status badalna chahte hain?")){if(button)button.disabled=false;return;}
      status.textContent="Saving...";
      try{
        const {error}=await sb.from("students").update(payload).eq("id",studentId);
        if(error)throw error;
        await loadStudents();
        await showCompleteStudentProfile(studentId,targetId);
      }catch(error){status.textContent="Update failed: "+getErrorMessage(error);if(button)button.disabled=false;}
    });
  }catch(error){panel.textContent="Edit form load nahi hui: "+getErrorMessage(error);}
}

// FIND AN EXISTING FAMILY BY NORMALIZED MOBILE NUMBER
let familyLookup = null;
let familyLockedStudentIds = new Set();

async function lookupFamilyByPhone() {
  if (!hasRole("principal")) return;
  const phoneInput = document.getElementById("familyPhone");
  const nameInput = document.getElementById("familyName");
  const info = document.getElementById("familyLookupInfo");
  if (!phoneInput || !nameInput || !info) return;

  const phone = phoneInput.value.trim();
  const normalized = normalizePhone(phone);
  familyLookup = null;
  nameInput.readOnly = false;
  document.querySelectorAll(".family-student").forEach(input => {
    if (familyLockedStudentIds.has(input.value)) {
      input.disabled = false;
      input.checked = false;
    }
  });
  familyLockedStudentIds = new Set();

  if (!normalized) {
    info.textContent = "Mobile number daalne par existing family automatically check hogi.";
    return;
  }

  info.textContent = "Is mobile number se family search ho rahi hai...";
  try {
    const { data, error } = await sb.from("parents")
      .select("id,user_id,full_name,phone,parent_students(student_id,relation,students(full_name,admission_number,classes(class_name,section)))");
    if (error) throw error;

    const key = value => {
      const digits = String(value || "").replace(/\D/g, "");
      return digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
    };
    const matches = (data || []).filter(parent => key(parent.phone) === key(normalized));

    if (matches.length > 1) {
      info.innerHTML = '<p class="error">Is number par ek se zyada family records mile. Naya account banane se pehle duplicate records verify karne honge.</p>';
      return;
    }
    if (!matches.length) {
      info.innerHTML = '<p class="muted">Is number par abhi Parent login nahi mila. Naya mobile login create hoga.</p>';
      return;
    }

    const parent = matches[0];
    familyLookup = { parentId: parent.id, phoneKey: key(parent.phone) };
    nameInput.value = parent.full_name || "";
    nameInput.readOnly = true;
    const links = parent.parent_students || [];
    links.forEach(link => {
      const checkbox = document.querySelector('.family-student[value="' + link.student_id + '"]');
      if (checkbox) {
        checkbox.checked = true;
        checkbox.disabled = true;
        familyLockedStudentIds.add(link.student_id);
      }
    });

    const childList = links.map(link => {
      const student = link.students;
      if (!student) return "";
      return '<li>' + safe(student.full_name) + ' · Admission: ' + safe(student.admission_number || "—") +
        ' · Class: ' + safe(student.classes?.class_name || "Not assigned") + ' ' +
        safe(student.classes?.section || "") + '</li>';
    }).join("");
    info.innerHTML = '<div class="panel"><h4>Existing Family Found — Same Mobile Number</h4>' +
      '<p><b>Family:</b> ' + safe(parent.full_name) + '</p><p><b>Login Mobile:</b> ' +
      safe(parent.phone) + '</p><p><b>Already linked children:</b> ' + links.length + '</p>' +
      (childList ? '<ul>' + childList + '</ul>' : '<p>No child linked yet.</p>') +
      '<p class="success">Isi mobile login mein naye selected students add honge. Naya password nahi banega.</p></div>';
  } catch (error) {
    familyLookup = null;
    info.textContent = "Family search failed: " + getErrorMessage(error);
  }
}

// CREATE FAMILY ACCOUNT

async function createFamilyAccount() {
  if (!hasRole("principal")) {
    alert("Only Principal can create Parent mobile logins.");
    return;
  }
  await lookupFamilyByPhone();
  const full_name = document.getElementById("familyName")?.value.trim();
  const phone = document.getElementById("familyPhone")?.value.trim();
  const relation = document.getElementById("familyRelation")?.value;
  const student_ids = Array.from(document.querySelectorAll(".family-student:checked")).map(input => input.value);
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

  const existing = !!familyLookup && familyLookup.phoneKey === normalizePhone(phone).slice(-10);
  const prompt = existing
    ? "Is mobile login mein selected naye bachche jodne hain? Purana login aur password wahi rahega."
    : "Is mobile number ke liye naya Parent Login create karna hai?";
  if (!confirm(prompt)) return;

  result.textContent = existing ? "Existing mobile login mein bachche add ho rahe hain..." : "Parent mobile login create ho raha hai...";
  try {
    const { data, error } = await sb.functions.invoke("create-user-account", {
      body: { full_name, phone, student_ids, relation }
    });
    if (error) throw error;
    if (!data?.success) throw new Error(data?.error || data?.message || "Parent login process nahi hua.");

    if (data.existing_account) {
      result.innerHTML = '<div class="panel"><h3 class="success">Existing Family Updated</h3>' +
        '<p><b>Family:</b> ' + safe(data.full_name) + '</p>' +
        '<p><b>Mobile Login:</b> ' + safe(data.login_mobile) + '</p>' +
        '<p><b>Total linked children:</b> ' + safe(data.student_count) + '</p>' +
        '<p><b>Newly linked children:</b> ' + safe(data.added_count) + '</p>' +
        '<p>Existing family ka wahi login aur password use hoga. Naya password create nahi hua.</p></div>';
    } else {
      result.innerHTML = `
        <div class="panel">
          <h3 class="success">Parent Login Created</h3>
          <p><b>Family:</b> ${safe(data.full_name)}</p>
          <p><b>Mobile:</b> ${safe(data.login_mobile)}</p>
          <p><b>Children:</b> ${safe(data.student_count)}</p>
          <p><b>Initial Password:</b></p>
          <input id="newFamilyPassword" readonly value="${safe(data.password)}">
          <button onclick="copyFamilyPassword()">Copy Password</button>
          <p class="muted">Is password ko abhi securely family ko de dein. Baad mein original password retrieve nahi kiya ja sakta.</p>
        </div>
      `;
    }

    document.querySelectorAll(".family-student:checked").forEach(input => {
      input.checked = false;
      input.disabled = false;
    });
    if (!data.existing_account) {
      document.getElementById("familyName").value = "";
      document.getElementById("familyPhone").value = "";
      familyLookup = null;
      document.getElementById("familyLookupInfo").textContent = "Mobile number daalne par existing family automatically check hogi.";
    } else {
      await lookupFamilyByPhone();
    }
  } catch (error) {
    result.textContent = "Parent login error: " + getErrorMessage(error);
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

function copyResetFamilyPassword() {
  const input=document.getElementById("resetFamilyNewPassword");
  if(!input)return;
  input.select();input.setSelectionRange(0,99999);
  if(navigator.clipboard?.writeText)navigator.clipboard.writeText(input.value).then(()=>alert("Password copied.")).catch(()=>alert("Password select karke copy karein."));
  else{document.execCommand("copy");alert("Password copied.");}
}

function copyTeacherTempPassword(){const input=document.getElementById("newTeacherTempPassword");if(!input)return;input.select();input.setSelectionRange(0,99999);if(navigator.clipboard?.writeText)navigator.clipboard.writeText(input.value).then(()=>alert("Password copied.")).catch(()=>alert("Select karke copy karein."));else{document.execCommand("copy");alert("Password copied.");}}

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
          "Class 9","Class 10","Class 11","Class 12"]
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
  if (hasRole("teacher")) {
    const { data, error } = await sb.from("teacher_assignments")
      .select("id").eq("teacher_user_id", currentProfile.user_id)
      .eq("is_class_incharge", true).limit(1);
    if (error) throw error;
    if (!(data || []).length) {
      content.innerHTML = '<div class="panel"><h2>Homework Cleanup</h2><p>Yeh facility sirf Class In-charge teacher ke liye hai. Aap apni assigned class ka homework normal Homework section se dekh sakte hain.</p></div>';
      return;
    }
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
  // Keep other devices signed in; only end this device's session.
  const pending = await window.JLPSOffline?.pending().catch(()=>[]) || [];
  if (pending.length && !confirm(pending.length + " offline changes abhi Sync nahi hue. Logout par ye pending changes isi device par rahenge; isi account se dobara login karke Sync karein. Logout karein?")) return;
  const { error } = await sb.auth.signOut({ scope: "local" });

  if (error) {
    alert(error.message);
    return;
  }

  if (noticeRealtimeChannel) {
    await sb.removeChannel(noticeRealtimeChannel);
    noticeRealtimeChannel = null;
  }
  await window.JLPSOffline?.clearUserSnapshots().catch(()=>{});
  currentProfile = null;
  resetProfileState();
  window.location.reload();
}

// RESTORE SESSION

async function checkSession() {
  if (window.location.hash.includes("type=recovery")) return;
  try {
    const { data, error } = await sb.auth.getSession();
    if (error && navigator.onLine) throw error;

    if (!data.session) return;
    window.JLPSOffline?.setUserId(data.session.user.id);
    const profile = await getProfile(data.session.user.id);
    currentProfile = profile;
await showDashboard(profile);

  } catch (error) {
    if (currentProfile?.role === "super_admin") {
      await sb.auth.signOut();
      currentProfile = null;
    }
    console.error("Session error:", error.message);
  }
}


async function openDataModule(moduleName, content) {
  const role = currentProfile?.role, principal = role === "principal", teacher = role === "teacher", parent = role === "parent";
  const msg = (id, text, bad=false) => { const e=document.getElementById(id); if(e){e.textContent=text;e.style.color=bad?"#b91c1c":"#15803d";} };
  const classesForUser = async () => {
    const year = await getActiveAcademicYear();
    if (!year) return [];
    if (principal) {
      try {
        const r = await sb.from("classes").select("id,class_name,section")
          .eq("academic_year_id", year.id).eq("is_active", true).order("class_name");
        if (r.error) throw r.error;
        await window.JLPSOffline?.snapshot("classes", r.data || []);
        return r.data || [];
      } catch (error) {
        if (!window.JLPSOffline?.isNetworkError(error)) throw error;
        return (await window.JLPSOffline?.snapshot("classes")) || [];
      }
    }
    if (teacher) {
      try {
        const r = await sb.from("teacher_assignments")
          .select("class_id,classes(id,class_name,section,is_active,academic_year_id)")
          .eq("teacher_user_id", currentProfile.user_id);
        if (r.error) throw r.error;
        const rows = (r.data || []).map(x => x.classes).filter(x => x && x.is_active && x.academic_year_id === year.id);
        await window.JLPSOffline?.snapshot("classes", rows);
        return rows;
      } catch (error) {
        if (!window.JLPSOffline?.isNetworkError(error)) throw error;
        return (await window.JLPSOffline?.snapshot("classes")) || [];
      }
    }
    return [];
  };
  const optionClasses = xs => '<option value="">Select class</option>' + xs.map(x=>'<option value="'+safe(x.id)+'">'+safe(x.class_name)+' - '+safe(x.section)+'</option>').join("");
  const today = new Date().toLocaleDateString("en-CA");

  if(moduleName==="Attendance"){
    content.innerHTML='<h2>Attendance Management</h2>'+
      (!parent?'<div class="panel"><h3>Mark / Update Attendance</h3><label>Class</label><select id="attClass"></select><label>Date</label><input id="attDate" type="date" value="'+today+'"><div id="attRoster">Class select karein.</div><button id="saveAttendance" disabled>Save Attendance</button><p id="attMessage"></p></div>':'')+
      '<div class="panel"><h3>Attendance History</h3>'+
      (!parent?'<label>History Class</label><select id="attHistoryClass"></select>':'')+
      '<div id="attHistory">Loading...</div><div id="attHistoryDetails"></div></div>';
    if(!parent){
      const classes=await classesForUser(), sel=document.getElementById("attClass");sel.innerHTML=optionClasses(classes);
      const loadRoster=async()=>{
        const cid=sel.value,date=document.getElementById("attDate").value,box=document.getElementById("attRoster"),save=document.getElementById("saveAttendance");
        if(!cid||!date){box.textContent="Class aur date select karein.";save.disabled=true;return;}
        box.textContent="Loading students...";
        try{
          let sr,ar;
          try {
            [sr,ar]=await Promise.all([
              sb.from("students").select("id,full_name,admission_number,roll_number").eq("class_id",cid).eq("status","active").order("roll_number",{ascending:true,nullsFirst:false}).order("full_name",{ascending:true}),
              sb.from("attendance").select("student_id,status").eq("class_id",cid).eq("attendance_date",date)
            ]);
            if(sr.error)throw sr.error;if(ar.error)throw ar.error;
            await window.JLPSOffline?.snapshot("roster:"+cid,sr.data||[]);
            await window.JLPSOffline?.snapshot("attendance:"+cid+":"+date,ar.data||[]);
          } catch(fetchError) {
            if(!window.JLPSOffline?.isNetworkError(fetchError))throw fetchError;
            sr={data:await window.JLPSOffline?.snapshot("roster:"+cid)||[]};
            ar={data:await window.JLPSOffline?.snapshot("attendance:"+cid+":"+date)||[]};
            if(!sr.data.length)throw new Error("Is class ka student roster offline cache mein nahi hai. Internet par ek baar Attendance kholein.");
          }
          const map=new Map((ar.data||[]).map(x=>[x.student_id,x.status]));
          box.innerHTML=(sr.data||[]).map(s=>{
            const current=map.get(s.id)||"present";
            return '<div class="class-row attendance-row" data-id="'+safe(s.id)+'" style="display:flex;align-items:center;gap:8px;flex-wrap:nowrap">'+
              '<strong class="attendance-roll">#'+safe(s.roll_number??"—")+'</strong>'+
              '<b class="attendance-student-name">'+safe(s.full_name)+'</b>'+
              '<label class="attendance-choice"><input type="radio" class="att-status" name="att-'+safe(s.id)+'" value="absent" '+(current==="absent"?"checked":"")+'> Absent</label>'+
              '<label class="attendance-choice"><input type="radio" class="att-status" name="att-'+safe(s.id)+'" value="present" '+(current!=="absent"?"checked":"")+'> Present</label>'+
            '</div>';
          }).join("")||"<p>No active students.</p>";
          save.disabled=!(sr.data||[]).length;
        }catch(e){box.textContent=getErrorMessage(e);save.disabled=true;}
      };
      sel.addEventListener("change",loadRoster);document.getElementById("attDate").addEventListener("change",loadRoster);
      document.getElementById("saveAttendance").addEventListener("click",async()=>{
        const rows=[...document.querySelectorAll(".attendance-row")],button=document.getElementById("saveAttendance");
        if(!rows.length)return;button.disabled=true;msg("attMessage","Saving attendance...");
        try{
          const records=rows.map(r=>({student_id:r.dataset.id,class_id:sel.value,attendance_date:document.getElementById("attDate").value,status:r.querySelector(".att-status:checked")?.value||"present",marked_by:currentProfile.user_id}));
          const saved=await window.JLPSOffline.save("attendance",records,"student_id,attendance_date");
          msg("attMessage",records.length+" students ki attendance "+(saved.offline?"device par save hui; internet aate hi Sync hogi.":"save ho gayi."));
          await loadHistory();
        }catch(e){msg("attMessage",getErrorMessage(e),true);}finally{button.disabled=false;}
      });
    }
    async function loadHistory(){
      const box=document.getElementById("attHistory"),details=document.getElementById("attHistoryDetails");
      if(details)details.innerHTML="";
      let classId=null;
      if(!parent){
        const classes=await classesForUser(),select=document.getElementById("attHistoryClass"),previous=select.value;
        select.innerHTML=optionClasses(classes);
        if(previous&&classes.some(c=>c.id===previous))select.value=previous;
        else if(classes.length===1)select.value=classes[0].id;
        select.onchange=loadHistory;classId=select.value;
      }
      if(!parent&&!classId){box.textContent="History dekhne ke liye class select karein.";return;}
      box.textContent="Loading attendance dates...";
      let query=sb.from("attendance").select("student_id,class_id,attendance_date,status,students(full_name,roll_number),classes(class_name,section)");
      if(classId)query=query.eq("class_id",classId);
      const result=await query.order("attendance_date",{ascending:false}).limit(5000);
      if(result.error)throw result.error;
      const rows=result.data||[],grouped=new Map();
      rows.forEach(row=>{if(!grouped.has(row.attendance_date))grouped.set(row.attendance_date,[]);grouped.get(row.attendance_date).push(row);});
      const dates=[...grouped.entries()].sort((a,b)=>b[0].localeCompare(a[0]));
      box.innerHTML=dates.map(([date,items])=>{
        const present=items.filter(x=>String(x.status).toLowerCase()==="present").length,absent=items.filter(x=>String(x.status).toLowerCase()==="absent").length;
        return '<button type="button" class="class-row att-history-date" data-date="'+safe(date)+'" style="display:block;width:100%;text-align:left;margin:6px 0"><b>'+safe(formatDate(date))+'</b><p>'+present+' Present · '+absent+' Absent · '+items.length+' Total</p><small>Is date ki poori list dekhein →</small></button>';
      }).join("")||"<p>Is class ki attendance history nahi mili.</p>";
      box.querySelectorAll(".att-history-date").forEach(button=>button.addEventListener("click",()=>{
        const items=grouped.get(button.dataset.date)||[],date=button.dataset.date;
        details.innerHTML='<div class="panel"><button type="button" id="attHistoryBack">← Dates par wapas</button><h3>'+safe(formatDate(date))+' — Attendance Details</h3><p><b>Present:</b> '+items.filter(x=>String(x.status).toLowerCase()==="present").length+' · <b>Absent:</b> '+items.filter(x=>String(x.status).toLowerCase()==="absent").length+'</p>'+
          [...items].sort((a,b)=>(Number(a.students?.roll_number)||999999)-(Number(b.students?.roll_number)||999999)||String(a.students?.full_name||"").localeCompare(String(b.students?.full_name||""))).map(x=>'<div class="class-row" style="display:flex;gap:12px;align-items:center"><b style="min-width:42px">#'+safe(x.students?.roll_number??"—")+'</b><span style="flex:1">'+safe(x.students?.full_name||"Student")+'</span><strong style="color:'+(String(x.status).toLowerCase()==="present"?"#15803d":"#b91c1c")+'">'+safe(String(x.status).toUpperCase())+'</strong></div>').join("")+'</div>';
        document.getElementById("attHistoryBack").addEventListener("click",()=>{details.innerHTML="";});
      }));
    }
    await loadHistory();return;
  }

  if(moduleName==="Homework"){
    const homeworkSubjects = [
      "Hindi","English","Mathematics","Science","SST","GK","GS",
      "Computer","Sanskrit","EVS","Urdu","Drawing / Art","Art & Craft",
      "Moral Science","Value Education","Physical Education","Library","Other Subject"
    ];
    content.innerHTML='<h2>Homework & Assignments</h2>'+
      (!parent?'<div class="panel"><h3>One-time Combined Homework</h3><p class="muted">Choose a class, tick the subjects that need homework, and enter the work for each. All selected subjects will be published together.</p><label>Class</label><select id="hwClass"></select><label>Due Date (optional)</label><input id="hwDue" type="date"><div id="hwSubjectList" class="homework-subject-list"></div><button id="saveHomework" type="button">Publish All Selected Subjects Together</button><p id="hwMessage" role="status"></p></div>':'')+
      '<div class="panel"><h3>'+(parent?'Homework for Your Children':'Published Homework')+'</h3><div id="hwList">Loading...</div></div>';
    if(!parent){
      const classes=await classesForUser();
      document.getElementById("hwClass").innerHTML=optionClasses(classes);
      const subjectBox=document.getElementById("hwSubjectList");
      subjectBox.innerHTML=homeworkSubjects.map((subject,index)=>
        '<div class="homework-subject-row"><label class="homework-subject-check"><input type="checkbox" class="hwSubjectCheck" data-subject="'+safe(subject)+'"> <strong>'+safe(subject)+'</strong></label>'+(subject==="Other Subject"?'<input class="hwSubjectName" data-subject="'+safe(subject)+'" placeholder="Enter subject name" disabled>':'')+'<textarea class="hwSubjectText" data-subject="'+safe(subject)+'" rows="2" placeholder="Write homework here..." disabled></textarea></div>'
      ).join("");
      subjectBox.querySelectorAll(".hwSubjectCheck").forEach(check=>{
        check.addEventListener("change",()=>{
          const textarea=subjectBox.querySelector('.hwSubjectText[data-subject="'+CSS.escape(check.dataset.subject)+'"]');
          const nameInput=subjectBox.querySelector('.hwSubjectName[data-subject="'+CSS.escape(check.dataset.subject)+'"]');
          if(textarea){textarea.disabled=!check.checked;if(check.checked)textarea.focus();else textarea.value="";}
          if(nameInput){nameInput.disabled=!check.checked;if(!check.checked)nameInput.value="";}
        });
      });
      document.getElementById("saveHomework").addEventListener("click",async()=>{
        const class_id=document.getElementById("hwClass").value;
        const due_date=document.getElementById("hwDue").value||null;
        const selected=[...subjectBox.querySelectorAll(".hwSubjectCheck:checked")];
        const entries=selected.map(check=>{
          const subject=check.dataset.subject;
          const textarea=subjectBox.querySelector('.hwSubjectText[data-subject="'+CSS.escape(subject)+'"]');
          const nameInput=subjectBox.querySelector('.hwSubjectName[data-subject="'+CSS.escape(subject)+'"]');
          const finalSubject=subject==="Other Subject"?(nameInput?.value||"").trim():subject;
          return {subject:finalSubject,description:(textarea?.value||"").trim()};
        });
        if(!class_id){msg("hwMessage","Please select your assigned class first.",true);return;}
        if(!entries.length){msg("hwMessage","Please select at least one subject.",true);return;}
        const empty=entries.find(x=>!x.subject||!x.description);
        if(empty){msg("hwMessage","Please complete every checked subject or untick it.",true);return;}
        const button=document.getElementById("saveHomework");
        button.disabled=true;button.textContent="Publishing all selected subjects...";
        try{
          const batch_id=crypto.randomUUID();
          const rows=entries.map(item=>({
            batch_id,class_id,subject:item.subject,title:item.subject+" Homework",
            description:item.description,due_date,uploaded_by:currentProfile.user_id
          }));
          const saved=await window.JLPSOffline.save("homework",rows);
          msg("hwMessage",saved.offline?"Homework device par save hua; internet aate hi Sync hoga.":"All selected subjects have been published together.");
          subjectBox.querySelectorAll(".hwSubjectCheck").forEach(check=>{check.checked=false;});
          subjectBox.querySelectorAll(".hwSubjectText,.hwSubjectName").forEach(area=>{area.value="";area.disabled=true;});
          document.getElementById("hwDue").value="";
          await loadHomework();
        }catch(e){msg("hwMessage",getErrorMessage(e),true);}
        finally{button.disabled=false;button.textContent="Publish All Selected Subjects Together";}
      });
    }
    async function loadHomework(){
      let data;
      try {
        const result=await sb.from("homework")
          .select("id,batch_id,class_id,title,subject,description,due_date,created_at,classes(class_name,section)")
          .order("created_at",{ascending:false}).limit(1000);
        if(result.error)throw result.error;data=result.data||[];await window.JLPSOffline?.snapshot("homework",data);
      } catch(fetchError) {
        if(!window.JLPSOffline?.isNetworkError(fetchError))throw fetchError;
        data=await window.JLPSOffline?.snapshot("homework")||[];
      }
      const grouped=new Map();
      (data||[]).forEach(item=>{
        const key=item.batch_id||("legacy:"+item.class_id+":"+item.created_at);
        if(!grouped.has(key))grouped.set(key,{batch_id:item.batch_id,created_at:item.created_at,due_date:item.due_date,class_id:item.class_id,classes:item.classes,items:[]});
        grouped.get(key).items.push(item);
      });
      const batches=[...grouped.values()];
      document.getElementById("hwList").innerHTML=batches.map(batch=>
        '<article class="homework-batch-card"><div class="homework-batch-heading"><b>'+safe((batch.classes?.class_name||"Class")+" "+(batch.classes?.section||""))+'</b><small>'+safe(formatDate(batch.created_at))+'</small></div>'+
        '<p class="muted">Due: '+safe(formatDate(batch.due_date))+'</p>'+
        batch.items.map(item=>'<div class="homework-batch-subject"><b>'+safe(item.subject)+'</b><p>'+safe(item.description||"")+'</p></div>').join("")+
        '</article>'
      ).join("")||"<p>No homework available.</p>";
    }
    await loadHomework();return;
  }

  if(moduleName==="Fees"){
    const currentMonth=today.slice(0,7);
    content.innerHTML='<h2>'+(teacher?'Assigned Class Fee Records — View Only':'Fees, Advance & Discounts')+'</h2>'+
      (principal?'<div class="panel"><h3>Annual Admission Fee — Class-wise</h3><p class="muted">Admission Fee har active student se har Academic Session mein ek baar lagegi. Har class ki annual rate set karein. Naye admission par fee automatically banegi; existing students ke liye neeche Generate button use karein. Ek session mein duplicate fee nahi banegi.</p><label>Class</label><select id="admissionScheduleClass"></select><label>Annual Admission Fee (₹)</label><input id="admissionScheduleAmount" type="number" min="0" step="0.01"><button id="saveAdmissionSchedule">Save Annual Admission Fee</button><p id="admissionScheduleMessage"></p><button id="generateAnnualAdmissionFees" class="secondary">Generate / Check Annual Fees for This Session</button><p id="annualAdmissionGenerateMessage" class="muted">Existing active students ke liye ek baar generate karein. Repeat karne par duplicate nahi banegi.</p><div id="admissionScheduleList"></div></div>' +
      '<div class="panel"><h3>Class-wise Automatic Monthly Fee</h3><p class="muted">Principal har class ki monthly fee aur effective month set karein. Har mahine active students ki fee automatic create hogi.</p><label>Class</label><select id="feeScheduleClass"></select><label>Monthly Fee (₹)</label><input id="feeScheduleAmount" type="number" min="0" step="0.01"><label>Effective From</label><input id="feeScheduleMonth" type="month" value="'+currentMonth+'"><button id="saveFeeSchedule">Save Class Fee</button><p id="feeScheduleMessage"></p><div id="feeScheduleList"></div><button id="generateMonthlyFees" class="secondary">Generate / Check This Month Fees</button><p id="generateFeeMessage" class="muted">Automatic generation is also scheduled for the 1st of every month.</p></div>'+
      '<div class="panel"><h3>Student Discount — Principal Only</h3><p class="muted">Discount sirf Principal set kar sakta hai. Fixed rupees ya percentage choose karein. Effective month aur optional last month bhi set kar sakte hain.</p><label>Student</label><select id="discountStudent"></select><label>Discount Type</label><select id="discountType"><option value="fixed">Fixed Amount (₹)</option><option value="percent">Percentage (%)</option></select><label>Discount Value</label><input id="discountValue" type="number" min="0.01" step="0.01"><label>Effective From</label><input id="discountStart" type="month" value="'+currentMonth+'"><label>Until (optional)</label><input id="discountEnd" type="month"><label>Reason (optional)</label><input id="discountReason" placeholder="Sibling concession / scholarship"><button id="saveStudentDiscount">Save Discount</button><p id="discountMessage"></p><div id="discountList"></div></div>'+
      '<div class="panel"><h3>Record Fee Payment</h3><p class="muted">Payment pehle purane outstanding dues mein lagega. Extra amount student ke Advance Balance mein save hoga aur agli monthly fee se automatically adjust hoga.</p><label>Student</label><select id="paymentStudent"></select><div id="studentFeeBalance" class="muted">Student select karein.</div><label>Amount Received (₹)</label><input id="paymentAmount" type="number" min="0.01" step="0.01"><label>Payment Date</label><input id="paymentDate" type="date" value="'+today+'"><label>Method</label><select id="paymentMethod"><option>Cash</option><option>UPI</option><option>Bank Transfer</option><option>Cheque</option><option>Other</option></select><label>Receipt Number</label><input id="receiptNumber"><button id="recordPayment">Save Payment</button><p id="paymentMessage"></p></div>':'')+
      '<div class="panel"><h3>'+(teacher?'Assigned Class Fee Summary':'Fee Summary — Till Date')+'</h3><div id="feeSummary">Loading...</div></div>'+
      (principal?'<div class="panel"><h3>Advance Balances</h3><div id="advanceBalances">Loading...</div></div>':'')+
      '<div class="panel"><h3>Fee Ledger — Monthly & Annual</h3><div id="feeLedger">Loading...</div></div>';
    let feeRows=[],creditRows=[],students=[];
    if(principal){
      const [classResult,studentResult]=await Promise.all([
        sb.from("classes").select("id,class_name,section,academic_year_id,is_active").eq("is_active",true).order("class_name"),
        sb.from("students").select("id,full_name,admission_number").eq("status","active").order("full_name")
      ]);
      if(classResult.error)throw classResult.error;if(studentResult.error)throw studentResult.error;
      const classes=classResult.data||[];students=studentResult.data||[];
      const classOptions='<option value="">Select class</option>'+classes.map(c=>'<option value="'+safe(c.id)+'">'+safe(c.class_name)+' '+safe(c.section||'')+'</option>').join("");
      const studentOptions='<option value="">Select student</option>'+students.map(st=>'<option value="'+safe(st.id)+'">'+safe(st.full_name)+' · '+safe(st.admission_number||'')+'</option>').join("");
      document.getElementById("feeScheduleClass").innerHTML=classOptions;
      document.getElementById("admissionScheduleClass").innerHTML=classOptions;
      async function loadAdmissionFeeSettings(){
        const {data,error}=await sb.from("class_admission_fee_schedules").select("id,amount,classes(class_name,section),academic_years(name)").order("created_at",{ascending:false});
        if(error)throw error;
        document.getElementById("admissionScheduleList").innerHTML='<h4>Saved Annual Admission Fees</h4>'+((data||[]).map(x=>'<p class="class-row"><b>'+safe(x.classes?.class_name||'Class')+' '+safe(x.classes?.section||'')+'</b> · '+formatAmount(x.amount)+' / academic session · '+safe(x.academic_years?.name||'Session')+'</p>').join("")||'<p class="muted">Abhi annual admission fee set nahi hui.</p>');
      }
      document.getElementById("generateAnnualAdmissionFees").addEventListener("click",async()=>{
        const button=document.getElementById("generateAnnualAdmissionFees");button.disabled=true;
        try{const {data,error}=await sb.rpc("principal_generate_annual_admission_fees");if(error)throw error;msg("annualAdmissionGenerateMessage","Annual admission fee generation complete. New records: "+(data?.fees_created??0)+". Skipped (already generated, rate missing, or no active class/session): "+(data?.students_skipped??0)+".");await loadLedger();}catch(e){msg("annualAdmissionGenerateMessage",getErrorMessage(e),true);}finally{button.disabled=false;}
      });
      document.getElementById("saveAdmissionSchedule").addEventListener("click",async()=>{
        const class_id=document.getElementById("admissionScheduleClass").value,amount=Number(document.getElementById("admissionScheduleAmount").value),cls=classes.find(x=>x.id===class_id);
        if(!cls||!Number.isFinite(amount)||amount<0){msg("admissionScheduleMessage","Class aur valid admission fee bharein.",true);return;}
        try{const {error}=await sb.from("class_admission_fee_schedules").upsert({class_id,academic_year_id:cls.academic_year_id,amount,created_by:(await sb.auth.getUser()).data.user?.id},{onConflict:"class_id,academic_year_id"});if(error)throw error;msg("admissionScheduleMessage","Annual admission fee save ho gayi.");document.getElementById("admissionScheduleAmount").value="";await loadAdmissionFeeSettings();}catch(e){msg("admissionScheduleMessage",getErrorMessage(e),true);}
      });
      document.getElementById("discountStudent").innerHTML=studentOptions;
      document.getElementById("paymentStudent").innerHTML=studentOptions;
      async function loadFeeSettings(){
        const [schedules,discounts]=await Promise.all([
          sb.from("class_fee_schedules").select("id,monthly_amount,effective_month,classes(class_name,section)").order("effective_month",{ascending:false}),
          sb.from("student_fee_discounts").select("id,discount_type,discount_value,effective_month,end_month,reason,students(full_name)").order("effective_month",{ascending:false})
        ]);
        if(schedules.error)throw schedules.error;if(discounts.error)throw discounts.error;
        document.getElementById("feeScheduleList").innerHTML='<h4>Saved Class Rates</h4>'+(schedules.data||[]).map(x=>'<p class="class-row"><b>'+safe(x.classes?.class_name||'Class')+' '+safe(x.classes?.section||'')+'</b> · '+formatAmount(x.monthly_amount)+' / month · From '+safe(formatDate(x.effective_month))+'</p>').join("")||'<p class="muted">Abhi class fee set nahi hui.</p>';
        document.getElementById("discountList").innerHTML='<h4>Saved Discounts</h4>'+(discounts.data||[]).map(x=>'<p class="class-row"><b>'+safe(x.students?.full_name||'Student')+'</b> · '+safe(x.discount_type==='percent'?x.discount_value+'%':formatAmount(x.discount_value))+' · From '+safe(formatDate(x.effective_month))+(x.end_month?' · Until '+safe(formatDate(x.end_month)):' · Ongoing')+(x.reason?' · '+safe(x.reason):'')+'</p>').join("")||'<p class="muted">Abhi koi discount nahi hai.</p>';
      }
      document.getElementById("saveFeeSchedule").addEventListener("click",async()=>{
        const class_id=document.getElementById("feeScheduleClass").value,monthly_amount=Number(document.getElementById("feeScheduleAmount").value),month=document.getElementById("feeScheduleMonth").value;
        const cls=classes.find(x=>x.id===class_id);
        if(!cls||!month||!Number.isFinite(monthly_amount)||monthly_amount<0){msg("feeScheduleMessage","Class, valid fee aur effective month bharein.",true);return;}
        try{const {error}=await sb.from("class_fee_schedules").upsert({class_id,academic_year_id:cls.academic_year_id,monthly_amount,effective_month:month+"-01",created_by:(await sb.auth.getUser()).data.user?.id},{onConflict:"class_id,academic_year_id,effective_month"});if(error)throw error;msg("feeScheduleMessage","Class ki monthly fee save ho gayi.");await loadFeeSettings();}catch(e){msg("feeScheduleMessage",getErrorMessage(e),true);}
      });
      document.getElementById("saveStudentDiscount").addEventListener("click",async()=>{
        const student_id=document.getElementById("discountStudent").value,student=students.find(x=>x.id===student_id),discount_type=document.getElementById("discountType").value,discount_value=Number(document.getElementById("discountValue").value),start=document.getElementById("discountStart").value,end=document.getElementById("discountEnd").value,reason=document.getElementById("discountReason").value.trim();
        if(!student||!start||!Number.isFinite(discount_value)||discount_value<=0||(discount_type==="percent"&&discount_value>100)){msg("discountMessage","Student, valid discount aur effective month bharein. Percentage 100 se zyada nahi ho sakta.",true);return;}
        try{const year=await getActiveAcademicYear();if(!year)throw new Error("Active academic session nahi hai.");if(end&&end<start)throw new Error("Last month effective month se pehle nahi ho sakta.");const {error}=await sb.from("student_fee_discounts").insert({student_id,academic_year_id:year.id,discount_type,discount_value,effective_month:start+"-01",end_month:end?end+"-01":null,reason:reason||null,created_by:(await sb.auth.getUser()).data.user?.id});if(error)throw error;msg("discountMessage","Student discount save ho gaya.");document.getElementById("discountValue").value="";document.getElementById("discountReason").value="";await loadFeeSettings();}catch(e){msg("discountMessage",getErrorMessage(e),true);}
      });
      document.getElementById("generateMonthlyFees").addEventListener("click",async()=>{
        const button=document.getElementById("generateMonthlyFees");button.disabled=true;
        try{const {data,error}=await sb.rpc("principal_generate_monthly_fees",{p_fee_month:currentMonth+"-01"});if(error)throw error;msg("generateFeeMessage","Monthly fee generation complete. New fee records: "+(data?.fees_created??0)+". Advance credit allocations: "+(data?.credit_allocations??0)+".");await loadLedger();}catch(e){msg("generateFeeMessage",getErrorMessage(e),true);}finally{button.disabled=false;}
      });
      document.getElementById("recordPayment").addEventListener("click",async()=>{
        const student_id=document.getElementById("paymentStudent").value,amount_paid=Number(document.getElementById("paymentAmount").value),payment_date=document.getElementById("paymentDate").value,payment_method=document.getElementById("paymentMethod").value,receipt_number=document.getElementById("receiptNumber").value.trim()||null;
        if(!student_id||!Number.isFinite(amount_paid)||amount_paid<=0||!payment_date){msg("paymentMessage","Student, valid amount aur payment date zaroori hain.",true);return;}
        try{const {data,error}=await sb.rpc("record_student_fee_payment",{p_student_id:student_id,p_amount:amount_paid,p_payment_date:payment_date,p_payment_method:payment_method,p_receipt_number:receipt_number});if(error)throw error;msg("paymentMessage","Payment save ho gayi. "+formatAmount(data.amount_applied||0)+" purani fees mein adjust hui aur "+formatAmount(data.advance_credit_added||0)+" Advance Balance mein gayi.");document.getElementById("paymentAmount").value="";document.getElementById("receiptNumber").value="";await loadLedger();}catch(e){msg("paymentMessage",getErrorMessage(e),true);}
      });
      await loadAdmissionFeeSettings();
      await loadFeeSettings();
    }
    async function loadLedger(){
      const {data,error}=await sb.from("fee_records").select("id,fee_title,fee_type,amount,gross_amount,discount_amount,due_date,fee_month,academic_year_id,students(id,full_name,admission_number,classes(class_name,section)),fee_payments(amount_paid,payment_date,payment_method,receipt_number)").order("fee_month",{ascending:false,nullsFirst:false}).order("created_at",{ascending:false}).limit(2000);
      if(error)throw error;feeRows=data||[];
      if(principal){const cr=await sb.from("student_fee_credits").select("id,student_id,original_amount,remaining_amount,students(full_name,admission_number)").gt("remaining_amount",0).order("created_at");if(cr.error)throw cr.error;creditRows=cr.data||[];}
      let totalFee=0,totalPaid=0,totalDiscount=0;
      feeRows.forEach(item=>{totalFee+=Number(item.amount||0);totalDiscount+=Number(item.discount_amount||0);totalPaid+=(item.fee_payments||[]).reduce((sum,p)=>sum+Number(p.amount_paid||0),0);});
      const balance=Math.max(0,totalFee-totalPaid);
      document.getElementById("feeSummary").innerHTML='<div class="profile-grid"><div><b>Net Fee</b><p>'+formatAmount(totalFee)+'</p></div><div><b>Discount Given</b><p>'+formatAmount(totalDiscount)+'</p></div><div><b>Paid / Adjusted</b><p>'+formatAmount(totalPaid)+'</p></div><div><b>Remaining</b><p><strong>'+formatAmount(balance)+'</strong></p></div></div><p class="muted">'+(teacher?'Summary includes only students in your currently assigned classes.':'Fee minus payments and advance credits applied.')+'</p>';
      if(principal){
        const balances=new Map();
        feeRows.forEach(item=>{const student=item.students;if(!student?.id)return;const paid=(item.fee_payments||[]).reduce((sum,p)=>sum+Number(p.amount_paid||0),0);const entry=balances.get(student.id)||{student,remaining:0};entry.remaining+=Math.max(0,Number(item.amount)-paid);balances.set(student.id,entry);});
        const creditByStudent=new Map();creditRows.forEach(c=>creditByStudent.set(c.student_id,(creditByStudent.get(c.student_id)||0)+Number(c.remaining_amount||0)));
        document.getElementById("paymentStudent").innerHTML='<option value="">Select student</option>'+studentsForPaymentOptions();
        function studentsForPaymentOptions(){return [...new Map([...students,...feeRows.map(x=>x.students).filter(Boolean),...creditRows.map(x=>({id:x.student_id,full_name:x.students?.full_name,admission_number:x.students?.admission_number}))].filter(x=>x?.id).map(x=>[x.id,x])).values()].sort((a,b)=>String(a.full_name).localeCompare(String(b.full_name))).map(st=>'<option value="'+safe(st.id)+'">'+safe(st.full_name)+' · Due '+formatAmount(balances.get(st.id)?.remaining||0)+' · Advance '+formatAmount(creditByStudent.get(st.id)||0)+'</option>').join("");}
        document.getElementById("studentFeeBalance").textContent="Student select karein.";
        const creditsByStudent=new Map();creditRows.forEach(c=>{const key=c.student_id;const v=creditsByStudent.get(key)||{name:c.students?.full_name||"Student",amount:0};v.amount+=Number(c.remaining_amount||0);creditsByStudent.set(key,v);});
        document.getElementById("advanceBalances").innerHTML=[...creditsByStudent.values()].map(x=>'<p class="class-row"><b>'+safe(x.name)+'</b> · Advance Balance: <strong>'+formatAmount(x.amount)+'</strong></p>').join("")||'<p class="muted">Abhi kisi student ka advance balance nahi hai.</p>';
        document.getElementById("paymentStudent").onchange=()=>{const id=document.getElementById("paymentStudent").value;const due=balances.get(id)?.remaining||0,advance=creditByStudent.get(id)||0;document.getElementById("studentFeeBalance").textContent=id?"Outstanding: "+formatAmount(due)+" · Advance Balance: "+formatAmount(advance):"Student select karein.";};
      }
      document.getElementById("feeLedger").innerHTML=feeRows.map(item=>{const payments=item.fee_payments||[],paid=payments.reduce((sum,p)=>sum+Number(p.amount_paid||0),0),due=Math.max(0,Number(item.amount)-paid),gross=Number(item.gross_amount??item.amount),discount=Number(item.discount_amount||0),month=item.fee_month?new Date(item.fee_month+"T00:00:00").toLocaleDateString("en-IN",{month:"long",year:"numeric"}):(item.fee_type==="admission"?"Annual Admission Fee":"One-time / Older Fee"),status=due<=0?"Paid":paid>0?"Part Paid":"Unpaid";return '<article class="class-row"><b>'+safe(item.students?.full_name||"Student")+' · '+safe(item.fee_type==="admission"?"Annual Admission Fee":month)+'</b>'+(teacher?'<p>Class: '+safe(item.students?.classes?.class_name||"")+' '+safe(item.students?.classes?.section||"")+'</p>':'')+'<p>Fee: '+formatAmount(gross)+(discount?' · Discount: '+formatAmount(discount):'')+' · Net Payable: '+formatAmount(item.amount)+'</p><p>Paid / Advance Adjusted: '+formatAmount(paid)+' · <strong>Remaining: '+formatAmount(due)+'</strong></p><small>Due Date: '+safe(formatDate(item.due_date))+' · Status: '+status+'</small>'+payments.map(p=>'<p><small>Payment: '+safe(formatDate(p.payment_date))+' · '+formatAmount(p.amount_paid)+' · '+safe(p.payment_method||"")+' · Receipt '+safe(p.receipt_number||"—")+'</small></p>').join("")+'</article>';}).join("")||"<p>No fee records added yet.</p>";
    }
    await loadLedger();return;
  }

  if(moduleName==="Results"){
    content.innerHTML='<h2>Subject-wise Marksheet</h2>'+
      ((principal||teacher)?'<div class="panel"><h3>Enter Exam Marks</h3><p class="muted">Ek student ke saare subjects ke marks ek saath bharein. Total, percentage aur grade apne-aap niklenge.</p><label>Class</label><select id="resultClass"></select><label>Student</label><select id="resultStudent" disabled><option value="">Select class first</option></select><label>Exam Name</label><input id="examName" placeholder="e.g. Half Yearly Examination"><div id="subjectMarkRows"></div><datalist id="schoolSubjectOptions"><option value="Hindi"><option value="English"><option value="Mathematics"><option value="Science"><option value="SST"><option value="GK"><option value="GS"><option value="Computer"><option value="Sanskrit"><option value="Drawing / Art"><option value="Moral Science"><option value="Physical Education"><option value="EVS"><option value="Urdu"></datalist><button type="button" id="addSubjectMark" class="secondary">+ Add Subject</button><button type="button" id="saveResult">Save Complete Marksheet</button><p id="resultMessage"></p></div>':'')+
      '<div class="panel"><h3>Published Marksheets</h3><div id="resultList">Loading...</div></div>';
    if(principal||teacher){
      const classes=await classesForUser();
      const classSelect=document.getElementById("resultClass"),studentSelect=document.getElementById("resultStudent");
      classSelect.innerHTML=optionClasses(classes);
      const subjectRows=document.getElementById("subjectMarkRows");
      const addSubjectRow=()=>{
        const row=document.createElement("div");row.className="class-row result-subject-row";
        row.innerHTML='<label>Subject</label><input class="result-subject" list="schoolSubjectOptions" placeholder="Subject name"><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><div><label>Marks Obtained</label><input class="result-obtained" type="number" min="0" step="0.01" placeholder="0"></div><div><label>Maximum Marks</label><input class="result-maximum" type="number" min="0.01" step="0.01" value="100"></div></div><button type="button" class="secondary result-remove-row">Remove Subject</button>';
        row.querySelector(".result-remove-row").addEventListener("click",()=>{if(subjectRows.children.length>1)row.remove();});
        subjectRows.appendChild(row);
      };
      addSubjectRow();
      document.getElementById("addSubjectMark").addEventListener("click",addSubjectRow);
      classSelect.addEventListener("change",async()=>{
        studentSelect.disabled=true;studentSelect.innerHTML='<option value="">Loading students...</option>';
        if(!classSelect.value){studentSelect.innerHTML='<option value="">Select class first</option>';return;}
        let data;
        try {
          const result=await sb.from("students").select("id,full_name,admission_number").eq("class_id",classSelect.value).order("full_name");
          if(result.error)throw result.error;data=result.data||[];
          await window.JLPSOffline?.snapshot("roster:"+classSelect.value,data);
        } catch(error) {
          if(!window.JLPSOffline?.isNetworkError(error)){msg("resultMessage",getErrorMessage(error),true);return;}
          data=await window.JLPSOffline?.snapshot("roster:"+classSelect.value)||[];
        }
        studentSelect.innerHTML='<option value="">Select student</option>'+(data||[]).map(st=>'<option value="'+safe(st.id)+'">'+safe(st.full_name)+' ('+safe(st.admission_number||"") +')</option>').join("");
        studentSelect.disabled=false;
      });
      document.getElementById("saveResult").addEventListener("click",async()=>{
        const student_id=studentSelect.value,exam_name=document.getElementById("examName").value.trim(),rows=[...subjectRows.querySelectorAll(".result-subject-row")];
        const entries=rows.map(row=>{const obtainedRaw=row.querySelector(".result-obtained").value.trim(),maximumRaw=row.querySelector(".result-maximum").value.trim();return {subject:row.querySelector(".result-subject").value.trim(),obtainedRaw,maximumRaw,marks_obtained:Number(obtainedRaw),max_marks:Number(maximumRaw)};}).filter(x=>x.subject||x.obtainedRaw!==""||x.maximumRaw!=="100");
        if(!classSelect.value||!student_id||!exam_name||!entries.length){msg("resultMessage","Class, student, exam aur kam se kam ek subject bharein.",true);return;}
        const names=entries.map(x=>x.subject.toLowerCase());
        if(entries.some(x=>!x.subject||!Number.isFinite(x.marks_obtained)||!Number.isFinite(x.max_marks)||x.max_marks<=0||x.marks_obtained<0||x.marks_obtained>x.max_marks)||new Set(names).size!==names.length){msg("resultMessage","Har subject ke valid marks bharein. Subject repeat na karein aur obtained marks maximum se zyada na hon.",true);return;}
        try{
          const year=await getActiveAcademicYear();if(!year)throw new Error("Active academic session nahi hai.");
          const payload=entries.map(x=>({subject:x.subject,marks_obtained:x.marks_obtained,max_marks:x.max_marks,student_id,exam_name,academic_year_id:year.id}));
          const saved=await window.JLPSOffline.save("results",payload);
          msg("resultMessage",saved.offline?"Marks device par save hue; internet aate hi Sync honge.":"Complete marksheet save ho gayi. Total, percentage aur grade neeche dikh rahe hain.");
          subjectRows.innerHTML="";addSubjectRow();document.getElementById("examName").value="";
          await loadResults();
        }catch(e){msg("resultMessage",getErrorMessage(e),true);}
      });
    }
    function gradeFor(pct){if(pct>=90)return "A+";if(pct>=80)return "A";if(pct>=70)return "B";if(pct>=60)return "C";if(pct>=50)return "D";if(pct>=33)return "E";return "F";}
    async function loadResults(){
      let data;
      try {
        const result=await sb.from("results").select("exam_name,subject,marks_obtained,max_marks,created_at,students(full_name,admission_number,classes(class_name,section))").order("created_at",{ascending:false}).limit(500);
        if(result.error)throw result.error;data=result.data||[];await window.JLPSOffline?.snapshot("results",data);
      } catch(fetchError) {
        if(!window.JLPSOffline?.isNetworkError(fetchError))throw fetchError;
        data=await window.JLPSOffline?.snapshot("results")||[];
      }
      const groups=new Map();
      (data||[]).forEach(x=>{const student=x.students||{},key=(student.admission_number||student.full_name||"Student")+"|"+x.exam_name;if(!groups.has(key))groups.set(key,{student,exam:x.exam_name,subjects:[]});groups.get(key).subjects.push(x);});
      const html=[...groups.values()].map(g=>{
        const obtained=g.subjects.reduce((n,x)=>n+Number(x.marks_obtained||0),0),maximum=g.subjects.reduce((n,x)=>n+Number(x.max_marks||0),0),pct=maximum?obtained/maximum*100:0;
        return '<section class="class-row result-marksheet"><h3>'+safe(g.student.full_name||"Student")+'</h3><p><b>'+safe(g.exam)+'</b> · '+safe(g.student.classes?.class_name||"")+' '+safe(g.student.classes?.section||"")+'</p><table class="data-table"><thead><tr><th>Subject</th><th>Obtained</th><th>Maximum</th></tr></thead><tbody>'+g.subjects.map(x=>'<tr><td>'+safe(x.subject)+'</td><td>'+safe(x.marks_obtained)+'</td><td>'+safe(x.max_marks)+'</td></tr>').join("")+'</tbody></table><p><b>Total:</b> '+obtained+' / '+maximum+' &nbsp; <b>Percentage:</b> '+pct.toFixed(2)+'% &nbsp; <b>Grade:</b> '+gradeFor(pct)+'</p></section>';
      }).join("");
      document.getElementById("resultList").innerHTML=html||"<p>No results available. Principal ya assigned Teacher pehle marksheet enter karein.</p>";
    }
    await loadResults();return;
  }

  if(moduleName==="Notices"){
    let canPublish=principal;
    if(teacher){const pr=await sb.from("profiles").select("can_publish_notices").eq("user_id",currentProfile.user_id).single();if(pr.error)throw pr.error;canPublish=!!pr.data?.can_publish_notices;}
    content.innerHTML='<h2>School Notices</h2>'+(canPublish?'<div class="panel"><h3>Publish Notice</h3><label>Title</label><input id="noticeTitle"><label>Message</label><textarea id="noticeMessage" rows="5"></textarea><button id="publishNotice">Publish Notice</button><p id="noticeStatus"></p></div>':'')+'<div class="panel"><h3>Latest Notices</h3><div id="noticeList">Loading...</div></div>';
    if(canPublish)document.getElementById("publishNotice").addEventListener("click",async()=>{
      const title=document.getElementById("noticeTitle").value.trim(),messageText=document.getElementById("noticeMessage").value.trim();if(!title||!messageText){msg("noticeStatus","Title aur message zaroori hain.",true);return;}
      try{
        const {data:notice,error}=await sb.from("notices").insert({title,message:messageText,published_by:currentProfile.user_id}).select("id").single();
        if(error)throw error;
        let pushMessage="Notice publish ho gaya.";
        try {
          const result=await sendNoticeBackgroundPush(notice.id);
          pushMessage += " Background notifications sent: "+(result.sent||0)+".";
          if(result.failed) pushMessage += " Failed: "+result.failed+".";
        } catch(pushError) {
          console.error("Notice push send:",pushError);
          pushMessage += " Push delivery setup pending/failed; notice portal mein publish hai.";
        }
        msg("noticeStatus",pushMessage);await loadNotices();
      } catch(e){msg("noticeStatus",getErrorMessage(e),true);}
    });
    async function loadNotices(){const {data,error}=await sb.from("notices").select("title,message,created_at").order("created_at",{ascending:false}).limit(100);if(error)throw error;document.getElementById("noticeList").innerHTML=(data||[]).map(n=>'<article class="class-row"><b>'+safe(n.title)+'</b><p>'+safe(n.message)+'</p><small>'+safe(formatDate(n.created_at))+'</small></article>').join("")||"<p>No notices.</p>";}
    await loadNotices();return;
  }

  if(moduleName==="Timetable"){
    content.innerHTML='<h2>Class Timetable</h2>'+
      (principal?'<div class="panel"><h3>Add Period</h3><label>Class</label><select id="ttClass"></select><label>Day</label><select id="ttDay">'+["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"].map(x=>'<option>'+x+'</option>').join("")+'</select><label>Subject</label><input id="ttSubject" placeholder="e.g. Mathematics"><label>Start Time</label><input id="ttStart" type="time"><label>End Time</label><input id="ttEnd" type="time"><label>Assigned Teacher (optional)</label><select id="ttTeacher"><option value="">Not assigned</option></select><button id="saveTimetable" type="button">Add Period</button><p id="ttMessage" role="status"></p></div>':'')+
      '<div class="panel"><h3>Weekly Schedule</h3><p class="muted">Periods are arranged by day and start time.</p><div id="ttList">Loading...</div></div>';
    let timetableRows=[];
    let timetableTeacherMap=new Map();
    const dayOrder=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
    if(principal){
      const activeYear=await getActiveAcademicYear();
      if(!activeYear)throw new Error("Active academic session nahi mila.");
      const cs=await sb.from("classes").select("id,class_name,section").eq("academic_year_id",activeYear.id).eq("is_active",true).order("class_name");
      if(cs.error)throw cs.error;
      document.getElementById("ttClass").innerHTML=optionClasses(cs.data||[]);
      const ts=await sb.from("profiles").select("user_id,full_name").eq("role","teacher").eq("is_active",true).order("full_name");
      if(ts.error)throw ts.error;
      const teacherProfiles=ts.data||[];
      async function refreshTimetableTeacherOptions(){
        const classId=document.getElementById("ttClass").value;
        const select=document.getElementById("ttTeacher");
        if(!classId){select.innerHTML='<option value="">Not assigned</option>';return;}
        const ar=await sb.from("teacher_assignments").select("teacher_user_id").eq("class_id",classId);
        if(ar.error)throw ar.error;
        const assigned=new Set((ar.data||[]).map(x=>x.teacher_user_id));
        select.innerHTML='<option value="">Not assigned</option>'+teacherProfiles.filter(t=>assigned.has(t.user_id)).map(t=>'<option value="'+safe(t.user_id)+'">'+safe(t.full_name)+'</option>').join("");
      }
      document.getElementById("ttClass").addEventListener("change",()=>refreshTimetableTeacherOptions().catch(e=>msg("ttMessage",getErrorMessage(e),true)));
      await refreshTimetableTeacherOptions();
      document.getElementById("saveTimetable").addEventListener("click",async()=>{
        const class_id=document.getElementById("ttClass").value;
        const day_of_week=document.getElementById("ttDay").value;
        const subject=document.getElementById("ttSubject").value.trim();
        const start_time=document.getElementById("ttStart").value;
        const end_time=document.getElementById("ttEnd").value;
        const teacher_user_id=document.getElementById("ttTeacher").value||null;
        if(!class_id||!subject||!start_time||!end_time||end_time<=start_time){msg("ttMessage","Class, subject aur valid time range bharein.",true);return;}
        const clash=timetableRows.find(x=>
          x.day_of_week===day_of_week &&
          start_time<x.end_time && end_time>x.start_time &&
          (x.class_id===class_id || (teacher_user_id && x.teacher_user_id===teacher_user_id))
        );
        if(clash){
          msg("ttMessage",clash.class_id===class_id
            ? "Is class ka is time par pehle se period hai: "+clash.subject
            : "Yeh teacher kisi doosri class mein isi time par assigned hai: "+clash.subject,true);
          return;
        }
        const button=document.getElementById("saveTimetable");button.disabled=true;
        try{
          const {error}=await sb.from("timetable").insert({class_id,day_of_week,subject,start_time,end_time,teacher_user_id});
          if(error)throw error;
          msg("ttMessage","Timetable period add ho gaya.");
          document.getElementById("ttSubject").value="";document.getElementById("ttStart").value="";document.getElementById("ttEnd").value="";
          await loadTimetable();
        }catch(e){msg("ttMessage",getErrorMessage(e),true);}
        finally{button.disabled=false;}
      });
    }
    async function loadTimetable(){
      const r=await sb.from("timetable")
        .select("id,class_id,day_of_week,subject,start_time,end_time,classes(class_name,section),teacher_user_id")
        .order("start_time");
      if(r.error)throw r.error;
      timetableRows=(r.data||[]).sort((a,b)=>(dayOrder.indexOf(a.day_of_week)-dayOrder.indexOf(b.day_of_week))||String(a.start_time||"").localeCompare(String(b.start_time||""))||String(a.classes?.class_name||"").localeCompare(String(b.classes?.class_name||"")));
      timetableTeacherMap=new Map();
      if(principal){
        const ids=[...new Set(timetableRows.map(x=>x.teacher_user_id).filter(Boolean))];
        if(ids.length){
          const tr=await sb.from("profiles").select("user_id,full_name").in("user_id",ids);
          if(tr.error)throw tr.error;
          timetableTeacherMap=new Map((tr.data||[]).map(x=>[x.user_id,x.full_name]));
        }
      }
      document.getElementById("ttList").innerHTML=dayOrder.map(day=>{
        const rows=timetableRows.filter(x=>x.day_of_week===day);
        if(!rows.length)return "";
        return '<section class="timetable-day"><h4>'+safe(day)+'</h4>'+rows.map(x=>
          '<article class="timetable-period"><div><b>'+safe(x.start_time||"")+' – '+safe(x.end_time||"")+' · '+safe(x.subject)+'</b><p>'+safe((x.classes?.class_name||"")+" "+(x.classes?.section||""))+(principal&&x.teacher_user_id?' · '+safe(timetableTeacherMap.get(x.teacher_user_id)||"Teacher"):"")+'</p></div>'+
          (principal?'<div class="timetable-actions"><button type="button" data-edit-period="'+safe(x.id)+'">Edit</button><button type="button" class="danger" data-delete-period="'+safe(x.id)+'">Delete</button></div>':"")+
          '</article>'
        ).join("")+'</section>';
      }).join("")||"<p>No timetable entries.</p>";
      if(principal){
        document.getElementById("ttList").querySelectorAll("[data-edit-period]").forEach(button=>button.addEventListener("click",async()=>{
          const item=timetableRows.find(x=>x.id===button.dataset.editPeriod);if(!item)return;
          const subject=prompt("Subject:",item.subject);if(subject===null)return;
          const start_time=prompt("Start time (HH:MM):",String(item.start_time||"").slice(0,5));if(start_time===null)return;
          const end_time=prompt("End time (HH:MM):",String(item.end_time||"").slice(0,5));if(end_time===null)return;
          if(!subject.trim()||!/^([01]\d|2[0-3]):[0-5]\d$/.test(start_time)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(end_time)||end_time<=start_time){alert("Subject aur valid time range enter karein.");return;}
          const clash=timetableRows.find(x=>
            x.id!==item.id && x.day_of_week===item.day_of_week &&
            start_time<x.end_time && end_time>x.start_time &&
            (x.class_id===item.class_id || (item.teacher_user_id && x.teacher_user_id===item.teacher_user_id))
          );
          if(clash){alert("Is class ya assigned teacher ka is time par pehle se period hai: "+clash.subject);return;}
          const {error}=await sb.from("timetable").update({subject:subject.trim(),start_time,end_time}).eq("id",item.id);
          if(error){alert(getErrorMessage(error));return;}await loadTimetable();
        }));
        document.getElementById("ttList").querySelectorAll("[data-delete-period]").forEach(button=>button.addEventListener("click",async()=>{
          const item=timetableRows.find(x=>x.id===button.dataset.deletePeriod);if(!item)return;
          if(!confirm(item.day_of_week+" ka "+item.subject+" period delete karein?"))return;
          const {error}=await sb.from("timetable").delete().eq("id",item.id);
          if(error){alert(getErrorMessage(error));return;}await loadTimetable();
        }));
      }
    }
    await loadTimetable();return;
  }

  if(moduleName==="Teachers"){
    if(!hasRole("principal")){content.textContent="Aapko permission nahi hai.";return;}
    content.innerHTML='<h2>Teacher Directory & Class Assignments</h2><div class="panel"><h3>Create Teacher Login</h3><label>Teacher Full Name</label><input id="newTeacherName"><label>Mobile Number</label><input id="newTeacherPhone" type="tel" placeholder="10 digit mobile"><button id="createTeacherButton">Create Teacher Account</button><p id="newTeacherMessage"></p><div id="newTeacherResult"></div></div><div class="panel"><h3>Notice Publishing Permission</h3><p class="muted">Sirf selected teachers ko school notice publish karne ki permission milegi.</p><div id="teacherPermissions">Loading teachers...</div><p id="teacherPermissionStatus"></p></div><div class="panel"><h3>Assign Teacher to Class</h3><p class="muted">Teacher ko is class mein kaunsi zimmedari deni hai, woh select karein.</p><label>Teacher</label><select id="assignTeacher"><option value="">Select teacher</option></select><label>Class</label><select id="assignClass"><option value="">Select class</option></select><label>Teacher Assignment Type</label><select id="assignmentType"><option value="class_teacher">Class Teacher</option><option value="class_incharge">Class In-charge</option><option value="extra_teacher">Extra Teacher</option><option value="subject_teacher">Subject Teacher</option></select><p class="muted">Class In-charge ko hi apni assigned class mein student admission add karne ki permission milegi. Baaki roles ko normal assigned teacher permissions milengi.</p><button id="saveAssignment">Save Class Assignment</button><p id="assignmentMessage"></p></div><div class="panel"><h3>Current Assignments</h3><div id="teacherList">Loading...</div></div>';
    const activeYear = await getActiveAcademicYear();
    if (!activeYear) throw new Error("Active academic session nahi mila.");
    let tr,cr;
    try {
      [tr,cr]=await Promise.all([
        sb.from("profiles").select("user_id,full_name,phone,can_publish_notices,is_active").eq("role","teacher").order("full_name"),
        sb.from("classes").select("id,class_name,section").eq("academic_year_id",activeYear.id).eq("is_active",true).order("class_name")
      ]);
      if(tr.error)throw tr.error;if(cr.error)throw cr.error;
      await window.JLPSOffline?.snapshot("teacherProfiles",tr.data||[]);
      await window.JLPSOffline?.snapshot("classes",cr.data||[]);
    } catch(fetchError) {
      if(!window.JLPSOffline?.isNetworkError(fetchError))throw fetchError;
      tr={data:await window.JLPSOffline?.snapshot("teacherProfiles")||[]};
      cr={data:await window.JLPSOffline?.snapshot("classes")||[]};
      if(!tr.data.length)throw new Error("Teacher list pehle online load nahi hui. Internet par Teachers module ek baar kholein.");
    }
    if(!navigator.onLine) {
      document.getElementById("createTeacherButton").disabled=true;
      document.getElementById("newTeacherMessage").textContent="Naya Teacher Login banane ke liye internet zaroori hai.";
      document.getElementById("teacherPermissionStatus").textContent="Teacher account/notice permission changes online hi honge. Class assignments offline queue ho sakte hain.";
    }
    document.getElementById("createTeacherButton").addEventListener("click",async()=>{
      const full_name=document.getElementById("newTeacherName").value.trim(),phone=document.getElementById("newTeacherPhone").value.trim(),button=document.getElementById("createTeacherButton"),status=document.getElementById("newTeacherMessage"),out=document.getElementById("newTeacherResult");
      if(!full_name||!normalizePhone(phone)){status.textContent="Teacher ka naam aur valid 10 digit mobile number bharein.";return;}
      if(!confirm("Naya teacher login create karein?"))return;
      button.disabled=true;status.textContent="Teacher account create ho raha hai...";out.innerHTML="";
      try{
        const {data,error}=await sb.functions.invoke("create-teacher-account",{body:{full_name,phone}});
        if(error)throw error;if(!data?.success)throw new Error(data?.error||"Teacher account create nahi hua.");
        out.innerHTML='<div class="panel"><h3 class="success">Teacher Account Created</h3><p><b>Name:</b> '+safe(data.full_name)+'</p><p><b>Login Mobile:</b> '+safe(data.login_mobile)+'</p><label>Initial Password (shown only once)</label><input id="newTeacherTempPassword" readonly value="'+safe(data.password)+'"><button type="button" onclick="copyTeacherTempPassword()">Copy Password</button><p class="muted">Password ko teacher ko securely share karein. Baad mein original password retrieve nahi kiya ja sakta.</p></div>';
        const teacherSelect=document.getElementById("assignTeacher");
        if(teacherSelect && ![...teacherSelect.options].some(option=>option.value===data.user_id)){
          const option=document.createElement("option");
          option.value=data.user_id;
          option.textContent=data.full_name+" · "+data.login_mobile;
          teacherSelect.appendChild(option);
          teacherSelect.value=data.user_id;
        }
        if (data.user_id && !tr.data.some(t => t.user_id === data.user_id)) {
          tr.data.push({ user_id: data.user_id, full_name: data.full_name, phone: data.login_mobile, can_publish_notices: false, is_active: true });
          renderTeacherPermissions();
        }
        status.textContent="Account created. Ab teacher ko mobile number se login karwa sakte hain aur class assign karein.";
        document.getElementById("newTeacherName").value="";
        document.getElementById("newTeacherPhone").value="";
      }catch(e){status.textContent="Create failed: "+getErrorMessage(e);}
      finally{button.disabled=false;}
    });
    function renderTeacherPermissions() {
      const box = document.getElementById("teacherPermissions");
      if (!box) return;
      box.innerHTML = (tr.data || []).map(t =>
        '<div class="class-row"><div><b>' + safe(t.full_name) + '</b> · ' + safe(t.phone || '') + '<p class="muted">' + (t.is_active === false ? 'Inactive — login blocked' : 'Active') + ' · Notices: ' + (t.can_publish_notices ? 'Allowed' : 'Not allowed') + '</p></div><div><label><input type="checkbox" data-teacher-permission="' + safe(t.user_id) + '" ' + (t.can_publish_notices ? 'checked' : '') + ' style="width:auto"> Notice permission</label><button type="button" data-edit-teacher="' + safe(t.user_id) + '">Edit Details</button><button type="button" data-toggle-teacher="' + safe(t.user_id) + '" data-active="' + (t.is_active === false ? 'false' : 'true') + '">' + (t.is_active === false ? 'Reactivate' : 'Deactivate') + '</button></div></div>'
      ).join("") || "<p>No teacher accounts yet.</p>";
      box.querySelectorAll("[data-teacher-permission]").forEach(input => input.addEventListener("change", () => setTeacherNoticePermission(input.dataset.teacherPermission,input.checked)));
      box.querySelectorAll("[data-edit-teacher]").forEach(button => button.addEventListener("click", () => {
        const teacher = (tr.data || []).find(item => item.user_id === button.dataset.editTeacher);
        if (teacher) editTeacherAccount(teacher.user_id, teacher.full_name, teacher.phone || "");
      }));
      if (!navigator.onLine) box.querySelectorAll("input,button").forEach(control => { if (!control.hasAttribute("data-remove-assignment")) control.disabled = true; });
      box.querySelectorAll("[data-toggle-teacher]").forEach(button => button.addEventListener("click", async () => {
        const teacher = (tr.data || []).find(item => item.user_id === button.dataset.toggleTeacher);
        if (!teacher) return;
        const nextActive = button.dataset.active === "false";
        const warning = nextActive
          ? "Teacher ko dobara login ki permission deni hai? Class assignment phir se manually karna hoga."
          : "Teacher ka login band karna hai? Is teacher ki class assignments remove hongi, lekin attendance, homework aur doosre historical records safe rahenge.";
        if (!confirm(warning)) return;
        button.disabled = true;
        try {
          const {data,error} = await sb.functions.invoke("set-teacher-status",{body:{user_id:teacher.user_id,active:nextActive}});
          if (error) throw error;
          if (!data?.success) throw new Error(data?.error || "Teacher status update nahi hua.");
          teacher.is_active = nextActive;
          if (!nextActive) teacher.can_publish_notices = false;
          renderTeacherPermissions();
          document.getElementById("assignTeacher").innerHTML='<option value="">Select teacher</option>'+(tr.data||[]).filter(t=>t.is_active!==false).map(t=>'<option value="'+safe(t.user_id)+'">'+safe(t.full_name)+' · '+safe(t.phone||"")+'</option>').join("");
          await loadAssignments();
          alert(nextActive ? "Teacher account reactivate ho gaya. Class assign dobara karein." : "Teacher login deactivate ho gaya. Purane school records safe hain.");
        } catch(error) {
          alert("Teacher status update failed: " + getErrorMessage(error));
          button.disabled = false;
        }
      }));
    }
    renderTeacherPermissions();
    document.getElementById("assignTeacher").innerHTML='<option value="">Select teacher</option>'+(tr.data||[]).filter(t=>t.is_active!==false).map(t=>'<option value="'+safe(t.user_id)+'">'+safe(t.full_name)+' · '+safe(t.phone||"")+'</option>').join("");
    document.getElementById("assignClass").innerHTML=optionClasses(cr.data||[]);
    document.getElementById("saveAssignment").addEventListener("click",async()=>{
      const teacher_user_id=document.getElementById("assignTeacher").value,class_id=document.getElementById("assignClass").value,assignment_type=document.getElementById("assignmentType").value;
      if(!teacher_user_id||!class_id||!assignment_type){msg("assignmentMessage","Teacher, class aur assignment type select karein.",true);return;}
      try {
        const result=await window.JLPSOffline.rpc("principal_upsert_teacher_assignment",{p_teacher_user_id:teacher_user_id,p_class_id:class_id,p_assignment_type:assignment_type});
        if(result.offline) {
          const cached=await window.JLPSOffline.snapshot("teacherAssignments")||[];
          const next=cached.filter(x=>!(x.teacher_user_id===teacher_user_id&&x.class_id===class_id));
          next.push({id:"offline-"+crypto.randomUUID(),teacher_user_id,class_id,is_class_incharge:assignment_type==="class_incharge",assignment_type,classes:(cr.data||[]).find(x=>x.id===class_id)||null});
          await window.JLPSOffline.snapshot("teacherAssignments",next);
          msg("assignmentMessage","Class assignment device par save hai. Internet aate hi Principal permission ke saath Sync hogi.");
        } else {
          if(!result.data?.success)throw new Error(result.data?.error||"Assignment save nahi hua.");
          msg("assignmentMessage","Class assignment save ho gaya.");
        }
        await loadAssignments();
      } catch(e){msg("assignmentMessage",getErrorMessage(e),true);}
    });
    async function loadAssignments(){
      let rows=[];
      try {
        const r=await sb.from("teacher_assignments").select("id,teacher_user_id,is_class_incharge,assignment_type,classes(class_name,section)").order("created_at",{ascending:false});
        if(r.error)throw r.error;rows=r.data||[];await window.JLPSOffline?.snapshot("teacherAssignments",rows);
      } catch(error) {
        if(!window.JLPSOffline?.isNetworkError(error))throw error;
        rows=await window.JLPSOffline?.snapshot("teacherAssignments")||[];
      }
      const map=new Map((tr.data||[]).map(t=>[t.user_id,t]));
      const roleLabels={class_teacher:"Class Teacher",class_incharge:"Class In-charge",extra_teacher:"Extra Teacher",subject_teacher:"Subject Teacher"};
      document.getElementById("teacherList").innerHTML=rows.map(a=>{
        const t=map.get(a.teacher_user_id)||{},type=a.assignment_type||(a.is_class_incharge?"class_incharge":"class_teacher");
        return '<div class="class-row"><b>'+safe(t.full_name||"Teacher")+'</b><p>'+safe(a.classes?.class_name||a.classes?.class_name||"")+' '+safe(a.classes?.section||"")+'</p><p><b>Role:</b> '+safe(roleLabels[type]||"Class Teacher")+'</p>'+(!String(a.id).startsWith("offline-")?'<button type="button" data-remove-assignment="'+safe(a.id)+'">Remove</button>':'<small>Pending Sync</small>')+'</div>';
      }).join("")||"<p>No assignments.</p>";
      if(!navigator.onLine)document.getElementById("teacherList").querySelectorAll("[data-remove-assignment]").forEach(b=>b.disabled=true);
      document.getElementById("teacherList").querySelectorAll("[data-remove-assignment]").forEach(button=>button.addEventListener("click",()=>removeTeacherAssignment(button.dataset.removeAssignment)));
    }
    await loadAssignments();return;
  }

  if(moduleName==="Year-end Cleanup"){
    if(!hasRole("principal")){content.textContent="Aapko permission nahi hai.";return;}
    content.innerHTML='<h2>Year-end Selective Data Cleanup</h2><div class="cleanup-warning">Download the full Excel backup for this session first. Only selected records will be deleted. Student profiles, parent records, child links, classes, and login accounts will not be deleted by this tool.</div><label>Academic Session</label><select id="cleanupYearSelect"><option value="">Loading sessions...</option></select><button id="loadYearCleanup">Preview Records</button><div id="yearCleanupRows"></div><button id="runYearCleanup" disabled>Delete Selected Records</button><p id="yearCleanupStatus"></p>';
    const yr=await sb.from("academic_years").select("id,name").order("start_date",{ascending:false});if(yr.error)throw yr.error;
    document.getElementById("cleanupYearSelect").innerHTML='<option value="">Select session</option>'+(yr.data||[]).map(y=>'<option value="'+safe(y.id)+'">'+safe(y.name)+'</option>').join("");
    document.getElementById("loadYearCleanup").addEventListener("click",loadYearCleanup);
    document.getElementById("runYearCleanup").addEventListener("click",runYearCleanup);
    async function fetchAllCleanupRows(queryFactory) {
      const all = [];
      const pageSize = 1000;
      let start = 0;
      while (true) {
        const { data, error } = await queryFactory().range(start, start + pageSize - 1);
        if (error) throw error;
        const rows = data || [];
        all.push(...rows);
        if (rows.length < pageSize) break;
        start += pageSize;
      }
      return all;
    }
    async function loadYearCleanup(){
      const yearId=document.getElementById("cleanupYearSelect").value,box=document.getElementById("yearCleanupRows"),del=document.getElementById("runYearCleanup");
      del.disabled=true;if(!yearId){box.textContent="Session select karein.";return;}box.textContent="Records load ho rahe hain...";
      try{
        const classes=await sb.from("classes").select("id,class_name,section").eq("academic_year_id",yearId);if(classes.error)throw classes.error;
        const classIds=(classes.data||[]).map(c=>c.id),classMap=new Map((classes.data||[]).map(c=>[c.id,c.class_name+" "+(c.section||"")]));
        const specs=[
          {key:"attendance",label:"Attendance",query:()=>sb.from("attendance").select("id,attendance_date,status,student_id,class_id,students(full_name)").in("class_id",classIds).order("attendance_date",{ascending:false})},
          {key:"homework",label:"Homework",query:()=>sb.from("homework").select("id,title,subject,class_id,created_at").in("class_id",classIds).order("created_at",{ascending:false})},
          {key:"fee_records",label:"Fee Records (payments will also be deleted)",query:()=>sb.from("fee_records").select("id,fee_title,amount,student_id,students(full_name)").eq("academic_year_id",yearId)},
          {key:"results",label:"Examination Results",query:()=>sb.from("results").select("id,exam_name,subject,marks_obtained,student_id,students(full_name)").eq("academic_year_id",yearId)},
          {key:"timetable",label:"Timetable",query:()=>sb.from("timetable").select("id,day_of_week,subject,class_id").in("class_id",classIds)},
          {key:"teacher_assignments",label:"Teacher Class Assignments",query:()=>sb.from("teacher_assignments").select("id,teacher_user_id,class_id").in("class_id",classIds)}
        ];
        let html="",total=0;
        for(const spec of specs){
          if(spec.key!=="fee_records"&&!classIds.length)continue;
          const rows=await fetchAllCleanupRows(spec.query);total+=rows.length;
          html+='<section class="panel"><h3>'+spec.label+' ('+rows.length+')</h3>';
          html+=rows.map(x=>{
            const label=spec.key==="attendance"?(x.students?.full_name||"Student")+" · "+x.attendance_date+" · "+x.status:
              spec.key==="homework"?x.title+" · "+x.subject+" · "+(classMap.get(x.class_id)||""):
              spec.key==="fee_records"?(x.students?.full_name||"Student")+" · "+x.fee_title+" · "+formatAmount(x.amount):
              spec.key==="results"?(x.students?.full_name||"Student")+" · "+x.exam_name+" · "+x.subject:
              spec.key==="timetable"?x.day_of_week+" · "+x.subject+" · "+(classMap.get(x.class_id)||""):
              (classMap.get(x.class_id)||"")+" · Teacher assignment";
            return '<label class="class-row"><input type="checkbox" class="year-clean-item" data-kind="'+spec.key+'" value="'+safe(x.id)+'"> '+safe(label)+'</label>';
          }).join("");
          html+=rows.length?"":'<p class="muted">No records.</p>';
          html+='</section>';
        }
        box.innerHTML='<p>Total available records: '+total+'. Sirf tick kiye gaye records delete honge.</p>'+html;
        del.disabled=total===0;
        document.getElementById("yearCleanupStatus").textContent="Preview ready. Backup log ke bina database deletion allow nahi karega.";
      }catch(e){box.textContent="Preview failed: "+getErrorMessage(e);}
    }
    async function runYearCleanup(){
      const yearId=document.getElementById("cleanupYearSelect").value,chosen=[...document.querySelectorAll(".year-clean-item:checked")];
      if(!yearId||!chosen.length){msg("yearCleanupStatus","Delete karne ke liye records select karein.",true);return;}
      const records={attendance:[],homework:[],fee_records:[],results:[],timetable:[],teacher_assignments:[]};
      chosen.forEach(x=>records[x.dataset.kind].push(x.value));
      if(!confirm("Selected records permanently delete honge; fee payments bhi delete honge. Profiles, parent records aur classes safe rahenge. Confirm karein."))return;
      const button=document.getElementById("runYearCleanup");button.disabled=true;
      try{const {data,error}=await sb.rpc("cleanup_academic_year_records",{p_academic_year_id:yearId,p_records:records});if(error)throw error;document.getElementById("yearCleanupStatus").textContent="Cleanup complete: "+JSON.stringify(data);await loadYearCleanup();}
      catch(e){msg("yearCleanupStatus","Cleanup failed: "+getErrorMessage(e),true);}
      finally{button.disabled=false;}
    }
    return;
  }

  if(moduleName==="Parent Mobile Logins"){
    if(!hasRole("principal")){content.textContent="Aapko permission nahi hai.";return;}
    content.innerHTML='<h2>Parent Mobile Login Management</h2>'+
      '<div class="panel"><h3>Search Parent by Mobile Number</h3><p>Mobile number daal kar Search karein. Is number se linked sabhi bachche ek saath dikhenge.</p><label>Parent Mobile Number</label><input id="parentChildrenSearchPhone" type="tel" inputmode="numeric" placeholder="10 digit mobile number"><button type="button" id="searchParentChildrenButton">Search</button><p id="searchParentChildrenStatus"></p><div id="searchParentChildrenResults"></div></div>'+
      '<div class="panel"><h3>Create Parent Login</h3><p>Mobile number hi Parent ki Login ID hogi. Naye number par password generate hoga; wahi number dobara dene par existing login mein bachche judenge aur password nahi badlega.</p>'+
      '<label>Parent Name</label><input id="parentLoginName" placeholder="Parent name">'+
      '<label>Parent Mobile Number (Login ID)</label><input id="parentLoginPhone" type="tel" placeholder="Father ya Mother ka 10 digit number">'+
      '<label>Yeh number kiska hai?</label><select id="parentLoginRelation"><option value="Father">Father</option><option value="Mother">Mother</option><option value="Guardian">Guardian</option><option value="Parent">Parent / Common Number</option></select>'+
      '<p class="muted">Father ya Mother mein se jis number se login banana hai, woh daalein. System dono fields (Father Mobile aur Mother Mobile) mein is number ko dhoondhega. Number na ho to bhi manually bachche select kar sakte hain.</p>'+
      '<div id="parentLoginLinkedChildren" class="panel muted">Mobile number daalne par jin bachchon ke Father ya Mother mobile mein yeh number saved hai, woh sab yahan dikhenge.</div>'+
      '<label id="parentLoginStudentLabel">Select Child / Children</label><select id="parentLoginStudents" multiple size="8" style="min-height:170px"></select>'+
      '<p class="muted">Ek se zyada bachche select karne ke liye Ctrl (ya Chromebook par Ctrl) daba kar select karein.</p>'+
      '<button type="button" id="createParentLoginButton">Create / Update Parent Login</button><p id="parentLoginStatus"></p><div id="parentLoginResult"></div></div>'+
      '<div class="panel"><h3>Registered Parent Mobile Logins</h3><div id="parentLoginDirectory">Loading...</div></div>'+
      '<div class="panel"><h3>Reset Parent Password</h3><p>Registered mobile number par naya temporary password banega. Purana password retrieve nahi kiya ja sakta.</p><label>Parent Mobile Number</label><input id="resetFamilyPhone" type="tel" placeholder="10 digit mobile number"><button id="resetFamilyButton">Generate New Password</button><p id="resetFamilyMessage"></p><div id="resetFamilyResult"></div></div>';
    const studentSelect=document.getElementById("parentLoginStudents");
    const linkedChildrenBox=document.getElementById("parentLoginLinkedChildren");
    const studentLabel=document.getElementById("parentLoginStudentLabel");
    const studentResult=await sb.from("students").select("id,full_name,admission_number,father_phone,mother_phone,classes(class_name,section)").order("full_name");
    if(studentResult.error)throw studentResult.error;
    const allParentLoginStudents=studentResult.data||[];
    const studentOption=s=>'<option value="'+safe(s.id)+'">'+safe(s.full_name)+' · '+safe(s.admission_number||"")+' · '+safe(s.classes?.class_name||"")+' '+safe(s.classes?.section||"")+'</option>';
    studentSelect.innerHTML='<option disabled>Enter mobile number first</option>';
    async function lookupParentLoginPhone(){
      const phone=document.getElementById("parentLoginPhone").value.trim();
      const normalized=normalizePhone(phone);
      studentSelect.innerHTML="";
      linkedChildrenBox.textContent="Father aur Mother ke mobile numbers mein search ho raha hai...";
      if(!normalized){
        linkedChildrenBox.textContent="Valid mobile number daalne par Father ya Mother ke number se linked saare bachche dikhenge.";
        studentSelect.innerHTML='<option disabled>Enter mobile number first</option>';
        studentLabel.textContent="Select Child / Children";
        document.getElementById("parentLoginName").readOnly=false;
        return;
      }
      try{
        const key=normalized.slice(-10);
        const phoneMatches=allParentLoginStudents.filter(student=>
          normalizePhone(student.father_phone)?.slice(-10)===key ||
          normalizePhone(student.mother_phone)?.slice(-10)===key
        );
        const {data,error}=await sb.from("parents").select("id,full_name,phone,parent_students(student_id,students(id,full_name,admission_number,classes(class_name,section)))");
        if(error)throw error;
        const parentMatches=(data||[]).filter(p=>normalizePhone(p.phone)?.slice(-10)===key);
        if(parentMatches.length>1)throw new Error("Is mobile number par multiple Parent records mile.");
        const parent=parentMatches[0];
        if(parent){
          document.getElementById("parentLoginName").value=parent.full_name||"";
          document.getElementById("parentLoginName").readOnly=true;
        }else{
          document.getElementById("parentLoginName").readOnly=false;
        }
        const linked=(parent?.parent_students||[]).map(link=>link.students).filter(Boolean);
        const unique=new Map();
        [...linked,...phoneMatches].forEach(student=>unique.set(student.id,student));
        const children=[...unique.values()].sort((x,y)=>String(x.full_name||"").localeCompare(String(y.full_name||"")));
        if(children.length){
          const sourceText=phoneMatches.length
            ? "Father/Mother mobile match se "+phoneMatches.length+" bachche mile"
            : "Is Parent Login se pehle se linked bachche";
          linkedChildrenBox.innerHTML='<b>'+sourceText+' (total '+children.length+'):</b><ul>'+
            children.map(student=>'<li>'+safe(student.full_name)+' · Admission: '+safe(student.admission_number||"")+' · '+safe(student.classes?.class_name||"")+' '+safe(student.classes?.section||"")+'</li>').join("")+
            '</ul><p class="muted">Sabhi matching bachche neeche select hain. Zarurat ho to selection badal sakte hain.</p>';
          studentLabel.textContent="Is mobile number se mile bachche";
          studentSelect.innerHTML=children.map(studentOption).join("");
          Array.from(studentSelect.options).forEach(option=>option.selected=true);
        }else{
          linkedChildrenBox.textContent="Yeh number kisi student ke Father/Mother mobile mein saved nahi mila. Neeche se bachche manually select kar sakte hain.";
          studentLabel.textContent="Manually Select Child / Children";
          studentSelect.innerHTML=allParentLoginStudents.map(studentOption).join("")||'<option disabled>No students found</option>';
        }
      }catch(error){
        linkedChildrenBox.textContent="Mobile number lookup failed: "+getErrorMessage(error);
        studentSelect.innerHTML="";
      }
    }
    document.getElementById("parentLoginPhone").addEventListener("blur",lookupParentLoginPhone);
    document.getElementById("parentLoginPhone").addEventListener("change",lookupParentLoginPhone);
    document.getElementById("searchParentChildrenButton").addEventListener("click",async()=>{
      const phone=document.getElementById("parentChildrenSearchPhone").value.trim();
      const status=document.getElementById("searchParentChildrenStatus");
      const results=document.getElementById("searchParentChildrenResults");
      const button=document.getElementById("searchParentChildrenButton");
      results.innerHTML="";
      const normalized=normalizePhone(phone);
      if(!normalized){status.textContent="Valid 10 digit mobile number daalein.";return;}
      const key=normalized.slice(-10);
      button.disabled=true;status.textContent="Search ho raha hai...";
      try{
        // Keep parent lookup independent of nested PostgREST relationships.
        // This avoids a relationship/schema-cache error from blocking the whole search.
        const {data:parentRows,error:parentError}=await sb.from("parents").select("id,full_name,phone");
        if(parentError)throw parentError;
        const parentMatches=(parentRows||[]).filter(p=>normalizePhone(p.phone)?.slice(-10)===key);
        let parentChildren=[];
        if(parentMatches.length){
          const parentIds=parentMatches.map(p=>p.id);
          const {data:links,error:linksError}=await sb.from("parent_students").select("parent_id,student_id").in("parent_id",parentIds);
          if(linksError)throw linksError;
          const studentsById=new Map(allParentLoginStudents.map(student=>[student.id,student]));
          parentChildren=(links||[]).map(link=>studentsById.get(link.student_id)).filter(Boolean);
        }
        const phoneChildren=allParentLoginStudents.filter(student=>
          normalizePhone(student.father_phone)?.slice(-10)===key ||
          normalizePhone(student.mother_phone)?.slice(-10)===key
        );
        const unique=new Map();
        [...parentChildren,...phoneChildren].forEach(student=>unique.set(student.id,student));
        const children=[...unique.values()].sort((a,b)=>String(a.full_name||"").localeCompare(String(b.full_name||"")));
        const parentNames=parentMatches.map(p=>safe(p.full_name)).filter(Boolean);
        if(!children.length){
          status.textContent="Is number se koi linked bachcha nahi mila.";
          results.innerHTML='<p class="muted">Parent login link aur Father/Mother mobile dono jagah search kiya gaya.</p>';
          return;
        }
        status.textContent="Total "+children.length+" bachche mile.";
        results.innerHTML=(parentNames.length?'<p><b>Parent account:</b> '+parentNames.join(", ")+'</p>':'')+
          '<div class="class-row"><b>Mobile: '+safe(phone)+'</b><ol>'+
          children.map(student=>'<li style="margin:8px 0"><button type="button" class="parent-search-student-link" data-student-id="'+safe(student.id)+'">'+safe(student.full_name)+'</button> · Admission: '+safe(student.admission_number||"")+' · '+safe(student.classes?.class_name||"")+' '+safe(student.classes?.section||"")+
          '<div id="parentSearchProfile-'+safe(student.id)+'" class="parent-search-student-profile"></div></li>').join("")+
          '</ol></div><p class="muted">Kisi bhi bachche ke naam par click karein. Uski poori profile yahin khulegi; doosre bachchon ki profile bhi saath khuli reh sakti hai.</p>';
        results.querySelectorAll(".parent-search-student-link").forEach(link=>{
          link.addEventListener("click",async()=>{
            const studentId=link.dataset.studentId;
            const profileBox=document.getElementById("parentSearchProfile-"+studentId);
            if(!profileBox)return;
            if(profileBox.dataset.loaded==="true"){
              profileBox.hidden=!profileBox.hidden;
              return;
            }
            profileBox.hidden=false;
            await showCompleteStudentProfile(studentId,profileBox.id);
            profileBox.dataset.loaded="true";
          });
        });
      }catch(error){status.textContent="Search failed: "+getErrorMessage(error);}
      finally{button.disabled=false;}
    });
    document.getElementById("parentChildrenSearchPhone").addEventListener("keydown",event=>{
      if(event.key==="Enter")document.getElementById("searchParentChildrenButton").click();
    });
    async function loadParentLoginDirectory(){
      const box=document.getElementById("parentLoginDirectory");
      const {data,error}=await sb.from("parents").select("id,full_name,phone,parent_students(id,student_id,students(full_name,admission_number,classes(class_name,section)))").order("full_name");
      if(error)throw error;
      box.innerHTML=(data||[]).map(p=>{
        const children=(p.parent_students||[]).map(link=>'<div class="class-row"><span>'+safe(link.students?.full_name||"Student")+' · '+safe(link.students?.admission_number||"")+' · '+safe(link.students?.classes?.class_name||"")+' '+safe(link.students?.classes?.section||"")+'</span> <button type="button" data-unlink="'+safe(link.id)+'">Unlink</button></div>').join("");
        return '<div class="class-row"><b>'+safe(p.full_name)+'</b><p>Login ID (Mobile): '+safe(p.phone||"Not provided")+'</p><p>Children linked: '+(p.parent_students||[]).length+'</p>'+(children||'<p class="muted">No child linked.</p>')+'</div>';
      }).join("")||"<p>No Parent mobile logins created yet.</p>";
      box.querySelectorAll("[data-unlink]").forEach(button=>button.addEventListener("click",()=>removeFamilyStudentLink(button.dataset.unlink)));
    }
    await loadParentLoginDirectory();
    document.getElementById("createParentLoginButton").addEventListener("click",async()=>{
      const full_name=document.getElementById("parentLoginName").value.trim();
      const phone=document.getElementById("parentLoginPhone").value.trim();
      const relation=document.getElementById("parentLoginRelation").value;
      const student_ids=Array.from(studentSelect.selectedOptions).map(o=>o.value);
      const status=document.getElementById("parentLoginStatus"),result=document.getElementById("parentLoginResult"),button=document.getElementById("createParentLoginButton");
      result.innerHTML="";
      if(!full_name||!normalizePhone(phone)||!student_ids.length){status.textContent="Parent name, valid 10 digit mobile number aur kam se kam ek student select karein.";return;}
      if(!confirm("Is mobile number ko Parent ki Login ID bana kar selected students link karne hain? Agar number pehle se registered hai to wahi password rahega."))return;
      button.disabled=true;status.textContent="Parent login process ho raha hai...";
      try{
        const {data,error}=await sb.functions.invoke("create-user-account",{body:{full_name,phone,student_ids,relation}});
        if(error)throw error;
        if(!data?.success)throw new Error(data?.error||"Parent login create/update nahi hua.");
        if(data.existing_account){
          result.innerHTML='<div class="panel"><h3 class="success">Existing Parent Login Updated</h3><p><b>Login ID:</b> '+safe(data.login_mobile)+'</p><p><b>Total children:</b> '+safe(data.student_count)+'</p><p><b>Newly linked:</b> '+safe(data.added_count)+'</p><p>Isi mobile number aur pehle se diye gaye password se login hoga. Naya password nahi bana.</p></div>';
        }else{
          result.innerHTML='<div class="panel"><h3 class="success">Parent Login Created</h3><p><b>Login ID (Mobile):</b> '+safe(data.login_mobile)+'</p><p><b>Initial Password:</b></p><input id="newFamilyPassword" readonly value="'+safe(data.password)+'"><button type="button" onclick="copyFamilyPassword()">Copy Password</button><p class="muted">Password abhi Parent ko securely share karein. Yeh database mein plaintext save nahi hota aur dobara retrieve nahi kiya ja sakta.</p></div>';
        }
        status.textContent="Done.";
        await loadParentLoginDirectory();
      }catch(e){status.textContent="Error: "+getErrorMessage(e);}
      finally{button.disabled=false;}
    });
    document.getElementById("resetFamilyButton").addEventListener("click",async()=>{
      const phone=document.getElementById("resetFamilyPhone").value.trim();
      const status=document.getElementById("resetFamilyMessage"),result=document.getElementById("resetFamilyResult"),button=document.getElementById("resetFamilyButton");
      if(!normalizePhone(phone)){status.textContent="Valid 10 digit mobile number bharein.";return;}
      if(!confirm("Is mobile number ka password reset karna hai? Naya password purane password ko replace karega."))return;
      button.disabled=true;status.textContent="Secure password reset ho raha hai...";result.innerHTML="";
      try{
        const {data,error}=await sb.functions.invoke("reset-family-password",{body:{phone}});
        if(error)throw error;
        if(!data?.success)throw new Error(data?.error||"Password reset nahi hua.");
        result.innerHTML='<div class="panel"><h3 class="success">Password Reset Successfully</h3><p><b>Login ID (Mobile):</b> '+safe(data.login_mobile)+'</p><label>New Temporary Password (shown once)</label><input id="resetFamilyNewPassword" readonly value="'+safe(data.password)+'"><button type="button" onclick="copyResetFamilyPassword()">Copy Password</button><p class="muted">Password securely Parent ko share karein. Database mein plaintext save nahi hota.</p></div>';
        status.textContent="Reset complete.";
      }catch(e){status.textContent="Reset failed: "+getErrorMessage(e);}
      finally{button.disabled=false;}
    });
    return;
  }

  if(moduleName==="Student Promotion"){
    if(!hasRole("principal")){content.textContent="Aapko permission nahi hai.";return;}
    content.innerHTML='<h2>Student Promotion</h2><div class="panel"><p>Purane session ke bachchon ko naye active session ki class mein promote karein. Only selected students will be promoted. Students who have left, are inactive, transferred, or graduated will be excluded automatically. Previous session class-history records will be preserved.</p><label>Previous Academic Session</label><select id="promotionSourceYear"><option value="">Loading sessions...</option></select><label>New Session Class</label><select id="promotionTargetClass"><option value="">Loading active session classes...</option></select><p id="promotionInfo" class="muted"></p><div id="promotionStudentList">Pehle session aur target class select karein.</div><button id="promoteSelectedStudents" disabled>Promote Selected Students</button><p id="promotionStatus"></p></div>';
    const [yr,active]=await Promise.all([
      sb.from("academic_years").select("id,name,is_active").order("start_date",{ascending:false}),
      getActiveAcademicYear()
    ]);
    if(yr.error)throw yr.error;
    if(!active)throw new Error("Pehle naya Academic Session create karke Active karein.");
    const years=(yr.data||[]).filter(y=>!y.is_active);
    document.getElementById("promotionSourceYear").innerHTML='<option value="">Select previous session</option>'+years.map(y=>'<option value="'+safe(y.id)+'">'+safe(y.name)+'</option>').join("");
    const cls=await sb.from("classes").select("id,class_name,section").eq("academic_year_id",active.id).eq("is_active",true).order("class_name");
    if(cls.error)throw cls.error;
    document.getElementById("promotionTargetClass").innerHTML='<option value="">Select new session class</option>'+(cls.data||[]).map(c=>'<option value="'+safe(c.id)+'">'+safe(c.class_name)+' '+safe(c.section||"")+'</option>').join("");
    const source=document.getElementById("promotionSourceYear"),target=document.getElementById("promotionTargetClass"),list=document.getElementById("promotionStudentList"),go=document.getElementById("promoteSelectedStudents");
    async function loadPromotionStudents(){
      go.disabled=true;list.textContent="Loading previous session students...";
      if(!source.value||!target.value){list.textContent="Previous session aur new class dono select karein.";return;}
      const q=await sb.from("student_enrollments").select("student_id,enrollment_status,students!inner(id,full_name,admission_number,status),classes!inner(class_name,section,academic_year_id)").eq("academic_year_id",source.value).eq("enrollment_status","active").order("created_at");
      if(q.error){list.textContent=getErrorMessage(q.error);return;}
      const rows=(q.data||[]).filter(enrollment=>!["left","inactive","transferred","graduated"].includes(String(enrollment.students?.status||"").toLowerCase())).map(enrollment=>({...enrollment.students,classes:enrollment.classes}));
      if(!rows.length){list.innerHTML="<p>Is session mein promote karne ke liye koi active student nahi mila.</p>";return;}
      list.innerHTML='<div class="class-row"><label><input type="checkbox" id="promotionSelectAll"> Select all eligible students</label><b>'+rows.length+' eligible students</b></div>'+rows.map(st=>'<div class="class-row"><label><input type="checkbox" class="promotion-student" value="'+safe(st.id)+'"> <b>'+safe(st.full_name)+'</b> · '+safe(st.admission_number||"")+' · '+safe(st.classes?.class_name||"")+' '+safe(st.classes?.section||"")+'</label></div>').join("");
      document.getElementById("promotionSelectAll").addEventListener("change",e=>{list.querySelectorAll(".promotion-student").forEach(c=>c.checked=e.target.checked);go.disabled=!list.querySelector(".promotion-student:checked");});
      list.querySelectorAll(".promotion-student").forEach(c=>c.addEventListener("change",()=>{go.disabled=!list.querySelector(".promotion-student:checked");}));
      document.getElementById("promotionInfo").textContent="Target: "+(cls.data||[]).find(c=>c.id===target.value)?.class_name+" "+((cls.data||[]).find(c=>c.id===target.value)?.section||"")+" · Active session: "+active.name;
    }
    source.addEventListener("change",loadPromotionStudents);target.addEventListener("change",loadPromotionStudents);
    go.addEventListener("click",async()=>{
      const ids=[...list.querySelectorAll(".promotion-student:checked")].map(c=>c.value);
      if(!ids.length)return;
      if(!confirm(ids.length+" selected students ko new session ki selected class mein promote karein? Purane session ke attendance, results aur fee records preserve rahenge."))return;
      go.disabled=true;document.getElementById("promotionStatus").textContent="Promoting students...";
      try{
        const result=await sb.rpc("principal_promote_students",{p_source_year_id:source.value,p_target_class_id:target.value,p_student_ids:ids});
        if(result.error)throw result.error;
        document.getElementById("promotionStatus").textContent="Complete. Promoted: "+(result.data?.promoted??0)+", skipped: "+(result.data?.skipped??0)+".";
        await loadPromotionStudents();
      }catch(e){document.getElementById("promotionStatus").textContent="Promotion failed: "+getErrorMessage(e);go.disabled=false;}
    });
    return;
  }

  if(moduleName==="Academic Years"){
    if(!hasRole("principal")){content.textContent="Aapko permission nahi hai.";return;}
    content.innerHTML='<h2>Academic Session Management</h2><div class="panel"><h3>Create Session</h3><label>Session Name</label><input id="yearName" placeholder="2027-2028"><label>Start Date</label><input id="yearStart" type="date"><label>End Date</label><input id="yearEnd" type="date"><button type="button" onclick="exportSchoolBackup()">Download Full Excel Backup</button><p class="muted">Export includes school records visible to Principal. Keep this file securely.</p><button id="createYear">Create Session</button><p id="yearMessage"></p></div><div class="panel"><h3>Available Sessions</h3><div id="yearList">Loading...</div></div>';
    document.getElementById("createYear").addEventListener("click",async()=>{const name=document.getElementById("yearName").value.trim(),start_date=document.getElementById("yearStart").value,end_date=document.getElementById("yearEnd").value;if(!name||!start_date||!end_date||end_date<=start_date){msg("yearMessage","Valid session name aur dates bharein.",true);return;}try{const {error}=await sb.from("academic_years").insert({name,start_date,end_date,is_active:false});if(error)throw error;msg("yearMessage","Session create ho gaya. Activate karne ke liye list se select karein.");await loadYears();}catch(e){msg("yearMessage",getErrorMessage(e),true);}});
    async function loadYears(){const r=await sb.from("academic_years").select("id,name,start_date,end_date,is_active").order("start_date",{ascending:false});if(r.error)throw r.error;document.getElementById("yearList").innerHTML=(r.data||[]).map(y=>'<div class="class-row"><b>'+safe(y.name)+'</b><p>'+safe(formatDate(y.start_date))+' – '+safe(formatDate(y.end_date))+'</p><strong>'+(y.is_active?"ACTIVE SESSION":"Inactive")+'</strong>'+(y.is_active?"":' <button onclick="activateAcademicYear(\''+safe(y.id)+'\')">Set Active</button>')+'</div>').join("")||"<p>No sessions.</p>";}
    await loadYears();return;
  }

  const configs={
    "Timetable":{table:"timetable",title:"Class Timetable",select:"day_of_week,subject,start_time,end_time,classes(class_name,section),teacher_user_id",order:"day_of_week"},
  };
  const cfg=configs[moduleName];if(!cfg){content.textContent="Module not available.";return;}
  content.innerHTML='<h2>'+safe(cfg.title)+'</h2><div class="panel" id="genericModuleRows">Loading records...</div>';
  const {data,error}=await sb.from(cfg.table).select(cfg.select).order(cfg.order).limit(200);if(error)throw error;
  document.getElementById("genericModuleRows").innerHTML=(data||[]).map(x=>'<div class="class-row"><b>'+safe(x.day_of_week)+' · '+safe(x.subject)+'</b><p>'+safe(x.classes?.class_name||"")+' '+safe(x.classes?.section||"")+' · '+safe(x.start_time)+' - '+safe(x.end_time)+'</p></div>').join("")||"<p>No timetable entries.</p>";
}

async function removeFamilyStudentLink(linkId) {
  if (!hasRole("principal") || !confirm("Is Parent login se sirf student ka link hatana hai? Student aur mobile login delete nahi honge.")) return;
  const { error } = await sb.from("parent_students").delete().eq("id", linkId);
  if (error) { alert("Unlink failed: " + getErrorMessage(error)); return; }
  await openModule("Parent Mobile Logins");
}

async function editTeacherAccount(userId, currentName, currentPhone) {
  if (!hasRole("principal")) return;
  const full_name = prompt("Teacher ka naya naam:", currentName || "");
  if (full_name === null) return;
  const phone = prompt("Teacher ka naya mobile / Login ID:", currentPhone || "");
  if (phone === null) return;
  if (!full_name.trim() || !normalizePhone(phone)) {
    alert("Teacher ka naam aur sahi 10 digit Indian mobile number bharein.");
    return;
  }
  if (!confirm("Teacher ka naam aur login mobile update karna hai? Teacher ko naye mobile number se login karna hoga.")) return;
  try {
    const { data, error } = await sb.functions.invoke("update-teacher-account", {
      body: { user_id: userId, full_name: full_name.trim(), phone: phone.trim() }
    });
    if (error) throw error;
    if (!data?.success) throw new Error(data?.error || "Teacher details update nahi hui.");
    alert("Teacher details aur login mobile update ho gaya.");
    await openModule("Teachers");
  } catch (error) {
    alert("Teacher update failed: " + getErrorMessage(error));
  }
}

async function setTeacherNoticePermission(userId, enabled) {
  if (!hasRole("principal")) return;
  const status = document.getElementById("teacherPermissionStatus");
  if (status) status.textContent = "Permission update ho rahi hai...";
  try {
    const { data, error } = await sb.functions.invoke("set-teacher-notice-permission", {
      body: { teacher_user_id: userId, can_publish: !!enabled }
    });
    if (error) throw error;
    if (!data?.success) throw new Error(data?.error || "Permission update nahi hui.");
    const checkbox = document.querySelector('[data-teacher-permission="' + userId + '"]');
    const stateLabel = checkbox?.closest("label")?.querySelector("small");
    if (stateLabel) stateLabel.textContent = enabled ? "Allowed" : "Not allowed";
    if (status) {
      status.textContent = enabled
        ? "Teacher ko notice publish permission mil gayi."
        : "Teacher ki notice publish permission band kar di gayi.";
      status.style.color = "#15803d";
    }
  } catch (error) {
    if (status) {
      status.textContent = "Permission update failed: " + getErrorMessage(error);
      status.style.color = "#b91c1c";
    }
    const checkbox = document.querySelector('[data-teacher-permission="' + userId + '"]');
    if (checkbox) checkbox.checked = !enabled;
  }
}

async function removeTeacherAssignment(id) {
  if(!hasRole("principal")||!confirm("Teacher assignment remove karna hai?"))return;
  const {error}=await sb.from("teacher_assignments").delete().eq("id",id);
  if(error){alert(getErrorMessage(error));return;}await openModule("Teachers");
}

async function activateAcademicYear(id) {
  if(!hasRole("principal")||!confirm("Is session ko active karein? Existing session deactivate ho jayega."))return;
  const {error}=await sb.rpc("set_active_academic_year",{p_year_id:id});
  if(error){alert(getErrorMessage(error));return;}
  await getActiveAcademicYear();await openModule("Academic Years");
}


async function exportSchoolBackup() {
  if (!hasRole("principal")) { alert("Only Principal can export school data."); return; }
  if (!window.XLSX) { alert("Excel export library load nahi hui. Page refresh karke retry karein."); return; }
  if (!confirm("Full school backup Excel mein download karein? Ismein students, parents, contact details, attendance, fees aur school records honge. File ko secure rakhein.")) return;
  const button = [...document.querySelectorAll("button")].find(b => b.getAttribute("onclick") === "exportSchoolBackup()");
  if (button) { button.disabled = true; button.textContent = "Preparing Excel Backup..."; }
  const tables = ["academic_years","classes","students","student_enrollments","profiles","parents","parent_students","teacher_assignments","attendance","homework","class_fee_schedules","class_admission_fee_schedules","student_admission_fee_overrides","student_fee_discounts","fee_records","fee_payments","fee_receipts","student_fee_credits","results","timetable","notices","activity_logs","school_backup_logs"];
  try {
    const { data: backupYears, error: yearsError } = await sb.from("academic_years").select("id,name").order("start_date", { ascending: false });
    if (yearsError) throw yearsError;
    if (!backupYears?.length) throw new Error("Academic sessions nahi mile.");
    const recordCounts = {};
    const workbook = XLSX.utils.book_new();
    for (const table of tables) {
      let all = [], start = 0, pageSize = 1000;
      while (true) {
        const { data, error } = await sb.from(table).select("*").range(start, start + pageSize - 1);
        if (error) throw new Error(table + ": " + error.message);
        const rows = data || [];
        all = all.concat(rows);
        if (rows.length < pageSize) break;
        start += pageSize;
      }
      recordCounts[table] = all.length;
      const sheet = XLSX.utils.json_to_sheet(all.length ? all : [{ info: "No records" }]);
      XLSX.utils.book_append_sheet(workbook, sheet, table.slice(0,31));
    }
    const stamp = new Date().toISOString().slice(0,10);
    const fileName = "JL_Public_School_Full_Backup_" + stamp + ".xlsx";
    XLSX.writeFile(workbook, fileName);
    // Only create the cleanup authorization log after the Principal confirms
    // that the downloaded workbook is present in the device's Downloads folder.
    if (!confirm("Excel download start ho gaya. Kya aapne Downloads folder mein file dekh kar verify kar li hai? OK karne par hi session cleanup ke liye backup log banega.")) {
      alert("Backup log nahi bana. Isliye purane session ka data delete karna abhi blocked rahega.");
      return;
    }
    // This workbook contains the complete school dataset, so register it against
    // every academic session. The cleanup RPC still checks the selected session's
    // own backup log before allowing any deletion.
    for (const year of backupYears) {
      const { error: logError } = await sb.rpc("log_school_backup", {
        p_academic_year_id: year.id,
        p_file_name: fileName,
        p_record_counts: recordCounts
      });
      if (logError) throw new Error("Excel file bani, lekin " + year.name + " ka backup log save nahi hua; cleanup blocked rahega. " + logError.message);
    }
    alert("Full Excel backup generate ho gaya aur sabhi academic sessions ke liye log ho gaya. File ko apne device par secure rakhein.");
  } catch (e) {
    alert("Excel backup failed: " + getErrorMessage(e));
  } finally {
    if (button) { button.disabled = false; button.textContent = "Download Full Excel Backup"; }
  }
}

// GLOBAL FUNCTIONS

window.showSuperAdminLogin = showSuperAdminLogin;
window.openSuperAdminData = openSuperAdminData;
window.login = login;
window.installSchoolApp = installSchoolApp;
window.logout = logout;
window.changeLoginType = changeLoginType;
window.openModule = openModule;
window.toggleClass = toggleClass;
window.previewHomeworkCleanup = previewHomeworkCleanup;
window.confirmHomeworkCleanup = confirmHomeworkCleanup;
window.createFamilyAccount = createFamilyAccount;
window.copyFamilyPassword = copyFamilyPassword;
window.copyTeacherTempPassword = copyTeacherTempPassword;
window.copyResetFamilyPassword = copyResetFamilyPassword;
window.removeTeacherAssignment = removeTeacherAssignment;
window.setTeacherNoticePermission = setTeacherNoticePermission;
window.removeFamilyStudentLink = removeFamilyStudentLink;
window.markStudentLeft = markStudentLeft;
window.activateAcademicYear = activateAcademicYear;
window.exportSchoolBackup = exportSchoolBackup;
window.selectChild = selectChild;
window.loadChildRecords = loadChildRecords;
window.togglePortalSidebar = togglePortalSidebar;
window.showPortalHome = showPortalHome;
window.showCompleteStudentProfile = showCompleteStudentProfile;
window.editStudentProfile = editStudentProfile;

// START

if (!window.__jlpsPortalBackInstalled) {
  window.__jlpsPortalBackInstalled = true;
  window.addEventListener("popstate", event => {
    if (!currentProfile) return;
    if (event.state?.jlpsPortal && event.state?.jlpsModule) openModule(event.state.jlpsModule, true);
    else if (event.state?.jlpsPortal && event.state?.jlpsHome) showPortalHome(true);
    else {
      window.history.pushState({ jlpsPortal: true, jlpsHome: true }, "", window.location.pathname + window.location.search);
      showPortalHome();
    }
  });
}

initializePortalLanguages();
changeLoginType();
initializePWA();
if (new URLSearchParams(window.location.search).get("portal") === "superadmin") showSuperAdminLogin();
sb.auth.onAuthStateChange((event) => { if (event === "PASSWORD_RECOVERY") showSuperAdminNewPasswordForm(); });
checkSession();
