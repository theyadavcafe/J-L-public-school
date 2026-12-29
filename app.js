
// J L PUBLIC SCHOOL - Integrated Portal Release 4
// Student Complete Profile + Safer Record Loading + Blue & White Dashboard

const sb = window.supabase.createClient(
  window.SUPABASE_URL,
  window.SUPABASE_PUBLISHABLE_KEY,
  { auth: { autoRefreshToken: true, persistSession: true } }
);
window.JLPSOffline?.init(sb);

/* J L PUBLIC SCHOOL branded replacement for browser alert popups */
(() => {
  const messageQueue = [];
  let showingMessage = false;
  function showNextSchoolMessage() {
    if (showingMessage || !messageQueue.length) return;
    showingMessage = true;
    const message = messageQueue.shift();
    const overlay = document.createElement("div");
    overlay.className = "jlps-dialog-overlay";
    overlay.innerHTML = '<section class="jlps-dialog" role="alertdialog" aria-modal="true" aria-labelledby="jlpsDialogTitle" aria-describedby="jlpsDialogMessage"><div class="jlps-dialog-brand"><span class="jlps-dialog-logo">JL</span><div><strong id="jlpsDialogTitle">J L PUBLIC SCHOOL</strong><small>School Management Portal</small></div></div><div class="jlps-dialog-message" id="jlpsDialogMessage"></div><div class="jlps-dialog-actions"><button type="button" class="jlps-dialog-ok">OK</button></div></section>';
    overlay.querySelector(".jlps-dialog-message").textContent = String(message ?? "");
    document.body.appendChild(overlay);
    const button = overlay.querySelector(".jlps-dialog-ok");
    const close = () => {
      overlay.remove();
      showingMessage = false;
      showNextSchoolMessage();
    };
    button.addEventListener("click", close, { once: true });
    overlay.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === "Escape") { event.preventDefault(); close(); }
    });
    button.focus();
  }
  window.alert = message => {
    messageQueue.push(message);
    showNextSchoolMessage();
  };
})();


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
    "Select Login Type":"Login type chunein","Parent":"Abhibhavak","Teacher":"Teacher","Principal":"Principal",
    "Password":"Password","Enter password":"Enter password","Contact Us":"Humse sampark karein","View School Location":"School location dekhein",
    "Students":"Students","Teachers":"Teachers","Classes":"Classes","Attendance":"Hazri","Homework":"Home Work",
    "Homework Cleanup":"Homework saaf karein","Results":"Result","Timetable":"Time Table","Notices":"Notices",
    "Academic Years":"Academic Session","Parent Mobile Logins":"Parent Mobile Login","Year-end Cleanup":"Session end safai",
    "Student Complete Profile":"Student ki poori jankari","New Student Admission":"Naya Admission","Student Records":"Student Records",
    "Save Student Admission":"Admission save karein","Admission Number *":"Admission Number *","Student Full Name *":"Student poora naam *",
    "Date of Birth":"Janam ki tareekh","Gender":"Gender","Admission Date":"Admission ki tareekh","Class / Section":"Class / Section",
    "Father Details":"Father ki details","Father Name":"Father naam","Father Mobile":"Father mobile","Mother Details":"Mother ki details",
    "Mother Name":"Mother naam","Mother Mobile":"Mother mobile","Guardian Details":"Guardian ki details","Guardian Name":"Guardian naam",
    "Guardian Relation":"Guardian se rishta","Guardian Mobile":"Guardian mobile","Address & Emergency Contact":"Address aur Emergency Contact",
    "Full Address":"Poora address","Emergency Contact Name":"Emergency contact naam","Emergency Contact Mobile":"Emergency contact mobile",
    "Select Class":"Select class","Select Student":"Select student","Not provided":"Di nahi gayi","Not assigned":"Assign nahi hai",
    "Loading...":"Loading...","Loading students...":"Loading students...","Fees":"Fees",
    "Add":"Add","Save":"Save","Cancel":"Cancel","Update":"Update","Delete":"Delete",
    "Edit":"Edit","Search":"Search","Submit":"Submit","Name":"Naam","Mobile":"Mobile",
    "Class":"Class","Section":"Section","Date":"Date","Status":"Status","Amount":"Amount","Payment":"Payment",
    "Total":"Total","Balance":"Baaki","Paid":"Jama","Pending":"Baaki","Present":"Present","Absent":"Absent",
    "Select Gender":"Select gender","Male":"Male","Female":"Female","Other":"Other","Enable Alerts":"Alerts chalu karein",
    "🔔 Enable Alerts":"🔔 Alerts chalu karein","✓ Background Alerts Enabled":"✓ Background alerts chalu hain",
    "Install App":"Install app","📲 Install App":"📲 Install app","Logout":"Logout",
    "Forgot password?":"Forgot password?","View Complete Profile":"View full details"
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
  "Homework Date":"गृहकार्य की तिथि",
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
  "Language / भाषा":"Language chunein","Dashboard":"Dashboard","Open module":"Open module",
  "Academic Session:":"Academic Session:","Academic year:":"Academic year:","Not set":"Not set",
  "Not available":"Not available","Add Homework":"Add homework","Select Date":"Select date",
  "Homework Date":"Homework date","Due Date":"Due date","Subject":"Subject",
  "Description":"Details","Instructions":"Instructions","Save Homework":"Save homework",
  "Publish Homework":"Publish homework","Select Subject":"Select subject","Select Section":"Select section",
  "Select Academic Year":"Select academic session","Choose Class":"Select class","Choose Date":"Select date",
  "No records found.":"No records found.","No students found.":"No students found.",
  "No homework found.":"No homework found.","No classes assigned.":"No classes are assigned.",
  "Assigned Classes":"Assigned Classes","Class In-charge":"Class In-charge","Teacher Details":"Teacher ki details",
  "Create Teacher Account":"Teacher account banayein","Teacher Name":"Teacher naam","Teacher Mobile Number":"Teacher mobile number",
  "Assign Class":"Assign class","Remove Assignment":"Remove assignment","Edit Details":"Edit details",
  "Deactivate":"Deactivate","Reactivate":"Reactivate","View Only":"View only",
  "Fee Records":"Fees records","Fee Payments":"Fees payment","Add Fee":"Add fee",
  "Record Payment":"Record payment","Payment Date":"Payment date","Payment Method":"Payment method",
  "Receipt Number":"Receipt number","Examination":"Exam","Marks":"Marks","Maximum Marks":"Maximum marks",
  "Save Result":"Save result","Add Result":"Add result","Class Timetable":"Class Time Table",
  "Day":"Day","Period":"Period","Start Time":"Start time","End Time":"End time",
  "Add Notice":"Add notice","Notice Title":"Notice title","Notice Message":"Notice message",
  "Publish Notice":"Publish notice","Allow Teacher to Publish Notices":"Teacher ko notice publish karne dein",
  "Confirm":"Confirm","Back":"Back","Refresh":"Refresh","Download":"Download",
  "Save Changes":"Save changes","Student Name":"Student name","Roll Number":"Roll number",
  "Admission Number":"Admission number","Father's Name":"Father naam","Mother's Name":"Mother naam",
  "Phone Number":"Phone number","Address":"Address",
  "One-time Combined Homework":"Ek saath sabhi subjects homework",
  "Homework Date":"Homework date",
  "Due Date (optional)":"Due date (optional)",
  "Publish All Selected Subjects Together":"Selected subjects homework ek saath publish karein",
  "Published Homework":"Published Homework","Homework for Your Children":"Aapke bachchon Homework",
  "Hindi":"Hindi","English":"English","Mathematics":"Maths","Science":"Science","SST":"SST",
  "GK":"GK","GS":"GS","Computer":"Computer","Sanskrit":"Sanskrit",
  "Drawing / Art":"Drawing / Art","Moral Science":"Moral Science","Physical Education":"Physical Education",
  "EVS":"EVS","Urdu":"Urdu","Art & Craft":"Art & Craft",
  "Value Education":"Value Education","Library":"Library",
  "Other Subject":"Other Subject",
  "Enter subject name":"Enter subject name",
  "Weekly Schedule":"Weekly Time Table","Add Period":"Add period",
  "Assigned Teacher (optional)":"Assigned Teacher (optional)",
  "Periods are arranged by day and start time.":"Periods day aur start time ke hisaab se hain.",
  "Monday":"Monday","Tuesday":"Tuesday","Wednesday":"Wednesday","Thursday":"Thursday",
  "Friday":"Friday","Saturday":"Saturday","Sunday":"Sunday",
  "Publishing all selected subjects...":"Sabhi selected subjects homework publish ho raha hai...",
  "Choose a class, tick the subjects that need homework, and enter the work for each. All selected subjects will be published together.":"Select class, jin subjects homework dena hai unhe tick karein aur har subject homework likhein. Sab ek saath publish honge.",
  "Write homework here...":"Enter homework here...",
  "Please select your assigned class first.":"Pehle apni assigned class select karein.",
  "Please select at least one subject.":"Kam se kam ek subject select karein.",
  "Please complete every checked subject or untick it.":"Har selected subject homework likhein ya uska tick hata dein.",
  " homework is empty. Enter the homework or untick that subject.":" homework khaali hai. Homework likhein ya uska tick hata dein.",
  "All selected subjects have been published together.":"Sabhi selected subjects homework ek saath publish ho gaya hai.",
  "Choose a class, tick the subjects that need homework, and enter the work for each. All selected subjects will be published together.":"Select class, jin subjects homework dena hai unhe tick karein aur har subject homework likhein. Sab ek saath publish honge.",
  "Write homework here...":"Enter homework here...",
  "Please select your assigned class first.":"Pehle apni assigned class select karein.",
  "Please select at least one subject.":"Kam se kam ek subject select karein.",
  " homework is empty. Enter the homework or untick that subject.":" homework khaali hai. Homework likhein ya uska tick hata dein.",
  "All selected subjects have been published together.":"Sabhi selected subjects homework ek saath publish ho gaya hai."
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
  select.style.cssText="";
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
    label.textContent="Language";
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
    const logoutButton=sidebarBottom.querySelector(".portal-sidebar-logout");
    sidebarBottom.insertBefore(wrap,logoutButton||null);
  }
}
function initializePortalLanguages() {
  try{jlpsCurrentLanguage=localStorage.getItem("jlps_language")||"en";}catch(_){jlpsCurrentLanguage="en";}
  if(!["en","hi"].includes(jlpsCurrentLanguage)) jlpsCurrentLanguage="en";
  document.documentElement.lang=jlpsCurrentLanguage;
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
let selectedPortalAcademicYear = null;
let portalAcademicYears = [];
let currentPortalModule = null;
let profileStudents = [];
let profileClasses = [];

let pwaInstallPrompt = null;
let noticeRealtimeChannel = null;
let timetableRealtimeChannel = null;
let portalServiceWorkerRegistration = null;

async function initializePWA() {
  if ("serviceWorker" in navigator) {
    try {
      portalServiceWorkerRegistration = await navigator.serviceWorker.register("./sw.js", { scope: "./" });
      navigator.serviceWorker.addEventListener("message", event => {
        const type=event.data?.type;
        if(type==="OPEN_NOTICES"){
          if(["parent","teacher","principal"].includes(currentProfile?.role))openModule("Notices");
          else{const url=new URL(window.location.href);url.searchParams.set("open","notices");window.history.replaceState({}, "", url.pathname+url.search+url.hash);}
        }
        if(type==="OPEN_TIMETABLE"){
          if(currentProfile?.role==="teacher")openModule("Timetable");
          else{const url=new URL(window.location.href);url.searchParams.set("open","timetable");window.history.replaceState({}, "", url.pathname+url.search+url.hash);}
        }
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
  if (["parent","teacher","principal"].includes(currentProfile?.role) && !document.getElementById("enableAccountNotifications")) {
    const notify = document.createElement("button");
    notify.id = "enableAccountNotifications";
    notify.type = "button";
    notify.textContent = currentProfile?.role === "teacher" ? "🔔 Enable Teacher Notifications" : "🔔 Enable Alerts";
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
    button.textContent = installed ? "✓ App Installed" : "📲 Install App";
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
  alert("Open the Chrome menu (⋮) and select 'Install app' or 'Add to Home screen'.");
}

async function enableParentNotifications() {
  if (!["parent","teacher","principal"].includes(currentProfile?.role)) return;
  const button = document.getElementById("enableAccountNotifications");
  if (button) { button.disabled = true; button.textContent = "Please wait…"; }
  try {
    if (!("Notification" in window)) {
      throw new Error("Notifications are not supported in this browser. Open the portal in Android Chrome.");
    }
    if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
      throw new Error("Background push is not available in this browser. Use Android Chrome.");
    }
    let permission = Notification.permission;
    if (permission === "default") permission = await Notification.requestPermission();
    if (permission !== "granted") {
      throw new Error("Notification permission was not granted. Allow notifications in Chrome Site Settings.");
    }

    // Background Push registration must not depend on Realtime being available.
    const subscription = await registerParentPushSubscription();
    if (currentProfile?.role === "parent") {
      try { await subscribeToParentNoticeUpdates(); }
      catch (realtimeError) { console.warn("Realtime notice alerts unavailable; Push remains enabled:", realtimeError); }
    }
    if (["teacher","principal"].includes(currentProfile?.role)) subscribeToTimetableDutyUpdates();

    if (!subscription?.endpoint) throw new Error("The push subscription endpoint was not saved.");
    if (button) { button.textContent = currentProfile?.role === "teacher" ? "✓ Teacher Notifications Enabled" : "✓ Background Alerts Enabled"; button.disabled = false; }
    alert("Background alerts are enabled on this device. Timetable duty updates (and parent school notices where applicable) can arrive while the app is closed when the device has internet and notifications are allowed.");
  } catch (error) {
    console.error("Background push setup:", error);
    if (button) { button.disabled = false; button.textContent = currentProfile?.role === "teacher" ? "🔔 Enable / Repair Teacher Notifications" : "🔔 Enable / Repair Alerts"; }
    alert("Background push setup failed: " + getErrorMessage(error) + "\\nOpen the site or app in Chrome and try again.");
  }
}

function urlBase64ToUint8Array(value) {
  const padding = "=".repeat((4 - value.length % 4) % 4);
  const raw = atob((value + padding).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from([...raw].map(char => char.charCodeAt(0)));
}
async function registerParentPushSubscription() {
  if (!["parent","teacher","principal"].includes(currentProfile?.role)) throw new Error("This account cannot enable school alerts.");
  if (!("serviceWorker" in navigator) || !("PushManager" in window)) throw new Error("Background push is not supported in this browser. Open the installed app in Android Chrome.");
  const registration = portalServiceWorkerRegistration || await navigator.serviceWorker.ready;
  const { data: vapidConfig, error: vapidError } = await sb.functions.invoke("web-push-vapid-config", { body: {} });
  if (vapidError) throw vapidError;
  if (!vapidConfig?.success || !vapidConfig?.publicKey) throw new Error(vapidConfig?.error || "The push server key is not available.");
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
  if (!userId) throw new Error("Login session not found.");
  const payload = subscription.toJSON();
  const { error } = await sb.from("push_subscriptions").upsert({ user_id: userId, endpoint: payload.endpoint, subscription: payload }, { onConflict: "endpoint" });
  if (error) throw error;
  return subscription;
}
async function sendNoticeBackgroundPush(noticeId) {
  const { data, error } = await sb.functions.invoke("send-notice-push", { body: { notice_id: noticeId } });
  if (error) throw error;
  if (!data?.success) throw new Error(data?.error || "The push notification could not be sent.");
  return data;
}

async function subscribeToTimetableDutyUpdates() {
  if (!["teacher","principal"].includes(currentProfile?.role) || timetableRealtimeChannel) return;
  const userId=currentProfile.user_id;
  timetableRealtimeChannel=sb.channel("timetable-duty-"+userId)
    .on("postgres_changes",{event:"INSERT",schema:"public",table:"timetable_notifications",filter:"recipient_user_id=eq."+userId},async payload=>{
      const note=payload.new||{};
      try{
        if("Notification" in window && Notification.permission==="granted"){
          const registration=portalServiceWorkerRegistration||await navigator.serviceWorker.ready;
          await registration.showNotification("J L PUBLIC SCHOOL · Duty Update",{body:String(note.message||"Your timetable duty has changed.").slice(0,220),icon:"./icon.svg",badge:"./icon.svg",tag:"timetable-duty-"+(note.id||Date.now()),data:{url:"./",timetableNotificationId:note.id}});
        }else{
          let toast=document.getElementById("jlpsDutyToast");
          if(!toast){toast=document.createElement("div");toast.id="jlpsDutyToast";toast.style.cssText="position:fixed;right:18px;bottom:18px;z-index:99999;max-width:360px;background:#123b70;color:white;padding:14px 18px;border-radius:12px;box-shadow:0 8px 28px #0003;font-weight:600";document.body.appendChild(toast);}
          toast.textContent="🔔 "+String(note.message||"Your timetable duty has changed.");
          setTimeout(()=>toast?.remove(),9000);
        }
      }catch(error){console.warn("Timetable realtime alert:",error);}
    })
    .subscribe(status=>console.log("Timetable duty alerts:",status));
}

function subscribeToParentNoticeUpdates() {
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
  // Teacher dashboard order: Students → Attendance → Notices → Homework → Results → Fees → Period Table
  { name: "Students", icon: "🎓", roles: ["principal", "teacher"] },
  { name: "Attendance", icon: "📝", roles: ["teacher", "parent"] },
  { name: "Notices", icon: "📢", roles: ["principal", "teacher", "parent"] },
  { name: "Homework", icon: "📚", roles: ["principal", "teacher", "parent"] },
  { name: "Results", icon: "📊", roles: ["principal", "teacher", "parent"] },
  { name: "Fees", icon: "💳", roles: ["principal", "teacher", "parent"] },
  { name: "Period Table", icon: "🕒", roles: ["principal", "teacher"] },
  { name: "Timetable", icon: "📝", roles: ["principal", "parent"] },
  { name: "Teachers", icon: "👩‍🏫", roles: ["principal"] },
  { name: "Classes", icon: "🏫", roles: ["principal"] },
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
    input.placeholder = "10-digit mobile number";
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
    throw new Error("This device has no previous online login. An internet connection is required for the first login.");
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
    throw new Error("The academic session is not available in the offline cache. Open the portal online once to sync it.");
  }
}


async function initializePortalAcademicYearSwitcher() {
  const container = document.getElementById("portalSessionSwitcherContainer");
  if (!container || !hasRole("principal")) return;
  const { data, error } = await sb.from("academic_years")
    .select("id,name,start_date,end_date,is_active")
    .order("start_date", { ascending: false });
  if (error) throw error;
  portalAcademicYears = data || [];
  const active = portalAcademicYears.find(year => year.is_active) || await getActiveAcademicYear();
  if (selectedPortalAcademicYear) {
    selectedPortalAcademicYear = portalAcademicYears.find(year => year.id === selectedPortalAcademicYear.id) || null;
  }
  if (!selectedPortalAcademicYear && active) {
    selectedPortalAcademicYear = portalAcademicYears.find(year => year.id === active.id) || active;
  }
  container.innerHTML = '<label for="portalSessionView" style="display:flex;align-items:center;gap:8px;margin:0;font-size:12px;color:#52657a;font-weight:700">VIEW SESSION' +
    '<select id="portalSessionView" style="min-width:150px;max-width:190px;padding:7px 10px;border:1px solid #cbd8e8;border-radius:8px;background:#fff;color:#123b70;font-weight:600">' +
    portalAcademicYears.map(year => '<option value="' + safe(year.id) + '">' + safe(year.name) + (year.is_active ? ' (Active)' : '') + '</option>').join("") +
    '</select></label>';
  const picker = document.getElementById("portalSessionView");
  picker.value = selectedPortalAcademicYear?.id || "";
  picker.addEventListener("change", () => changePortalAcademicYearView(picker.value));
  updatePortalAcademicYearLabel();
}
function updatePortalAcademicYearLabel() {
  const label = document.querySelector(".portal-session");
  const selected = selectedPortalAcademicYear;
  if (label && selected) label.textContent = isHistoricalAcademicYearView()
    ? "Viewing " + selected.name + " · Historical / Read Only"
    : "Academic Session: " + selected.name + " · Active";
  const picker = document.getElementById("portalSessionView");
  if (picker && selected) picker.value = selected.id;
}
function isHistoricalAcademicYearView() {
  return currentProfile?.role === "principal" && !!selectedPortalAcademicYear && !selectedPortalAcademicYear.is_active;
}
async function getViewAcademicYear() {
  if (currentProfile?.role === "principal" && selectedPortalAcademicYear) return selectedPortalAcademicYear;
  return getActiveAcademicYear();
}
async function changePortalAcademicYearView(yearId) {
  if (!hasRole("principal")) return;
  const next = portalAcademicYears.find(year => year.id === yearId);
  if (!next) return;
  selectedPortalAcademicYear = next;
  updatePortalAcademicYearLabel();
  if (currentPortalModule) await openModule(currentPortalModule, true);
  else showPortalHome(true);
}
function applyHistoricalAcademicYearReadOnly(content) {
  if (!content || !isHistoricalAcademicYearView()) return;
  const yearName = selectedPortalAcademicYear?.name || "previous session";
  const banner = document.createElement("div");
  banner.className = "panel historical-session-banner";
  banner.style.cssText = "border:1px solid #d8a441;background:#fff8e8;color:#704b0d;margin-bottom:14px;padding:12px 16px";
  banner.innerHTML = '<b>Historical Session — ' + safe(yearName) + '</b><p style="margin:5px 0 0">You are viewing saved records from this session. Adding, editing, deleting, generating fees and publishing are disabled. Switch to the Active Session to make changes.</p>';
  content.prepend(banner);
  const mutating = /add|save|create|delete|remove|update|publish|generate|assign|record|mark|re-add|reactivate|deactivate|activate|promot|cleanup|submit|reset password|enable|change password/i;
  content.querySelectorAll("button").forEach(button => {
    const label = (button.id + " " + button.textContent + " " + button.value).toLowerCase();
    if (mutating.test(label)) {
      button.disabled = true;
      button.title = "Read-only while viewing a previous academic session.";
    }
  });
  content.querySelectorAll("form").forEach(form => form.addEventListener("submit", event => {
    event.preventDefault(); event.stopImmediatePropagation();
    alert("This is a historical academic session. Switch to the Active Session to make changes.");
  }, true));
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
    showMessage("Enter the registered Super Admin email address first.");
    return;
  }
  const redirectTo = window.location.origin + window.location.pathname + "?portal=superadmin#login";
  showMessage("Sending the password reset email...", false);
  const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo });
  if (error) { showMessage("Could not send the reset email: " + getErrorMessage(error)); return; }
  showMessage("If an account exists for this email, a password reset link has been sent. Check your inbox and spam folder.", false);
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
  if (password.length < 8) { showMessage("Password kam se kam 8 characters rakhein."); return; }
  if (password !== confirm) { showMessage("The passwords do not match."); return; }
  const button = document.getElementById("saveSuperAdminPassword");
  if (button) { button.disabled = true; button.textContent = "Updating..."; }
  const { data, error } = await sb.auth.updateUser({ password });
  if (error) {
    showMessage("Could not update the password: " + getErrorMessage(error));
    if (button) { button.disabled = false; button.textContent = "Update Password"; }
    return;
  }
  const { data: profileData, error: profileError } = await sb.from("profiles").select("role").eq("user_id", data.user.id).single();
  if (profileError || profileData?.role !== "super_admin") {
    await sb.auth.signOut();
    showMessage("The password was updated, but the account could not be verified as Super Admin. Contact the Principal.");
    return;
  }
  await sb.auth.signOut();
  const form = document.getElementById("superAdminNewPasswordForm");
  if (form) form.remove();
  const forgot = document.getElementById("superAdminForgotPassword");
  if (forgot) forgot.style.display = "inline-block";
  const passwordInput = document.getElementById("password");
  if (passwordInput) passwordInput.value = "";
  showMessage("Password updated successfully. Sign in with the new password.", false);
}

// LOGIN

async function login() {
  const loginId = document.getElementById("email")?.value.trim();
  const password = document.getElementById("password")?.value;
  const selectedRole = document.getElementById("role")?.value;
  const button = document.getElementById("loginButton");

  // Ask for notification permission directly from the Login button gesture.
  // Browsers do not allow a server/account-creation process to grant this permission.
  let notificationPermissionPromise = null;
  if (["parent", "teacher", "principal"].includes(selectedRole) &&
      "Notification" in window && Notification.permission === "default") {
    try { notificationPermissionPromise = Notification.requestPermission(); }
    catch (permissionError) { console.warn("Notification permission prompt:", permissionError); }
  }

  if (!loginId || !password) {
    showMessage("Enter both your mobile number or email address and password.");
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

  showMessage("Signing in...", false);

  try {
    let { data, error } = await sb.auth.signInWithPassword({ email, password });

    // Backward compatibility for older teacher accounts created without the +91 prefix.
    if (error && selectedRole === "teacher" && email.startsWith("teacher-91") && email.endsWith("@jlps-login.invalid")) {
      const legacyEmail = email.replace("teacher-91", "teacher-");
      const retry = await sb.auth.signInWithPassword({ email: legacyEmail, password });
      data = retry.data;
      error = retry.error;
    }
    if (error) throw error;
    window.JLPSOffline?.setUserId(data.user.id);

    const profile = await getProfile(data.user.id);

    if (profile.role !== selectedRole) {
      await sb.auth.signOut();
      throw new Error("The selected login type is invalid.");
    }
currentProfile = profile;
    resetProfileState();
    await showDashboard(profile);
    await openRequestedPortalModule(profile);

    // If permission was granted now (or on an earlier visit), register this device.
    // Push setup errors never block a successful school login.
    try {
      await finishNotificationSetupAfterLogin(notificationPermissionPromise);
    } catch (pushError) {
      console.warn("Automatic notification setup after login:", pushError);
    }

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

async function finishNotificationSetupAfterLogin(permissionPromise = null) {
  if (!["parent", "teacher", "principal"].includes(currentProfile?.role)) return;
  if (!("Notification" in window) || !("serviceWorker" in navigator) || !("PushManager" in window)) return;

  let permission = Notification.permission;
  if (permissionPromise) {
    try { permission = await permissionPromise; }
    catch (error) { console.warn("Notification permission result:", error); }
  }
  if (permission !== "granted") {
    const button = document.getElementById("enableAccountNotifications");
    if (button && permission === "denied") {
      button.textContent = "🔔 Allow Alerts in Chrome Settings";
      button.title = "Notifications are blocked in browser settings. Allow them for this site, then log in again.";
    }
    return;
  }

  const subscription = await registerParentPushSubscription();
  if (!subscription?.endpoint) throw new Error("Push subscription was not saved for this device.");

  if (currentProfile.role === "parent") {
    try { await subscribeToParentNoticeUpdates(); }
    catch (error) { console.warn("Parent notice realtime fallback:", error); }
  } else {
    subscribeToTimetableDutyUpdates();
  }

  const button = document.getElementById("enableAccountNotifications");
  if (button) {
    button.textContent = currentProfile.role === "teacher"
      ? "✓ Teacher Notifications Enabled"
      : "✓ Background Alerts Enabled";
    button.title = "Notifications are enabled on this device.";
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
      const teacherSession = await getActiveAcademicYear();
      const assignmentCheck = teacherSession
        ? await sb.from("teacher_assignments")
            .select("id,classes!inner(academic_year_id,is_active)")
            .eq("teacher_user_id", profile.user_id)
            .eq("is_class_incharge", true)
            .eq("classes.academic_year_id", teacherSession.id)
            .eq("classes.is_active", true)
            .limit(1)
        : { data: [], error: null };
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
          <button class="portal-sidebar-logout" onclick="logout()">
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

          <div id="portalSessionSwitcherContainer" style="margin-left:auto;margin-right:18px"></div>
          <div class="portal-user">
            <div class="portal-avatar">
              ${safe(name.charAt(0).toUpperCase())}
            </div>

            <div class="portal-user-details">
              <div class="portal-user-name">${safe(name)}</div>
              <div class="portal-user-role">${safe(role.toUpperCase())}</div>
            </div>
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
              <p class="muted">Read-only overview of the school system. You can view data; only the Principal account can change school records.</p>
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
  if (["teacher","principal"].includes(role)) subscribeToTimetableDutyUpdates();
  window.JLPSOffline?.setUser(profile);
  if (navigator.onLine) warmOfflineSchoolData();

  try {
    await getActiveAcademicYear();
    if (role === "principal") {
      selectedPortalAcademicYear = null;
      await initializePortalAcademicYearSwitcher();
    }
    const sessionLabel = document.querySelector(".portal-session");
    if (sessionLabel) sessionLabel.textContent = "Academic Session: " + (activeAcademicYear?.name || "Not set");
    updatePortalAcademicYearLabel();
  } catch (error) {
    console.error("Academic year:", error.message);
    const sessionLabel = document.querySelector(".portal-session");
    if (sessionLabel) sessionLabel.textContent = "Academic Session: Not available";
  }

  if (role === "parent") {
    await loadParentChildren();
    if ("Notification" in window && Notification.permission === "granted") await subscribeToParentNoticeUpdates();
  } else if (["teacher","principal"].includes(role)) {
    // Re-register this signed-in device for background Web Push when permission was previously granted.
    if ("Notification" in window && Notification.permission === "granted") {
      try {
        await registerParentPushSubscription();
        subscribeToTimetableDutyUpdates();
        const alertButton=document.getElementById("enableAccountNotifications");
        if(alertButton){alertButton.textContent=role==="teacher"?"✓ Teacher Notifications Enabled":"✓ Background Alerts Enabled";}
      } catch(pushSetupError) {
        console.warn("Teacher/principal background push re-registration:",pushSetupError);
      }
    }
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
  content.innerHTML = '<div class="panel"><h2>' + safe(label) + '</h2><p>Loading records...</p></div>';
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

  target.innerHTML = '<div class="portal-module-card"><h3>Loading...</h3><p>Counting records...</p></div>';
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
  currentPortalModule = null;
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
      <p>Click a sidebar item or dashboard card to open a module.</p>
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

  content.textContent = "Loading parent account details...";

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
      <h3>Select your child</h3>

      <div class="dashboard-grid">
        ${children.map(link => {
          const s = link.students;

          return `
            <div class="module-card">
              <h3>${safe(s.full_name)}</h3>
              <p>Admission No: ${displayValue(s.admission_number)}</p>
              <p>Class: ${safe(s.classes?.class_name || "Not assigned")}
                ${safe(s.classes?.section || "")}</p>
              ${String(s.status || "").toLowerCase() === "left" ? '<p><b>Status:</b> School Left · Previous fee and payment history will remain available here.</p>' : ""}
              <button onclick="selectChild('${safe(s.id)}')">
                View Complete Profile
              </button>
              <button type="button" class="secondary" onclick="openParentChildAttendance('${safe(s.id)}')">
                📅 View Attendance
              </button>
            </div>
          `;
        }).join("") || "<p>No children are linked yet.</p>"}
      </div>

      <div id="child-records"></div>
    `;

  } catch (error) {
    content.textContent = "Parent account error: " + getErrorMessage(error);
  }
}

async function selectChild(studentId, focusAttendance = false) {
  if (!hasRole("parent")) return;

  const panel = document.getElementById("child-records");
  if (!panel) return;

  panel.textContent = "Loading child profile...";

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
    if (focusAttendance) {
      document.getElementById("parent-attendance-section")?.scrollIntoView({behavior:"smooth",block:"start"});
    }

  } catch (error) {
    panel.textContent = "Profile load error: " + getErrorMessage(error);
  }
}

async function openParentChildAttendance(studentId) {
  if (!hasRole("parent")) return;
  await selectChild(studentId, true);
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
      if (!rows.length) { target.textContent = "No fee records found."; return; }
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
      target.textContent = "No records found.";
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
  currentPortalModule = moduleName;

  const permitted = modules.some(item =>
    item.name === moduleName &&
    item.roles.includes(currentProfile.role)
  );

  if (!permitted) {
    content.textContent = "You do not have permission to perform this action.";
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
      applyHistoricalAcademicYearReadOnly(content);
      return;
    }
    if (moduleName === "Classes") {
      await openClasses(content);
      applyHistoricalAcademicYearReadOnly(content);
      return;
    }
    if (moduleName === "Homework Cleanup") {
      await openHomeworkCleanup(content);
      applyHistoricalAcademicYearReadOnly(content);
      return;
    }
    await openDataModule(moduleName, content);
    applyHistoricalAcademicYearReadOnly(content);
  } catch (error) {
    console.error("Module load error:", error);
    content.innerHTML = '<div class="panel"><h2>The module could not be loaded</h2><p>' + safe(getErrorMessage(error)) + '</p><button onclick="openModule(\'' + safe(moduleName) + '\')">Retry</button></div>';
  }
}

// STUDENT MANAGEMENT

async function openStudents(content) {
  const isPrincipal = hasRole("principal");
  const historicalView = isHistoricalAcademicYearView();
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
  const canAddStudent = !historicalView && (isPrincipal || canTeacherAdd);

  content.innerHTML = `
    <h2>Student Management</h2>
    <p>Select a class to view a student's complete personal and academic profile.</p>

    <div class="panel">
      <h3>Student Complete Profile</h3>

      <label>Select Class</label>
      <select id="studentProfileClass">
        <option value="">Loading classes...</option>
      </select>

      <label>Select Student</label>
      <select id="studentProfileStudent" disabled>
        <option value="">Select a class first</option>
      </select>

      <div id="studentProfileMessage" class="muted"></div>
      <div id="studentCompleteProfile"></div>
    </div>

    ${canAddStudent ? `
      <div class="panel">
        <h3>New Student Admission</h3>

        <form id="studentForm">

          <label>Admission Number (School-wide) *</label>
          <input id="admissionNumber" type="text" inputmode="numeric" required readonly placeholder="Auto-assigned for the whole school">
          <small id="admissionNumberHint" class="muted">Automatically assigned in one sequence across every class.</small>

          <label>Student Full Name *</label>
          <input id="studentName" required>

          <label>Class / Section *</label>
          <select id="studentClass" required>
            <option value="">Select Class</option>
          </select>

          <label>Class Roll Number *</label>
          <input id="studentRollNumber" type="number" min="1" step="1" required readonly placeholder="Select class to auto-assign">
          <small id="studentRollHint" class="muted">Class select karte hi next roll number automatically fill hoga.</small>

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

          ${isPrincipal ? `
            <label>Admission Fee Override (₹) — optional</label>
            <input id="studentAdmissionFeeOverride" type="number" min="0" step="0.01" placeholder="Blank chhodein to class-wise annual fee lagegi">
            <small class="muted">If this student's admission fee differs from the class rate, enter the amount here. Otherwise, the class rate will apply automatically.</small>
          ` : '<small class="muted">You can add students only to your assigned Class In-charge class. The Principal will link the parent login later.</small>'}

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
            <label><input id="useGuardianDetails" type="checkbox" style="width:auto"> Father and Mother details are unavailable — add guardian details instead</label>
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
      await updateNextAdmissionNumber();
      document.getElementById("studentClass")?.addEventListener("change", event => updateNextAdmissionRollNumber(event.target.value));
      document.getElementById("studentForm")?.addEventListener("submit", saveStudent);
    } else {
      const classSelect = document.getElementById("studentClass");
      classSelect.innerHTML = '<option value="">Select Your In-charge Class</option>' +
        teacherInchargeClasses.map(c => '<option value="' + safe(c.id) + '">' +
          safe(c.class_name) + ' - ' + safe(c.section) + '</option>').join("");
      await updateNextAdmissionNumber();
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

  if (!payload.full_name || !payload.class_id || !Number.isInteger(payload.roll_number) || payload.roll_number < 1) {
    message.textContent = "Admission number, student name, assigned class, and a valid roll number are required.";
    return;
  }

  message.textContent = "Saving student...";
  try {
    let data = null;
    for (let attempt = 0; attempt < 3; attempt++) {
      payload.admission_number = String(await updateNextAdmissionNumber());
      const result = await sb.rpc("teacher_create_student_for_incharge", { p_student: payload });
      if (!result.error) { data = result.data; break; }
      const duplicateAdmission = result.error.code === "23505" &&
        /students_admission_number_key|admission_number/i.test(result.error.message || "");
      if (!duplicateAdmission || attempt === 2) throw result.error;
    }
    if (!data?.success) throw new Error("Could not save the student admission.");
    message.textContent = "Student added successfully. The Principal will link the parent login and configure the fee settings.";
    document.getElementById("studentForm").reset();
    await updateNextAdmissionNumber();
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
      select.innerHTML = "<option value=''>No active academic year was found</option>";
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
      const year = await getViewAcademicYear();

      if (!year) throw new Error("No academic session was found.");

      let profileClassQuery=sb.from("classes")
        .select("id,class_name,section")
        .eq("academic_year_id", year.id);
      if(!isHistoricalAcademicYearView())profileClassQuery=profileClassQuery.eq("is_active",true);
      const {data,error}=await profileClassQuery.order("class_name");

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

      const year = await getViewAcademicYear();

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
      message.textContent = "No active class is assigned to you.";
    }

  } catch (error) {
    select.innerHTML = "<option value=''>Could not load the class</option>";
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
    studentSelect.innerHTML = "<option value=''>Select a class first</option>";
    return;
  }

  // Teacher selection must be limited to assigned classes.
  if (
    hasRole("teacher") &&
    !profileClasses.some(item => item.id === classId)
  ) {
    studentSelect.innerHTML = "<option value=''>Not permitted</option>";
    if (message) message.textContent = "You are not assigned as a teacher to this class.";
    return;
  }

  try {
    const viewYear = await getViewAcademicYear();
    if (!viewYear) throw new Error("No academic session is selected.");
    const { data, error } = await sb.from("student_enrollments")
      .select("student_id,class_id,enrollment_status,students!inner(id,full_name,admission_number,roll_number,status),classes!inner(class_name,section)")
      .eq("academic_year_id", viewYear.id)
      .eq("class_id", classId)
      .in("enrollment_status", ["active","completed","left","transferred"])
      .order("created_at", {ascending:true});
    if (error) throw error;

    profileStudents = (data || []).filter(item => item.students).map(item => ({
      ...item.students,
      enrollment_status:item.enrollment_status,
      session_class:item.classes
    })).sort((a,b) => Number(a.roll_number||0)-Number(b.roll_number||0) || String(a.full_name).localeCompare(String(b.full_name)));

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
      message.textContent = "No active students were found in this class.";
    }

  } catch (error) {
    studentSelect.innerHTML = "<option value=''>Student load error</option>";
    if (message) message.textContent = getErrorMessage(error);
  }
}

// SAVE NEW STUDENT

async function updateNextAdmissionNumber() {
  const input = document.getElementById("admissionNumber");
  const hint = document.getElementById("admissionNumberHint");
  if (!input) return null;
  input.value = ""; input.disabled = true;
  if (hint) hint.textContent = "Checking the next school-wide admission number…";
  try {
    const allRows = [];
    for (let offset = 0; ; offset += 1000) {
      const { data, error } = await sb.from("students").select("admission_number").not("admission_number", "is", null).order("id").range(offset, offset + 999);
      if (error) throw error;
      allRows.push(...(data || []));
      if (!data || data.length < 1000) break;
    }
    // Use the first free positive number school-wide, reusing gaps.
    const usedNumbers = new Set();
    for (const row of allRows) {
      const value = String(row.admission_number ?? "").trim();
      if (!/^\d+$/.test(value)) continue;
      const number = Number(value);
      if (Number.isSafeInteger(number) && number > 0) usedNumbers.add(number);
    }
    let next = 1;
    while (usedNumbers.has(next)) next++;
    input.value = String(next);
    if (hint) hint.textContent = "Next school-wide admission number: " + next + " (same sequence for all classes).";
    return next;
  } catch (error) {
    if (hint) hint.textContent = "Admission number could not be loaded: " + getErrorMessage(error);
    throw error;
  } finally { input.disabled = false; }
}
async function updateNextAdmissionRollNumber(classId) {
  const input = document.getElementById("studentRollNumber");
  const hint = document.getElementById("studentRollHint");
  if (!input) return;
  input.value = "";
  if (!classId) {
    if (hint) hint.textContent = "Select a class to automatically assign the next roll number.";
    return;
  }
  input.disabled = true;
  if (hint) hint.textContent = "Finding the next available roll number…";
  try {
    const { data, error } = await sb.from("students")
      .select("roll_number")
      .eq("class_id", classId)
      .not("roll_number", "is", null)
      .order("roll_number", { ascending: false })
      .limit(1);
    if (error) throw error;
    const next = Number(data?.[0]?.roll_number || 0) + 1;
    input.value = String(next);
    if (hint) hint.textContent = "Next roll number for this class: " + next + ". It will be checked again when saving.";
  } catch (error) {
    if (hint) hint.textContent = "Roll number could not be loaded: " + getErrorMessage(error);
  } finally {
    input.disabled = false;
  }
}

async function saveStudent(event) {
  event.preventDefault();

  if (!hasRole("principal")) return;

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
    emergency_contact_phone: document.getElementById("emergencyPhone").value.trim() || null,

    status: "active"
  };

  if (!payload.full_name || !payload.class_id || !Number.isInteger(payload.roll_number) || payload.roll_number < 1) {
    message.textContent = "Admission number, student name, class, and a valid positive class roll number are required.";
    return;
  }

  const admissionOverrideInput = document.getElementById("studentAdmissionFeeOverride")?.value || "";
  if (admissionOverrideInput.trim() !== "") {
    const overrideAmount = Number(admissionOverrideInput);
    if (!payload.class_id) { message.textContent = "Select a class before setting an admission fee override."; return; }
    if (!Number.isFinite(overrideAmount) || overrideAmount < 0) { message.textContent = "Enter a valid amount for the admission fee override."; return; }
  }

  message.textContent = "Saving student...";

  try {
    // Recalculate immediately before insert so the class sequence stays current.
    let created = null;
    for (let attempt = 0; attempt < 3; attempt++) {
      payload.admission_number = String(await updateNextAdmissionNumber());
      const { data: latestRolls, error: rollError } = await sb.from("students")
        .select("roll_number").eq("class_id", payload.class_id)
        .not("roll_number", "is", null)
        .order("roll_number", { ascending: false }).limit(1);
      if (rollError) throw rollError;
      payload.roll_number = Number(latestRolls?.[0]?.roll_number || 0) + 1;
      document.getElementById("studentRollNumber").value = String(payload.roll_number);
      const insertResult = await sb.from("students").insert(payload).select("id").single();
      if (!insertResult.error) { created = insertResult.data; break; }
      if (insertResult.error.code !== "23505" || attempt === 2) throw insertResult.error;
    }
    if (!created?.id) throw new Error("Student could not be saved. Please try again.");
    // The students_sync_enrollment database trigger creates/updates the
    // matching student_enrollments row. Do not insert it again here.
    let admissionFeeNote = "";
    const overrideRaw = document.getElementById("studentAdmissionFeeOverride")?.value;
    try {
      if (overrideRaw !== undefined && overrideRaw.trim() !== "") {
        const overrideAmount = Number(overrideRaw);
        if (!Number.isFinite(overrideAmount) || overrideAmount < 0) throw new Error("Enter a valid amount for the admission fee override.");
        const { data: admissionClass, error: classYearError } = await sb.from("classes").select("academic_year_id").eq("id", payload.class_id).single();
        if (classYearError) throw classYearError;
        if (!admissionClass?.academic_year_id) throw new Error("No academic session was found for the selected class.");
        const { error: overrideError } = await sb.from("student_admission_fee_overrides").upsert({
          student_id: created.id, academic_year_id: admissionClass.academic_year_id, amount: overrideAmount,
          reason: "Principal admission-time override", created_by: (await sb.auth.getUser()).data.user?.id
        }, { onConflict: "student_id,academic_year_id" });
        if (overrideError) throw overrideError;
      }
      const { data: admissionFeeResult, error: admissionFeeError } = await sb.rpc("principal_create_admission_fee", { p_student_id: created.id });
      if (admissionFeeError) throw admissionFeeError;
      admissionFeeNote = admissionFeeResult?.created
        ? " Annual Admission Fee: " + formatAmount(admissionFeeResult.amount) + " record created."
        : " Could not create the admission fee record: " + (admissionFeeResult?.reason || "The annual fee has not been configured for this class yet.") + " The Principal can set the rate in the Fees module.";
    } catch (feeSetupError) {
      admissionFeeNote = " Student saved, but there was a problem configuring the admission fee: " + getErrorMessage(feeSetupError);
    }
    message.textContent = "Student admission saved successfully! Roll No. " + payload.roll_number + "." + admissionFeeNote;
    const keepClassId = payload.class_id;
    document.getElementById("studentForm").reset();
    document.getElementById("studentClass").value = keepClassId;
    await updateNextAdmissionRollNumber(keepClassId);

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
    const year = await getViewAcademicYear();
    if (!year) throw new Error("No academic session is selected.");
    let enrolmentQuery = sb.from("student_enrollments")
      .select("student_id,class_id,enrollment_status,students!inner(id,admission_number,full_name,roll_number,status),classes!inner(id,class_name,section)")
      .eq("academic_year_id", year.id)
      .in("enrollment_status", ["active","completed","left","transferred"])
      .order("created_at", {ascending:true});

    if (hasRole("teacher")) {
      const assignedClassIds = profileClasses.map(item => item.id);
      if (!assignedClassIds.length) {
        list.innerHTML = "<p>No class is assigned to you in this academic session.</p>";
        return;
      }
      enrolmentQuery = enrolmentQuery.in("class_id", assignedClassIds).eq("enrollment_status","active");
    }

    const {data:enrolments,error}=await enrolmentQuery;
    if(error)throw error;
    const data=(enrolments||[]).filter(item=>item.students&&item.classes).map(item=>({
      ...item.students,
      enrollment_status:item.enrollment_status,
      session_class:item.classes,
      class_id:item.class_id
    }));
    list.innerHTML = `
      <table>
        <thead><tr>
          <th>Roll No.</th><th>Admission No.</th><th>Name</th><th>Class</th><th>Session Enrolment</th><th>Profile</th>
          ${hasRole("principal") && !isHistoricalAcademicYearView() ? "<th>School Status</th><th>Select Family</th>" : ""}
        </tr></thead>
        <tbody>
          ${data.map(student => `
            <tr>
              <td>${displayValue(student.roll_number)}</td>
              <td>${displayValue(student.admission_number)}</td>
              <td>${safe(student.full_name)}</td>
              <td>${safe(student.session_class.class_name)} ${safe(student.session_class.section||"")}</td>
              <td>${safe(student.enrollment_status)}</td>
              <td><button onclick="showCompleteStudentProfile('${safe(student.id)}','studentCompleteProfile')">View</button></td>
              ${hasRole("principal") && !isHistoricalAcademicYearView() ? `
                <td>
                  ${String(student.status).toLowerCase() === "active"
                    ? '<button type="button" class="secondary" data-mark-student-left="' + safe(student.id) + '">Mark as Left</button>'
                    : (String(student.status).toLowerCase() === "left" ? '<button type="button" data-readmit-student="' + safe(student.id) + '">Re-Add Student</button>' : '<span class="muted">No action</span>')}
                </td>
                <td><input type="checkbox" class="family-student" value="${safe(student.id)}" style="width:auto"></td>
              ` : ""}
            </tr>
          `).join("")}
        </tbody>
      </table>
      ${!data.length ? "<p>No students are enrolled in this academic session.</p>" : ""}
    `;

    if (hasRole("principal") && !isHistoricalAcademicYearView()) {
      list.querySelectorAll("[data-mark-student-left]").forEach(button =>
        button.addEventListener("click", () => markStudentLeft(button.dataset.markStudentLeft)));
      list.querySelectorAll("[data-readmit-student]").forEach(button =>
        button.addEventListener("click", () => showReAdmitStudentPanel(button.dataset.readmitStudent)));
    }
  } catch (error) {
    list.textContent = "Student loading error: " + getErrorMessage(error);
  }
}

async function markStudentLeft(studentId) {
  if (!hasRole("principal") || !studentId) return;
  const student = (await sb.from("students").select("full_name,status").eq("id", studentId).maybeSingle()).data;
  if (!student) { alert("Student record not found."); return; }
  if (String(student.status).toLowerCase() === "left") {
    alert("This student is already marked as School Left.");
    return;
  }
  if (!confirm(
    "Do you want to mark " + student.full_name + " as School Left?\\n\\n" +
    "• The parent login will remain active.\\n" +
    "• The parent-student link will remain; the parent can still view previous fees and payments.\\n" +
    "• Previous fee records, receipts, and advance history will be preserved.\\n" +
    "• Is student ki future monthly/admission fee generation ruk jayegi.\\n" +
    "• Attendance, results, fees, and parent login/link history will not be deleted."
  )) return;

  try {
    const { data, error } = await sb.rpc("principal_mark_student_left", { p_student_id: studentId });
    if (error) throw error;
    if (!data?.success) throw new Error("Could not update the student status.");
    alert("The student has been marked as School Left. Attendance, results, fees, and parent login/link history are preserved.");
    await loadStudents();
    await loadProfileStudents();
  } catch (error) {
    alert("Student status update failed: " + getErrorMessage(error));
  }
}

async function showReAdmitStudentPanel(studentId) {
  if (!hasRole("principal") || !studentId) return;
  const list = document.getElementById("studentList");
  if (!list) return;
  let panel = document.getElementById("studentReAdmitPanel");
  if (panel) panel.remove();
  panel = document.createElement("div"); panel.id = "studentReAdmitPanel"; panel.className = "panel"; panel.textContent = "Loading active session classes..."; list.prepend(panel);
  try {
    const pair = await Promise.all([sb.from("students").select("id,full_name,status").eq("id", studentId).single(), getActiveAcademicYear()]);
    if (pair[0].error) throw pair[0].error;
    if (String(pair[0].data.status).toLowerCase() !== "left") throw new Error("This student is not marked as School Left.");
    if (!pair[1]) throw new Error("Create and activate the new academic session before re-admitting a student.");
    const classes = await sb.from("classes").select("id,class_name,section").eq("academic_year_id", pair[1].id).eq("is_active", true).order("class_name");
    if (classes.error) throw classes.error;
    if (!classes.data?.length) throw new Error("Create classes for the active session before re-admitting a student.");
    panel.innerHTML = "<h3>Re-Add Student: " + safe(pair[0].data.full_name) + "</h3><p class=muted>Old admission number, parent login, family link, fees, payments, attendance and results will be preserved.</p><label>Select current class / section</label><select id=reAdmitTargetClass>" + classes.data.map(c => "<option value=" + safe(c.id) + ">" + safe(c.class_name) + " " + safe(c.section || "") + "</option>").join("") + "</select><button type=button id=confirmReAdmitStudent>Re-Add to School</button> <button type=button id=cancelReAdmitStudent>Cancel</button><p id=reAdmitStudentMessage></p>";
    panel.querySelector("#cancelReAdmitStudent").addEventListener("click", () => panel.remove());
    panel.querySelector("#confirmReAdmitStudent").addEventListener("click", async event => {
      const button = event.currentTarget; button.disabled = true;
      const message = panel.querySelector("#reAdmitStudentMessage");
      try {
        const result = await sb.rpc("principal_reactivate_student", { p_student_id: studentId, p_target_class_id: panel.querySelector("#reAdmitTargetClass").value });
        if (result.error) throw result.error;
        if (!result.data?.success) throw new Error("The student could not be re-admitted.");
        message.textContent = "Student re-admitted successfully. Previous records and parent access are preserved.";
        await loadStudents(); await loadProfileStudents();
      } catch (error) { message.textContent = getErrorMessage(error); button.disabled = false; }
    });
  } catch (error) { panel.textContent = getErrorMessage(error); }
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
  target.innerHTML = "<p>Loading the complete student profile...</p>";

  try {
    const { data: fetchedStudent, error: studentError } = await sb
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
    let student = fetchedStudent;
    const profileViewYear = hasRole("principal") ? await getViewAcademicYear() : null;
    const sessionScopedProfile = hasRole("principal") && !!profileViewYear;
    let sessionEnrollment = null;
    if (sessionScopedProfile) {
      const {data,error}=await sb.from("student_enrollments")
        .select("class_id,enrollment_status,classes(class_name,section)")
        .eq("student_id",studentId).eq("academic_year_id",profileViewYear.id).maybeSingle();
      if(error)throw error;
      sessionEnrollment=data||null;
      if(!sessionEnrollment){
        target.textContent="This student is not enrolled in "+profileViewYear.name+".";
        return;
      }
      student={...student,class_id:sessionEnrollment.class_id,classes:sessionEnrollment.classes};
    }
    const effectiveClassId=student.class_id;
    const historicalView=sessionScopedProfile && isHistoricalAcademicYearView();
    const attendanceYear = profileViewYear || await getActiveAcademicYear();

    if (
      hasRole("teacher") &&
      !profileClasses.some(item => item.id === effectiveClassId)
    ) {
      target.textContent = "You do not have permission to view this student profile.";
      return;
    }

    selectedStudent = student;
    let attendanceQuery=sb.from("attendance")
      .select("attendance_date,status")
      .eq("student_id",studentId);
    if(effectiveClassId)attendanceQuery=attendanceQuery.eq("class_id",effectiveClassId);
    if(attendanceYear?.start_date)attendanceQuery=attendanceQuery.gte("attendance_date",attendanceYear.start_date);
    if(attendanceYear?.end_date)attendanceQuery=attendanceQuery.lte("attendance_date",attendanceYear.end_date);
    const loadClassDays=async()=>{
      if(!effectiveClassId)return {data:[],error:null};
      const rows=[];let offset=0;
      while(true){
        let query=sb.from("attendance").select("attendance_date").eq("class_id",effectiveClassId);
        if(attendanceYear?.start_date)query=query.gte("attendance_date",attendanceYear.start_date);
        if(attendanceYear?.end_date)query=query.lte("attendance_date",attendanceYear.end_date);
        const page=await query.range(offset,offset+999);
        if(page.error)return {data:[],error:page.error};
        const batch=page.data||[];rows.push(...batch);
        if(batch.length<1000)break;
        offset+=1000;
      }
      return {data:rows,error:null};
    };

    let feeQuery=sb.from("fee_records")
      .select("id,fee_title,fee_type,amount,due_date,fee_month,academic_year_id,created_at")
      .eq("student_id",studentId);
    if(sessionScopedProfile)feeQuery=feeQuery.eq("academic_year_id",profileViewYear.id);

    const homeworkQuery=effectiveClassId
      ? sb.from("homework").select("id,title,subject,description,due_date,created_at,class_id")
          .eq("class_id",effectiveClassId).order("created_at",{ascending:false}).limit(100)
      : Promise.resolve({data:[],error:null});

    let resultQuery=sb.from("results")
      .select("exam_name,subject,marks_obtained,max_marks,academic_year_id,created_at")
      .eq("student_id",studentId);
    if(sessionScopedProfile)resultQuery=resultQuery.eq("academic_year_id",profileViewYear.id);

    const [attendanceResult,feeResult,homeworkResult,resultResult,receiptResult,classDaysResult]=await Promise.all([
      attendanceQuery.order("attendance_date",{ascending:false}).range(0,999),
      feeQuery.order("created_at",{ascending:false}),
      homeworkQuery,
      resultQuery.order("created_at",{ascending:false}).limit(500),
      sb.from("fee_receipts").select("id,amount_received,payment_date,payment_method,receipt_number,amount_applied,amount_credited")
        .eq("student_id",studentId).order("payment_date",{ascending:false}),
      loadClassDays()
    ]);

    if (attendanceResult.error) throw attendanceResult.error;
    if (classDaysResult.error) throw classDaysResult.error;
    if (feeResult.error) throw feeResult.error;
    if (homeworkResult.error) throw homeworkResult.error;
    if (resultResult.error) throw resultResult.error;
    if (receiptResult.error) throw receiptResult.error;
 
    const attendance = attendanceResult.data || [];
    const totalDays = new Set((classDaysResult.data || []).map(item => item.attendance_date).filter(Boolean)).size;
    let attendanceOffset = attendance.length;
    while (attendance.length === 1000) {
      let nextAttendanceQuery=sb.from("attendance").select("attendance_date,status").eq("student_id",studentId);
      if(sessionScopedProfile && effectiveClassId)nextAttendanceQuery=nextAttendanceQuery.eq("class_id",effectiveClassId);
      const nextAttendance = await nextAttendanceQuery.order("attendance_date",{ascending:false}).range(attendanceOffset,attendanceOffset+999);
      if (nextAttendance.error) throw nextAttendance.error;
      attendance.push(...(nextAttendance.data || []));
      if ((nextAttendance.data || []).length < 1000) break;
      attendanceOffset += 1000;
    }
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

    let previousFeeRows = [];
    let previousPendingBalance = 0;
    if (sessionScopedProfile && profileViewYear.is_active) {
      const {data,error}=await sb.from("fee_records")
        .select("id,fee_title,amount,academic_year_id,academic_years(name,start_date),fee_payments(amount_paid)")
        .eq("student_id",studentId)
        .neq("academic_year_id",profileViewYear.id);
      if(error)throw error;
      previousFeeRows=(data||[]).filter(row=>row.academic_years?.start_date && profileViewYear.start_date &&
        row.academic_years.start_date < profileViewYear.start_date).map(row=>{
          const paid=(row.fee_payments||[]).reduce((sum,p)=>sum+Number(p.amount_paid||0),0);
          return {...row,remaining:Math.max(0,Number(row.amount||0)-paid)};
        }).filter(row=>row.remaining>0);
      previousPendingBalance=previousFeeRows.reduce((sum,row)=>sum+row.remaining,0);
    }

    const presentCount = attendance.filter(
      item => item.status === "present"
    ).length;

    const absentCount = attendance.filter(
      item => item.status === "absent"
    ).length;

    const attendanceNote = attendance.length >= 500
      ? "<p class='muted'>Latest 500 attendance records shown. Older records may not be included.</p>"
      : "";

    target.innerHTML = `
      <div class="panel student-profile-card">

        ${hasRole("principal") && !historicalView ? '<button type="button" data-edit-student>Edit Student Details</button>' : ''}
        <div class="row between">
          <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap">
<div style="width:104px;height:104px;display:grid;place-items:center;border-radius:14px;background:#eaf1fa;color:#123b70;font-size:36px">🎓</div>
            <div><h2>${safe(student.full_name)}</h2>
            <p class="muted">Complete Student Profile${sessionScopedProfile ? ' · '+safe(profileViewYear.name)+(historicalView?' · Historical / Read Only':'') : ''}</p>
          </div>
          <span class="tag">${safe(sessionEnrollment?.enrollment_status || student.status || "active")}</span>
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
            ${sessionScopedProfile ? '<div><b>Session Enrolment</b><p>'+displayValue(sessionEnrollment?.enrollment_status)+'</p></div>' : ''}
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

        <div class="profile-section" id="parent-attendance-section">
          <h3>📋 Attendance Summary</h3>
          <div class="profile-stats">
            <div><b>${totalDays}</b><span>Total Days (School Open)</span></div>
            <div><b>${presentCount}</b><span>Present Days</span></div>
            <div><b>${absentCount}</b><span>Absent Days</span></div>
          </div>

          ${attendanceNote}

          <div data-attendance-months></div>
        </div>

        <div class="profile-section">
          <h3>💰 Fee Records & Payments</h3>

          <div class="profile-stats">
            <div><b>${formatAmount(totalFees)}</b><span>Total Fee</span></div>
            <div><b>${formatAmount(totalPaid)}</b><span>Paid / Adjusted</span></div>
            <div><b>${formatAmount(Math.max(0, totalFees - totalPaid) + previousPendingBalance)}</b><span>Total Outstanding</span></div>
            ${sessionScopedProfile && profileViewYear.is_active ? '<div><b>'+formatAmount(previousPendingBalance)+'</b><span>Previous Session Pending</span></div>' : ''}
            <div><b>${formatAmount(advanceBalance)}</b><span>Advance Balance</span></div>
          </div>

          <p class="muted">
            Payments are adjusted against outstanding dues first. Extra payment remains in Advance Balance and is adjusted against future monthly fees.
          </p>

          ${hasRole("principal") && !historicalView ? `
            <div class="panel" data-student-fee-editor>
              <h4>Record Fee Payment</h4>
              <p class="muted">Previous outstanding dues will be adjusted first. Any extra amount will be saved as an advance balance and automatically applied to the next month's fee.</p>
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
                  <tr><th>Fee Type / Description</th><th>Fee Amount</th><th>Due Date</th></tr>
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
          ` : "<p class='muted'>Fee records are not available yet.</p>"}

          ${previousFeeRows.length ? '<h4>Previous Session Pending</h4><div class="class-row">'+previousFeeRows.map(row=>'<p><b>'+safe(row.academic_years?.name||"Previous Session")+'</b> · '+safe(row.fee_title||"Fee")+' · Remaining: <strong>'+formatAmount(row.remaining)+'</strong></p>').join("")+'</div>' : ''}

          <h4>Payment History — Selected Session</h4>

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
          ` : "<p class='muted'>Payment history is not available yet.</p>"}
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
          ` : "<p class='muted'>Receipt history is not available yet.</p>"}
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
          ` : "<p class='muted'>Homework records are not available yet.</p>"}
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
          ` : "<p class='muted'>Examination results are not available yet.</p>"}
        </div>

      </div>
    `;
 
    const attendanceMonthHost = target.querySelector("[data-attendance-months]");
    if (attendanceMonthHost) {
      const monthGroups = new Map();
      attendance.forEach(item => {
        const key = String(item.attendance_date || "").slice(0, 7);
        if (!key) return;
        if (!monthGroups.has(key)) monthGroups.set(key, []);
        monthGroups.get(key).push(item);
      });
      attendanceMonthHost.innerHTML = [...monthGroups.entries()].sort((a,b) => b[0].localeCompare(a[0])).map(([month, rows], index) => {
        const label = new Date(month + "-01T00:00:00").toLocaleDateString("en-IN", { month: "long", year: "numeric" });
        const rowsHtml = rows.map(item => "<tr><td>" + safe(formatDate(item.attendance_date)) + "</td><td>" + safe(displayValue(item.status)) + "</td></tr>").join("");
        return "<details class=class-row " + (index === 0 ? "open" : "") + "><summary><b>" + safe(label) + "</b> · " + rows.length + " entries</summary><div class=profile-table-wrap><table><thead><tr><th>Date</th><th>Status</th></tr></thead><tbody>" + rowsHtml + "</tbody></table></div></details>";
      }).join("") || "<p class=muted>Attendance records are not available yet.</p>";
    }

    const feeEditor = target.querySelector("[data-student-fee-editor]");
    feeEditor?.querySelector("[data-add-student-payment]")?.addEventListener("click", async () => {
      const amount_paid = Number(feeEditor.querySelector("[data-payment-amount]").value);
      const payment_date = feeEditor.querySelector("[data-payment-date]").value;
      const payment_method = feeEditor.querySelector("[data-payment-method]").value;
      const receipt_number = feeEditor.querySelector("[data-payment-receipt]").value.trim() || null;
      const message = feeEditor.querySelector("[data-payment-message]");
      if (!Number.isFinite(amount_paid) || amount_paid <= 0 || !payment_date) { message.textContent = "Enter a valid amount and payment date."; return; }
      try {
        const { data, error } = await sb.rpc("record_student_fee_payment", {
          p_student_id: studentId, p_amount: amount_paid, p_payment_date: payment_date,
          p_payment_method: payment_method, p_receipt_number: receipt_number
        });
        if (error) throw error;
        message.textContent = "Payment saved. Applied to fees: " + formatAmount(data?.amount_applied || 0) + " · Advance balance: " + formatAmount(data?.advance_credit_added || 0);
        await showCompleteStudentProfile(studentId, targetId);
      } catch (error) { message.textContent = getErrorMessage(error); }
    });

    target.querySelector("[data-edit-student]")?.addEventListener("click", () => editStudentProfile(studentId, targetId));

  } catch (error) {
    target.innerHTML = `
      <div class="panel">
        <h3>Profile could not be loaded</h3>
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
  panel.textContent = "Loading the student edit form...";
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
      '<h3>Edit Student Details</h3><p class="muted">Student details will be updated; attendance, fees, homework, and results history will be preserved.</p>' +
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
      '<label><input type="checkbox" id="editUseGuardian" style="width:auto" '+(!student.father_name && !student.mother_name ? 'checked' : '')+'> Father and Mother details are unavailable — add or edit guardian details</label>' +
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
      if(!payload.admission_number||!payload.full_name){status.textContent="Admission number and student name are required.";if(button)button.disabled=false;return;}
      if(String(student.status).toLowerCase()==="left" && payload.status!=="left" && !confirm("This student is marked as School Left. Changing the status may reactivate or deactivate the student record. Are you sure you want to change the status?")){if(button)button.disabled=false;return;}
      status.textContent="Saving...";
      try{
        const {error}=await sb.from("students").update(payload).eq("id",studentId);
        if(error)throw error;
        await loadStudents();
        await showCompleteStudentProfile(studentId,targetId);
      }catch(error){status.textContent="Update failed: "+getErrorMessage(error);if(button)button.disabled=false;}
    });
  }catch(error){panel.textContent="Could not load the edit form: "+getErrorMessage(error);}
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

  info.textContent = "Searching for a family using this mobile number...";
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
      info.innerHTML = '<p class="error">Multiple family records were found for this number. Verify the duplicate records before creating a new account.</p>';
      return;
    }
    if (!matches.length) {
      info.innerHTML = '<p class="muted">No parent login was found for this number. A new mobile login will be created.</p>';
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
      '<p class="success">The selected students will be added to this existing mobile login. No new password will be generated.</p></div>';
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
    result.textContent = "Enter the parent's name and a valid 10-digit mobile number.";
    return;
  }
  if (!student_ids.length) {
    result.textContent = "Select at least one student.";
    return;
  }

  const existing = !!familyLookup && familyLookup.phoneKey === normalizePhone(phone).slice(-10);
  const prompt = existing
    ? "Add the selected children to this mobile login? The existing login and password will remain unchanged."
    : "Create a new Parent Login for this mobile number?";
  if (!confirm(prompt)) return;

  result.textContent = existing ? "Adding children to the existing mobile login..." : "Creating the parent mobile login...";
  try {
    const { data, error } = await sb.functions.invoke("create-user-account", {
      body: { full_name, phone, student_ids, relation }
    });
    if (error) throw error;
    if (!data?.success) throw new Error(data?.error || data?.message || "The parent login process failed.");

    if (data.existing_account) {
      result.innerHTML = '<div class="panel"><h3 class="success">Existing Family Updated</h3>' +
        '<p><b>Family:</b> ' + safe(data.full_name) + '</p>' +
        '<p><b>Mobile Login:</b> ' + safe(data.login_mobile) + '</p>' +
        '<p><b>Total linked children:</b> ' + safe(data.student_count) + '</p>' +
        '<p><b>Newly linked children:</b> ' + safe(data.added_count) + '</p>' +
        '<p>The existing family login and password will remain in use. No new password was created.</p></div>';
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
          <p class="muted">Share this password securely with the family now. The original password cannot be retrieved later.</p>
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
      .catch(() => alert("Select the password and copy it."));
  } else {
    document.execCommand("copy");
    alert("Password copied.");
  }
}

function copyResetFamilyPassword() {
  const input=document.getElementById("resetFamilyNewPassword");
  if(!input)return;
  input.select();input.setSelectionRange(0,99999);
  if(navigator.clipboard?.writeText)navigator.clipboard.writeText(input.value).then(()=>alert("Password copied.")).catch(()=>alert("Select the password and copy it."));
  else{document.execCommand("copy");alert("Password copied.");}
}

function copyTeacherTempPassword(){const input=document.getElementById("newTeacherTempPassword");if(!input)return;input.select();input.setSelectionRange(0,99999);if(navigator.clipboard?.writeText)navigator.clipboard.writeText(input.value).then(()=>alert("Password copied.")).catch(()=>alert("Select the text and copy it."));else{document.execCommand("copy");alert("Password copied.");}}

// CLASSES MANAGEMENT

async function openClasses(content) {
  if (!hasRole("principal")) {
    content.textContent = "You do not have permission to perform this action.";
    return;
  }
  const historicalView = isHistoricalAcademicYearView();
  const viewYear = await getViewAcademicYear();

  content.innerHTML = `
    <h2>Classes Management — ${safe(viewYear?.name || "Academic Session")}</h2>
    <p>Manage classes and sections for the selected academic year.</p>
    ${historicalView ? '<p class="muted">Historical session classes are shown read-only. Switch to the Active Session to add or update classes.</p>' : ''}

    ${historicalView ? '' : `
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
        <input id="sectionName" placeholder="A / B / C / D" required maxlength="5">
        <button type="submit">Add Class / Section</button>
      </form>
      <p id="classMessage"></p>
    `}
    <div id="classList">Loading classes...</div>
  `;

  async function loadClasses() {
    const list = document.getElementById("classList");
    if (!list) return;

    try {
      const year = await getViewAcademicYear();

      if (!year) {
        list.textContent = "No academic year was found.";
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
          ${historicalView ? '<span class="muted">Read Only</span>' : '<button onclick="toggleClass(\''+safe(c.id)+'\','+Boolean(c.is_active)+')">'+(c.is_active ? "Deactivate" : "Activate")+'</button>'}
        </div>
      `).join("") || "<p>No classes found yet.</p>";

    } catch (error) {
      list.textContent = getErrorMessage(error);
    }
  }

  if (!historicalView) document.getElementById("classForm")
    .addEventListener("submit", async event => {
      event.preventDefault();

      const class_name = document.getElementById("className").value;
      const section = document.getElementById("sectionName")
        .value.trim().toUpperCase();

      const message = document.getElementById("classMessage");

      if (!/^[A-Z0-9]{1,5}$/.test(section)) {
        message.textContent = "Use letters and numbers only in the section name.";
        return;
      }

      try {
        const year = await getActiveAcademicYear();

        if (!year || isHistoricalAcademicYearView()) {
          message.textContent = "Switch to the Active Session before adding classes.";
          return;
        }

        const { error } = await sb.from("classes").insert({
          academic_year_id: year.id,
          class_name,
          section,
          is_active: true
        });

        if (error) throw error;

        message.textContent = "Class / section added successfully!";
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
    content.textContent = "You do not have permission to perform this action.";
    return;
  }
  if (hasRole("teacher")) {
    const { data, error } = await sb.from("teacher_assignments")
      .select("id").eq("teacher_user_id", currentProfile.user_id)
      .eq("is_class_incharge", true).limit(1);
    if (error) throw error;
    if (!(data || []).length) {
      content.innerHTML = '<div class="panel"><h2>Homework Cleanup</h2><p>This feature is available only to the Class In-charge teacher. You can view homework for your assigned class in the Homework section.</p></div>';
      return;
    }
  }

  content.innerHTML = `
    <h2>Monthly Homework Cleanup</h2>
    <p>Preview the selected month's homework before deleting it.</p>

    <div class="cleanup-warning">
      Warning: Deleted homework cannot be restored.
      Check the records first.
    </div>

    <label>Select Month</label>
    <input type="month" id="cleanupMonth">

    <button id="previewCleanupButton"
      onclick="previewHomeworkCleanup()">
      Preview Homework
    </button>

    <div id="cleanupPreview">
      <p>Select a month to preview the records.</p>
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
      throw new Error("Select a valid month.");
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
        preview.textContent = "You are not the Class In-charge for this class.";
        return;
      }

      query = query.in("class_id", ids);
    }

    const records = [];
    let offset = 0;
    const pageSize = 1000;
    while (true) {
      const { data, error } = await query.range(offset, offset + pageSize - 1);
      if (error) throw error;
      const page = data || [];
      records.push(...page);
      if (page.length < pageSize) break;
      offset += pageSize;
    }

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
      `).join("") || "<p>No records found.</p>"}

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
    month + " Do you want to permanently delete this homework? This action cannot be undone."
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
  if (pending.length && !confirm(pending.length + " offline changes have not synced yet. They will remain on this device after logout. Sign in to the same account again to sync them. Do you want to log out?")) return;
  const { error } = await sb.auth.signOut({ scope: "local" });

  if (error) {
    alert(error.message);
    return;
  }

  if (noticeRealtimeChannel) {
    await sb.removeChannel(noticeRealtimeChannel);
    noticeRealtimeChannel = null;
  }
  if (timetableRealtimeChannel) { await sb.removeChannel(timetableRealtimeChannel); timetableRealtimeChannel=null; }
  await window.JLPSOffline?.clearUserSnapshots().catch(()=>{});
  currentProfile = null;
  resetProfileState();
  window.location.reload();
}

// OPEN A MODULE REQUESTED BY A PUSH NOTIFICATION LINK
async function openRequestedPortalModule(profile) {
  const requested = new URLSearchParams(window.location.search).get("open");
  if (requested === "timetable" && profile?.role === "teacher") await openModule("Timetable");
  if (requested === "notices" && ["parent","teacher","principal"].includes(profile?.role)) await openModule("Notices");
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
await openRequestedPortalModule(profile);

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
    const year = await getViewAcademicYear();
    if (!year) return [];
    if (principal) {
      try {
        let query = sb.from("classes").select("id,class_name,section")
          .eq("academic_year_id", year.id);
        if (year.is_active || !isHistoricalAcademicYearView()) query = query.eq("is_active", true);
        const r = await query.order("class_name");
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
    const attendanceViewYear=await getViewAcademicYear();
    const historicalAttendance=isHistoricalAcademicYearView();
    if(parent){
      content.innerHTML='<h2>📅 Child Attendance</h2><div class="panel"><p>Select a child to see every date\'s attendance separately.</p><label>Child</label><select id="parentAttendanceChild"><option value="">Select child</option></select><div id="parentAttendanceSummary"></div><div id="parentAttendanceDates"></div></div>';
      const childSelect=document.getElementById("parentAttendanceChild");
      const summary=document.getElementById("parentAttendanceSummary");
      const datesBox=document.getElementById("parentAttendanceDates");
      try{
        const {data:parentRow,error:parentError}=await sb.from("parents").select("id").eq("user_id",currentProfile.user_id).single();
        if(parentError)throw parentError;
        const {data:links,error:linksError}=await sb.from("parent_students").select("students(id,full_name,admission_number,classes(class_name,section))").eq("parent_id",parentRow.id);
        if(linksError)throw linksError;
        const children=(links||[]).map(x=>x.students).filter(Boolean);
        childSelect.innerHTML='<option value="">Select child</option>'+children.map(x=>'<option value="'+safe(x.id)+'">'+safe(x.full_name)+' — '+safe(x.classes?.class_name||"Class not assigned")+' '+safe(x.classes?.section||"")+'</option>').join("");
        const loadParentAttendance=async()=>{
          const studentId=childSelect.value;
          summary.innerHTML="";datesBox.innerHTML="";
          if(!studentId){datesBox.textContent="Please select a child.";return;}
          datesBox.textContent="Loading attendance by date...";
          try{
            const {data:rows,error}=await sb.from("attendance").select("attendance_date,status").eq("student_id",studentId).order("attendance_date",{ascending:false}).limit(2000);
            if(error)throw error;
            const records=rows||[];
            const present=records.filter(x=>String(x.status).toLowerCase()==="present").length;
            const absent=records.filter(x=>String(x.status).toLowerCase()==="absent").length;
            const percent=records.length?Math.round(present/records.length*100):0;
            summary.innerHTML='<div class="profile-stats"><div><b>'+records.length+'</b><span>Total Attendance Days</span></div><div><b>'+present+'</b><span>Present</span></div><div><b>'+absent+'</b><span>Absent</span></div><div><b>'+percent+'%</b><span>Attendance</span></div></div>';
            datesBox.innerHTML='<h3>Daily Attendance Record</h3>'+records.map(x=>'<div class="class-row" style="display:flex;justify-content:space-between;gap:12px;align-items:center"><b>'+safe(formatDate(x.attendance_date))+'</b><strong style="color:'+(String(x.status).toLowerCase()==="present"?"#15803d":"#b91c1c")+'">'+safe(String(x.status||"Not marked").toUpperCase())+'</strong></div>').join("")||"<p>No attendance has been recorded for this child yet.</p>";
          }catch(e){datesBox.textContent="Attendance could not be loaded: "+getErrorMessage(e);}
        };
        childSelect.addEventListener("change",loadParentAttendance);
        if(children.length===1){childSelect.value=children[0].id;await loadParentAttendance();}
      }catch(e){datesBox.textContent="Parent attendance error: "+getErrorMessage(e);}
      return;
    }
    content.innerHTML='<h2>Attendance Management — '+safe(attendanceViewYear?.name||"Academic Session")+'</h2>'+
      (!parent&&!historicalAttendance?'<div class="panel"><h3>Mark / Update Attendance</h3><label>Class</label><select id="attClass"></select><label>Date</label><input id="attDate" type="date" value="'+today+'"><div id="attRoster">Select a class.</div><button id="saveAttendance" disabled>Save Attendance</button><p id="attMessage"></p></div>':'')+
      '<div class="panel"><h3>Attendance History</h3>'+
      (!parent?'<label>History Class</label><select id="attHistoryClass"></select>':'')+
      '<div id="attHistory">Loading...</div><div id="attHistoryDetails"></div></div>';
    if(!parent&&!historicalAttendance){
      const classes=await classesForUser(), sel=document.getElementById("attClass");sel.innerHTML=optionClasses(classes);
      const loadRoster=async()=>{
        const cid=sel.value,date=document.getElementById("attDate").value,box=document.getElementById("attRoster"),save=document.getElementById("saveAttendance");
        if(!cid||!date){box.textContent="Select a class and date.";save.disabled=true;return;}
        box.textContent="Loading students...";
        try{
          let sr,ar;
          try {
            [sr,ar]=await Promise.all([
              sb.from("student_enrollments").select("students!inner(id,full_name,admission_number,roll_number,status)")
                .eq("academic_year_id",attendanceViewYear.id).eq("class_id",cid)
                .in("enrollment_status",["active","completed","left","transferred"]),
              sb.from("attendance").select("student_id,status").eq("class_id",cid).eq("attendance_date",date)
            ]);
            if(sr.error)throw sr.error;if(ar.error)throw ar.error;
            await window.JLPSOffline?.snapshot("roster:"+cid,sr.data||[]);
            await window.JLPSOffline?.snapshot("attendance:"+cid+":"+date,ar.data||[]);
          } catch(fetchError) {
            if(!window.JLPSOffline?.isNetworkError(fetchError))throw fetchError;
            sr={data:await window.JLPSOffline?.snapshot("roster:"+cid)||[]};
            ar={data:await window.JLPSOffline?.snapshot("attendance:"+cid+":"+date)||[]};
            if(!sr.data.length)throw new Error("The student roster for this class is not available in the offline cache. Open Attendance once while online.");
          }
          const roster=(sr.data||[]).map(item=>item.students).filter(Boolean);
          const map=new Map((ar.data||[]).map(x=>[x.student_id,x.status]));
          box.innerHTML=roster.map(student=>{
            const current=map.get(student.id)||"present";
            return '<div class="class-row attendance-row" data-id="'+safe(student.id)+'" style="display:flex;align-items:center;gap:8px;flex-wrap:nowrap">'+
              '<strong class="attendance-roll">#'+safe(student.roll_number??"—")+'</strong>'+
              '<b class="attendance-student-name">'+safe(student.full_name)+'</b>'+
              '<label class="attendance-choice"><input type="radio" class="att-status" name="att-'+safe(student.id)+'" value="absent" '+(current==="absent"?"checked":"")+'> Absent</label>'+
              '<label class="attendance-choice"><input type="radio" class="att-status" name="att-'+safe(student.id)+'" value="present" '+(current!=="absent"?"checked":"")+'> Present</label>'+
            '</div>';
          }).join("")||"<p>No enrolled students.</p>";
          save.disabled=!roster.length;
        }catch(e){box.textContent=getErrorMessage(e);save.disabled=true;}
      };
      sel.addEventListener("change",loadRoster);document.getElementById("attDate").addEventListener("change",loadRoster);
      document.getElementById("saveAttendance").addEventListener("click",async()=>{
        const rows=[...document.querySelectorAll(".attendance-row")],button=document.getElementById("saveAttendance");
        if(!rows.length)return;button.disabled=true;msg("attMessage","Saving attendance...");
        try{
          const records=rows.map(r=>({student_id:r.dataset.id,class_id:sel.value,attendance_date:document.getElementById("attDate").value,status:r.querySelector(".att-status:checked")?.value||"present",marked_by:currentProfile.user_id}));
          const saved=await window.JLPSOffline.save("attendance",records,"student_id,attendance_date");
          let alertStatus="";
          if(!saved.offline){
            try{
              const {data:alertResult,error:alertError}=await sb.functions.invoke("send-attendance-alert",{
                body:{class_id:sel.value,attendance_date:document.getElementById("attDate").value,academic_year_id:attendanceViewYear.id}
              });
              if(alertError)throw alertError;
              if(!alertResult?.success)throw new Error(alertResult?.error||"Attendance alert delivery did not complete.");
              alertStatus=" Parent and teacher portal notices created; push alerts sent to "+Number(alertResult.sent||0)+" devices.";
            }catch(alertError){
              console.warn("Attendance saved, but parent/teacher alert could not be sent:",alertError);
              alertStatus=" Attendance saved, but parent/teacher alerts could not be sent: "+getErrorMessage(alertError);
            }
          }
          msg("attMessage",records.length+" attendance "+(saved.offline?"was saved on this device and will sync when internet is available.":"was saved successfully.")+alertStatus);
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
      if(!parent&&!classId){box.textContent="Select a class to view attendance history.";return;}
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
        return '<button type="button" class="class-row att-history-date" data-date="'+safe(date)+'" style="display:block;width:100%;text-align:left;margin:6px 0"><b>'+safe(formatDate(date))+'</b><p>'+present+' Present · '+absent+' Absent · '+items.length+' Total</p><small>View the complete list for this date →</small></button>';
      }).join("")||"<p>No attendance history was found for this class.</p>";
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
    const homeworkViewYear=await getViewAcademicYear();
    const historicalHomework=isHistoricalAcademicYearView();
    const homeworkSubjects = [
      "Hindi","English","Mathematics","Science","SST","GK","GS",
      "Computer","Sanskrit","EVS","Urdu","Drawing / Art","Art & Craft",
      "Moral Science","Value Education","Physical Education","Library","Other Subject"
    ];
    content.innerHTML='<h2>Homework & Assignments</h2>'+
      (!parent&&!historicalHomework?'<div class="panel"><h3>One-time Combined Homework</h3><p class="muted">Choose a class, tick the subjects that need homework, and enter the work for each. All selected subjects will be published together.</p><label>Class</label><select id="hwClass"></select><label>Homework Date</label><input id="hwDate" type="date" required><div id="hwSubjectList" class="homework-subject-list"></div><button id="saveHomework" type="button">Publish All Selected Subjects Together</button><p id="hwMessage" role="status"></p></div>':'')+
      '<div class="panel"><h3>'+(parent?'Homework for Your Children':'Published Homework')+'</h3><div id="hwList">Loading...</div></div>';
    if(!parent&&!historicalHomework){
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
        const due_date=document.getElementById("hwDate").value||null;
        const selected=[...subjectBox.querySelectorAll(".hwSubjectCheck:checked")];
        if(!due_date){msg("hwMessage","Please select the homework date.",true);return;}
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
          msg("hwMessage",saved.offline?"Homework was saved on this device and will sync when internet is available.":"All selected subjects have been published together.");
          subjectBox.querySelectorAll(".hwSubjectCheck").forEach(check=>{check.checked=false;});
          subjectBox.querySelectorAll(".hwSubjectText,.hwSubjectName").forEach(area=>{area.value="";area.disabled=true;});
          document.getElementById("hwDate").value="";
          await loadHomework();
        }catch(e){msg("hwMessage",getErrorMessage(e),true);}
        finally{button.disabled=false;button.textContent="Publish All Selected Subjects Together";}
      });
    }
    async function loadHomework(){
      let data;
      try {
        data=[];let offset=0;const pageSize=1000;
        while(true){
          let homeworkQuery=sb.from("homework")
            .select("id,batch_id,class_id,title,subject,description,due_date,created_at,classes(class_name,section)")
            .order("created_at",{ascending:false});
          if(!parent){
            const visibleClasses=await classesForUser();
            const visibleClassIds=visibleClasses.map(item=>item.id);
            if(!visibleClassIds.length)break;
            homeworkQuery=homeworkQuery.in("class_id",visibleClassIds);
          }
          const page=await homeworkQuery.range(offset,offset+pageSize-1);
          if(page.error)throw page.error;const rows=page.data||[];data.push(...rows);if(rows.length<pageSize)break;offset+=pageSize;
        }
        await window.JLPSOffline?.snapshot("homework:"+homeworkViewYear.id,data);
      } catch(fetchError) {
        if(!window.JLPSOffline?.isNetworkError(fetchError))throw fetchError;
        data=await window.JLPSOffline?.snapshot("homework:"+homeworkViewYear.id)||[];
      }
      const grouped=new Map();
      (data||[]).forEach(item=>{
        const key=item.batch_id||("legacy:"+item.class_id+":"+item.created_at);
        if(!grouped.has(key))grouped.set(key,{batch_id:item.batch_id,created_at:item.created_at,due_date:item.due_date,class_id:item.class_id,classes:item.classes,items:[]});
        grouped.get(key).items.push(item);
      });
      const batchList=[...grouped.values()].sort((a,b)=>String(b.created_at||"").localeCompare(String(a.created_at||"")));
      const batchCounts=new Map();
      const batches=batchList.filter(batch=>{
        const count=batchCounts.get(batch.class_id)||0;
        if(count>=5)return false;
        batchCounts.set(batch.class_id,count+1);
        return true;
      });
      document.getElementById("hwList").innerHTML=batches.map(batch=>
        '<article class="homework-batch-card"><div class="homework-batch-heading"><b>'+safe((batch.classes?.class_name||"Class")+" "+(batch.classes?.section||""))+'</b><small>'+safe(formatDate(batch.created_at))+'</small></div>'+
        '<p class="muted">Date: '+safe(formatDate(batch.due_date))+'</p>'+
        batch.items.map(item=>'<div class="homework-batch-subject"><b>'+safe(item.subject)+'</b><p>'+safe(item.description||"")+'</p></div>').join("")+
        '</article>'
      ).join("")||"<p>No homework available.</p>";
    }
    await loadHomework();return;
  }

  if(moduleName==="Fees"){
    const currentMonth=today.slice(0,7);
    const activeFeeYear=await getViewAcademicYear();
    const historicalFeeView=isHistoricalAcademicYearView();
    if(!activeFeeYear)throw new Error("No academic session was found. Select or activate an academic session first.");
    content.innerHTML='<h2>'+(teacher?'Assigned Class Fee Records — View Only':'Fees & Advance')+' — '+safe(activeFeeYear.name)+'</h2>'+
      (!historicalFeeView&&principal?'<div class="panel"><h3>Annual Admission Fee — Class-wise</h3><p class="muted">Active Session: <b>'+safe(activeFeeYear.name)+'</b>. The admission fee is charged once per active student in each academic session. Set the annual rate for each class. The fee is created automatically for new admissions; use the Generate button below for existing students. Duplicate fees will not be created within a session.</p><label>Class — '+safe(activeFeeYear.name)+'</label><select id="admissionScheduleClass"></select><label>Annual Admission Fee (₹)</label><input id="admissionScheduleAmount" type="number" min="0" step="0.01"><button id="saveAdmissionSchedule">Save Annual Admission Fee</button><p id="admissionScheduleMessage"></p><button id="generateAnnualAdmissionFees" class="secondary">Generate / Check Annual Fees for This Session</button><p id="annualAdmissionGenerateMessage" class="muted">Generate this once for existing active students. Repeating it will not create duplicate fees.</p><div id="admissionScheduleList"></div></div>':'')+
      (!historicalFeeView&&principal?'<div class="panel"><h3>Session-wise Monthly Fee Setup</h3><p class="muted">Set each class monthly fee once for this academic session. The same saved rate is used for every month. You can edit rates any time; existing payments and receipts remain unchanged.</p><div id="feeScheduleList"></div><button id="saveFeeSchedule" type="button">Save All Class Fees</button><p id="feeScheduleMessage"></p><div style="margin-top:16px"><label for="monthlyFeeMonth">Select month to generate fees</label><input id="monthlyFeeMonth" type="month" value="'+currentMonth+'"><button id="generateMonthlyFees" class="secondary">Generate Selected Month Fees</button><p id="generateFeeMessage" class="muted">Choose January, February, or any month in the academic session, then generate fees for that month. Existing month records will not be duplicated.</p></div></div>':'')+
 
      (principal&&!historicalFeeView?'<div class="panel"><h3>Record Fee Payment</h3><p class="muted">Payments are applied to the oldest outstanding dues first. Any extra amount is saved as the student advance balance and automatically adjusted against the next monthly fee.</p><label>Student</label><select id="paymentStudent"></select><div id="studentFeeBalance" class="muted">Select a student.</div><label>Amount Received (₹)</label><input id="paymentAmount" type="number" min="0.01" step="0.01"><label>Payment Date</label><input id="paymentDate" type="date" value="'+today+'"><label>Method</label><select id="paymentMethod"><option>Cash</option><option>UPI</option><option>Bank Transfer</option><option>Cheque</option><option>Other</option></select><label>Receipt Number</label><input id="receiptNumber"><button id="recordPayment">Save Payment</button><p id="paymentMessage"></p></div>':'')+
      '<div class="panel"><h3>'+(teacher?'Assigned Class Fee Summary':'Fee Summary — '+safe(activeFeeYear.name))+'</h3><div id="feeSummary">Loading...</div></div>'+
      (principal?'<div class="panel"><h3>Previous Session Pending Balance</h3><p class="muted">Outstanding amounts carried from earlier sessions for students enrolled in '+safe(activeFeeYear.name)+'. Payments continue to apply to the original previous-session dues, so no duplicate fee record is created.</p><div id="feeCarryForwardSummary">Loading...</div></div>':'')+
      (principal?'<div class="panel"><h3>Advance Balances</h3><div id="advanceBalances">Loading...</div></div>':'')+
      '<div class="panel"><h3>Fee Ledger — Monthly & Annual</h3><div id="feeLedger">Loading...</div></div>'+
      ((principal||parent)?'<div class="panel"><h3>Payment Receipts</h3><div id="feeReceiptHistory">Loading...</div></div>':'');
    let feeRows=[],creditRows=[],students=[];
    if(principal){
      const currentSessionStudents=await sb.from("student_enrollments")
        .select("students!inner(id,full_name,admission_number)")
        .eq("academic_year_id",activeFeeYear.id)
        .in("enrollment_status",["active","completed","left","transferred"])
        .order("created_at",{ascending:true});
      if(currentSessionStudents.error)throw currentSessionStudents.error;
      students=(currentSessionStudents.data||[]).map(item=>item.students).filter(Boolean);
    }
    if(principal && !historicalFeeView){
      let classQuery=sb.from("classes").select("id,class_name,section,academic_year_id,is_active")
        .eq("academic_year_id",activeFeeYear.id).order("class_name").order("section");
      if(!historicalFeeView)classQuery=classQuery.eq("is_active",true);
      const {data:classRows,error:classError}=await classQuery;
      if(classError)throw classError;
      const classes=classRows||[];
      const classOptions='<option value="">Select class</option>'+classes.map(c=>'<option value="'+safe(c.id)+'">'+safe(c.class_name)+' '+safe(c.section||'')+'</option>').join("");
      const studentOptions='<option value="">Select student</option>'+students.map(st=>'<option value="'+safe(st.id)+'">'+safe(st.full_name)+' · '+safe(st.admission_number||'')+'</option>').join("");
      if(!historicalFeeView)document.getElementById("admissionScheduleClass").innerHTML=classOptions;
      async function loadAdmissionFeeSettings(){
        const {data,error}=await sb.from("class_admission_fee_schedules")
          .select("id,amount,classes(class_name,section),academic_years(name)")
          .eq("academic_year_id",activeFeeYear.id).order("created_at",{ascending:false});
        if(error)throw error;
        document.getElementById("admissionScheduleList").innerHTML='<h4>Saved Annual Admission Fees</h4>'+((data||[]).map(x=>'<p class="class-row"><b>'+safe(x.classes?.class_name||'Class')+' '+safe(x.classes?.section||'')+'</b> · '+formatAmount(x.amount)+' / academic session · '+safe(x.academic_years?.name||'Session')+'</p>').join("")||'<p class="muted">The annual admission fee has not been configured yet.</p>');
      }
      document.getElementById("generateAnnualAdmissionFees").addEventListener("click",async()=>{
        const button=document.getElementById("generateAnnualAdmissionFees");button.disabled=true;
        try{const {data,error}=await sb.rpc("principal_generate_annual_admission_fees");if(error)throw error;msg("annualAdmissionGenerateMessage","Annual admission fee generation complete. New records: "+(data?.fees_created??0)+". Skipped (already generated, rate missing, or no active class/session): "+(data?.students_skipped??0)+".");await loadLedger();}catch(e){msg("annualAdmissionGenerateMessage",getErrorMessage(e),true);}finally{button.disabled=false;}
      });
      document.getElementById("saveAdmissionSchedule").addEventListener("click",async()=>{
        const class_id=document.getElementById("admissionScheduleClass").value,amount=Number(document.getElementById("admissionScheduleAmount").value),cls=classes.find(x=>x.id===class_id);
        if(!cls||!Number.isFinite(amount)||amount<0){msg("admissionScheduleMessage","Select a class and enter a valid admission fee amount.",true);return;}
        try{const {error}=await sb.from("class_admission_fee_schedules").upsert({class_id,academic_year_id:cls.academic_year_id,amount,created_by:(await sb.auth.getUser()).data.user?.id},{onConflict:"class_id,academic_year_id"});if(error)throw error;msg("admissionScheduleMessage","Annual admission fee saved successfully.");document.getElementById("admissionScheduleAmount").value="";await loadAdmissionFeeSettings();}catch(e){msg("admissionScheduleMessage",getErrorMessage(e),true);}
      });
       if(!historicalFeeView)document.getElementById("paymentStudent").innerHTML=studentOptions;
      async function loadFeeSettings(){
        const {data:schedules,error}=await sb.from("class_fee_schedules")
          .select("id,class_id,academic_year_id,monthly_amount,effective_month,classes(class_name,section),academic_years(name)")
          .eq("academic_year_id",activeFeeYear.id).order("effective_month",{ascending:false});
        if(error)throw error;
        const scheduleRows=schedules||[];
        const savedByClass=new Map();
        scheduleRows.forEach(x=>{if(!savedByClass.has(x.class_id))savedByClass.set(x.class_id,x);});
        document.getElementById("feeScheduleList").innerHTML='<h4>Monthly Fee by Class — '+safe(activeFeeYear.name||'Selected Session')+'</h4><div style="overflow-x:auto"><table class="data-table"><thead><tr><th>Class</th><th>Monthly Fee (₹)</th><th>Current Saved Rate</th></tr></thead><tbody>'+classes.map(cls=>{const saved=savedByClass.get(cls.id);return '<tr><td><b>'+safe(cls.class_name)+' '+safe(cls.section||'')+'</b></td><td><input type="number" min="0" step="0.01" inputmode="decimal" data-class-fee-amount="'+safe(cls.id)+'" value="'+(saved?safe(saved.monthly_amount):'')+'" placeholder="Enter amount" style="max-width:150px"></td><td>'+(saved?formatAmount(saved.monthly_amount)+' / month':'<span class="muted">Not set</span>')+'</td></tr>';}).join('')+'</tbody></table></div>';
       }
      document.getElementById("saveFeeSchedule").addEventListener("click",async()=>{
        const button=document.getElementById("saveFeeSchedule");if(button.disabled)return;
        const entries=classes.map(cls=>({cls,input:document.querySelector('[data-class-fee-amount="'+cls.id+'"]')})).filter(x=>x.input&&x.input.value.trim()!=="");
        if(!entries.length){msg("feeScheduleMessage","Enter at least one class monthly fee before saving.",true);return;}
        for(const entry of entries){const amount=Number(entry.input.value);if(!Number.isFinite(amount)||amount<0){msg("feeScheduleMessage","Enter a valid non-negative fee for every filled class.",true);return;}}
        button.disabled=true;
        try{
          const payload=entries.map(entry=>({class_id:entry.cls.id,monthly_amount:Number(entry.input.value)}));
          const {data,error}=await sb.rpc("principal_save_class_fee_schedules",{p_schedules:payload});
          if(error)throw error;
          msg("feeScheduleMessage",(data?.saved_count||0)+" class monthly rates saved together for this academic session. Earlier generated fee records remain unchanged.");
          await loadFeeSettings();
        }catch(e){msg("feeScheduleMessage",getErrorMessage(e),true);}finally{button.disabled=false;}
      });
       document.getElementById("generateMonthlyFees").addEventListener("click",async()=>{
        const button=document.getElementById("generateMonthlyFees"),selectedMonth=document.getElementById("monthlyFeeMonth").value;
        if(!selectedMonth){msg("generateFeeMessage","Please select the month whose fees you want to generate.",true);return;}
        const yearResult=await sb.from("academic_years").select("start_date,end_date").eq("id",classes[0]?.academic_year_id||"").maybeSingle();
        if(yearResult.error)throw yearResult.error;
        if(yearResult.data&&(selectedMonth<yearResult.data.start_date.slice(0,7)||selectedMonth>yearResult.data.end_date.slice(0,7))){msg("generateFeeMessage","Choose a month within the active academic session.",true);return;}
        button.disabled=true;
        try{const {data,error}=await sb.rpc("principal_generate_monthly_fees",{p_fee_month:selectedMonth+"-01"});if(error)throw error;msg("generateFeeMessage",selectedMonth+" fees processed. New fee records: "+(data?.fees_created??0)+". Advance credit allocations: "+(data?.credit_allocations??0)+". Existing fees were not duplicated.");await loadLedger();}catch(e){msg("generateFeeMessage",getErrorMessage(e),true);}finally{button.disabled=false;}
      });
      document.getElementById("recordPayment").addEventListener("click",async()=>{
        const button=document.getElementById("recordPayment");
        if(button.disabled)return;
        const student_id=document.getElementById("paymentStudent").value,amount_paid=Number(document.getElementById("paymentAmount").value),payment_date=document.getElementById("paymentDate").value,payment_method=document.getElementById("paymentMethod").value,receipt_number=document.getElementById("receiptNumber").value.trim()||null;
        if(!student_id||!Number.isFinite(amount_paid)||amount_paid<=0||!payment_date){msg("paymentMessage","Student, a valid amount, and payment date are required.",true);return;}
        button.disabled=true;
        try{const {data,error}=await sb.rpc("record_student_fee_payment",{p_student_id:student_id,p_amount:amount_paid,p_payment_date:payment_date,p_payment_method:payment_method,p_receipt_number:receipt_number});if(error)throw error;msg("paymentMessage","Payment saved. "+formatAmount(data.amount_applied||0)+" was applied to previous fees, and "+formatAmount(data.advance_credit_added||0)+" was added to the advance balance.");document.getElementById("paymentAmount").value="";document.getElementById("receiptNumber").value="";await loadLedger();}catch(e){msg("paymentMessage",getErrorMessage(e),true);}finally{button.disabled=false;}
      });
      await loadAdmissionFeeSettings();
      await loadFeeSettings();
    }
    async function loadLedger(){
      const viewYear=await getViewAcademicYear();
      if(!viewYear)throw new Error("No academic session is selected.");
      feeRows=[];let feeOffset=0;const feePageSize=1000;
      while(true){
        let query=sb.from("fee_records").select("id,fee_title,fee_type,amount,due_date,fee_month,academic_year_id,students(id,full_name,admission_number,classes(class_name,section)),fee_payments(amount_paid,payment_date,payment_method,receipt_number)");
        if(!parent)query=query.eq("academic_year_id",viewYear.id);
        const page=await query.order("fee_month",{ascending:false,nullsFirst:false}).order("created_at",{ascending:false}).range(feeOffset,feeOffset+feePageSize-1);
        if(page.error)throw page.error;
        const rows=page.data||[];feeRows.push(...rows);if(rows.length<feePageSize)break;feeOffset+=feePageSize;
      }

      let carryForwardRows=[];
      const currentSessionStudentIds=students.map(item=>item.id).filter(Boolean);
      if(principal&&currentSessionStudentIds.length){
        let previousOffset=0;const previousPageSize=1000;
        while(true){
          const page=await sb.from("fee_records")
            .select("id,student_id,fee_title,amount,academic_year_id,academic_years(name,start_date),students(id,full_name,admission_number),fee_payments(amount_paid)")
            .in("student_id",currentSessionStudentIds)
            .neq("academic_year_id",viewYear.id)
            .range(previousOffset,previousOffset+previousPageSize-1);
          if(page.error)throw page.error;
          const rows=page.data||[];
          carryForwardRows.push(...rows);
          if(rows.length<previousPageSize)break;
          previousOffset+=previousPageSize;
        }
        carryForwardRows=carryForwardRows.filter(item=>
          item.academic_years?.start_date && viewYear.start_date &&
          item.academic_years.start_date < viewYear.start_date
        );
      }

      const carryForwardByStudent=new Map();
      carryForwardRows.forEach(item=>{
        const paid=(item.fee_payments||[]).reduce((sum,p)=>sum+Number(p.amount_paid||0),0);
        const remaining=Math.max(0,Number(item.amount||0)-paid);
        if(!remaining)return;
        const student=item.students;
        if(!student?.id)return;
        const entry=carryForwardByStudent.get(student.id)||{student,remaining:0,years:new Map()};
        entry.remaining+=remaining;
        const yearName=item.academic_years?.name||"Previous Session";
        entry.years.set(yearName,(entry.years.get(yearName)||0)+remaining);
        carryForwardByStudent.set(student.id,entry);
      });

      let receiptRows=[];
      if(parent || (principal && currentSessionStudentIds.length)){
        let receiptOffset=0;const receiptPageSize=1000;
        while(true){
          let receiptQuery=sb.from("fee_receipts").select("id,student_id,amount_received,amount_applied,amount_credited,payment_date,payment_method,receipt_number,created_at,students(full_name,admission_number)");
          if(principal)receiptQuery=receiptQuery.in("student_id",currentSessionStudentIds);
          const receipts=await receiptQuery.order("payment_date",{ascending:false}).order("created_at",{ascending:false}).range(receiptOffset,receiptOffset+receiptPageSize-1);
          if(receipts.error)throw receipts.error;const rows=receipts.data||[];receiptRows.push(...rows);if(rows.length<receiptPageSize)break;receiptOffset+=receiptPageSize;
        }
      }
      if(principal && currentSessionStudentIds.length){
        let creditQuery=sb.from("student_fee_credits").select("id,student_id,original_amount,remaining_amount,students(full_name,admission_number)").gt("remaining_amount",0).order("created_at");
        creditQuery=creditQuery.in("student_id",currentSessionStudentIds);
        const cr=await creditQuery;if(cr.error)throw cr.error;creditRows=cr.data||[];
      }

      let currentFeeTotal=0,currentPaidTotal=0;
      feeRows.forEach(item=>{
        currentFeeTotal+=Number(item.amount||0);
        currentPaidTotal+=(item.fee_payments||[]).reduce((sum,p)=>sum+Number(p.amount_paid||0),0);
      });
      const previousPendingTotal=[...carryForwardByStudent.values()].reduce((sum,item)=>sum+item.remaining,0);
      const currentPendingTotal=Math.max(0,currentFeeTotal-currentPaidTotal);
      const totalPending=currentPendingTotal+previousPendingTotal;
      const summaryTotalFee=currentFeeTotal+previousPendingTotal;
      document.getElementById("feeSummary").innerHTML='<div class="profile-grid"><div><b>Selected Session Fees</b><p>'+formatAmount(currentFeeTotal)+'</p></div><div><b>Previous Session Pending</b><p>'+formatAmount(previousPendingTotal)+'</p></div><div><b>Paid / Adjusted in Selected Session</b><p>'+formatAmount(currentPaidTotal)+'</p></div><div><b>Total Outstanding</b><p><strong>'+formatAmount(totalPending)+'</strong></p></div></div><p class="muted">'+(teacher?'Summary includes the fee records visible for your assigned classes.':'Previous-session arrears are calculated from original fee records after their recorded payments; the old records are not duplicated.')+'</p>';

      if(principal){
        const balances=new Map();
        feeRows.forEach(item=>{
          const student=item.students;if(!student?.id)return;
          const paid=(item.fee_payments||[]).reduce((sum,p)=>sum+Number(p.amount_paid||0),0);
          const entry=balances.get(student.id)||{student,remaining:0};
          entry.remaining+=Math.max(0,Number(item.amount)-paid);
          balances.set(student.id,entry);
        });
        carryForwardByStudent.forEach((entry,studentId)=>{
          const current=balances.get(studentId)||{student:entry.student,remaining:0};
          current.remaining+=entry.remaining;
          balances.set(studentId,current);
        });
        const creditByStudent=new Map();
        creditRows.forEach(c=>creditByStudent.set(c.student_id,(creditByStudent.get(c.student_id)||0)+Number(c.remaining_amount||0)));
        const paymentStudentSelect=document.getElementById("paymentStudent");
        if(paymentStudentSelect)paymentStudentSelect.innerHTML='<option value="">Select student</option>'+studentsForPaymentOptions();
        function studentsForPaymentOptions(){
          return [...new Map([...students,...feeRows.map(x=>x.students).filter(Boolean),...creditRows.map(x=>({id:x.student_id,full_name:x.students?.full_name,admission_number:x.students?.admission_number}))].filter(x=>x?.id).map(x=>[x.id,x])).values()]
            .sort((a,b)=>String(a.full_name).localeCompare(String(b.full_name)))
            .map(st=>'<option value="'+safe(st.id)+'">'+safe(st.full_name)+' · Due '+formatAmount(balances.get(st.id)?.remaining||0)+' · Advance '+formatAmount(creditByStudent.get(st.id)||0)+'</option>').join("");
        }
        const studentFeeBalanceLabel=document.getElementById("studentFeeBalance");
        if(studentFeeBalanceLabel)studentFeeBalanceLabel.textContent="Select a student.";
        const creditsByStudent=new Map();
        creditRows.forEach(c=>{
          const key=c.student_id;const v=creditsByStudent.get(key)||{name:c.students?.full_name||"Student",amount:0};
          v.amount+=Number(c.remaining_amount||0);creditsByStudent.set(key,v);
        });
        document.getElementById("advanceBalances").innerHTML=[...creditsByStudent.values()]
          .map(x=>'<p class="class-row"><b>'+safe(x.name)+'</b> · Advance Balance: <strong>'+formatAmount(x.amount)+'</strong></p>').join("")||'<p class="muted">No student has an advance balance yet.</p>';
        if(paymentStudentSelect)paymentStudentSelect.onchange=()=>{
          const id=paymentStudentSelect.value;
          const due=balances.get(id)?.remaining||0,advance=creditByStudent.get(id)||0;
          if(studentFeeBalanceLabel)studentFeeBalanceLabel.textContent=id?"Outstanding (including previous sessions): "+formatAmount(due)+" · Advance Balance: "+formatAmount(advance):"Select a student.";
        };
        const carryBox=document.getElementById("feeCarryForwardSummary");
        if(carryBox){
          const rows=[...carryForwardByStudent.values()].sort((a,b)=>String(a.student.full_name).localeCompare(String(b.student.full_name)));
          carryBox.innerHTML=rows.map(entry=>
            '<div class="class-row"><b>'+safe(entry.student.full_name||"Student")+' · Admission '+safe(entry.student.admission_number||"—")+'</b>'+
            '<p>Previous pending: <strong>'+formatAmount(entry.remaining)+'</strong></p>'+
            [...entry.years.entries()].map(([year,amount])=>'<small>'+safe(year)+': '+formatAmount(amount)+'</small>').join(" · ")+
            '</div>'
          ).join("")||'<p class="muted">No previous-session pending balances for students enrolled in this session.</p>';
        }
      }

      document.getElementById("feeLedger").innerHTML=feeRows.map(item=>{
        const payments=item.fee_payments||[];
        const paid=payments.reduce((sum,p)=>sum+Number(p.amount_paid||0),0);
        const due=Math.max(0,Number(item.amount)-paid);
        const month=item.fee_month?new Date(item.fee_month+"T00:00:00").toLocaleDateString("en-IN",{month:"long",year:"numeric"}):(item.fee_type==="admission"?"Annual Admission Fee":"One-time / Older Fee");
        const status=due<=0?"Paid":paid>0?"Part Paid":"Unpaid";
        return '<article class="class-row"><b>'+safe(item.students?.full_name||"Student")+' · '+safe(item.fee_type==="admission"?"Annual Admission Fee":month)+'</b>'+
          '<p>Fee: '+formatAmount(item.amount)+'</p><p>Paid / Advance Adjusted: '+formatAmount(paid)+' · <strong>Remaining: '+formatAmount(due)+'</strong></p>'+
          '<small>Due Date: '+safe(formatDate(item.due_date))+' · Status: '+status+'</small>'+
          payments.map(p=>'<p><small>Payment: '+safe(formatDate(p.payment_date))+' · '+formatAmount(p.amount_paid)+' · '+safe(p.payment_method||"")+' · Receipt '+safe(p.receipt_number||"—")+'</small></p>').join("")+
          '</article>';
      }).join("")||"<p>No fee records are available in this academic session yet.</p>";

      if(principal||parent){
        const receiptBox=document.getElementById("feeReceiptHistory");
        receiptBox.innerHTML=receiptRows.map(r=>
          '<article class="class-row"><b>'+safe(r.students?.full_name||"Student")+' · Receipt '+safe(r.receipt_number||"Not numbered")+'</b>'+
          '<p>Date: '+safe(formatDate(r.payment_date))+' · Method: '+safe(r.payment_method||"Not specified")+'</p>'+
          '<p>Received: <strong>'+formatAmount(r.amount_received)+'</strong> · Applied to fees: '+formatAmount(r.amount_applied)+' · Advance credit: '+formatAmount(r.amount_credited)+'</p>'+
          '<button type="button" class="secondary" data-print-fee-receipt="'+safe(r.id)+'">Print Receipt</button></article>'
        ).join("")||'<p class="muted">No payment receipts are available yet.</p>';
        receiptBox.querySelectorAll("[data-print-fee-receipt]").forEach(button=>button.addEventListener("click",()=>{
          const r=receiptRows.find(x=>x.id===button.dataset.printFeeReceipt);if(!r)return;
          const win=window.open("","_blank","width=720,height=760");if(!win){alert("Allow pop-ups to print this receipt.");return;}
          win.document.write('<!doctype html><html><head><title>Fee Receipt</title><style>body{font-family:Arial,sans-serif;padding:32px;color:#172b4d}h1{text-align:center}table{width:100%;border-collapse:collapse;margin-top:24px}td{padding:12px;border:1px solid #ccd5e0}strong{font-size:18px}.muted{color:#52657a}</style></head><body><h1>J L PUBLIC SCHOOL</h1><p class="muted" style="text-align:center">Official Fee Payment Receipt</p><table><tr><td>Receipt Number</td><td>'+safe(r.receipt_number||"Not numbered")+'</td></tr><tr><td>Student</td><td>'+safe(r.students?.full_name||"Student")+'</td></tr><tr><td>Admission Number</td><td>'+safe(r.students?.admission_number||"—")+'</td></tr><tr><td>Payment Date</td><td>'+safe(formatDate(r.payment_date))+'</td></tr><tr><td>Payment Method</td><td>'+safe(r.payment_method||"—")+'</td></tr><tr><td>Amount Received</td><td><strong>'+formatAmount(r.amount_received)+'</strong></td></tr><tr><td>Applied to Fees</td><td>'+formatAmount(r.amount_applied)+'</td></tr><tr><td>Advance Credit</td><td>'+formatAmount(r.amount_credited)+'</td></tr></table><p style="margin-top:36px;text-align:right">Authorized Signature</p><script>window.onload=()=>window.print();</script></body></html>');
          win.document.close();
        }));
      }
    }
    await loadLedger();return;
  }

  if(moduleName==="Results"){
    const resultViewYear=await getViewAcademicYear();
    const allowResultEntry=(principal||teacher)&&!isHistoricalAcademicYearView();
    content.innerHTML='<h2>Subject-wise Marksheet — '+safe(resultViewYear?.name||"Academic Session")+'</h2>'+
      (allowResultEntry?'<div class="panel"><h3>Enter Exam Marks</h3><p class="muted">Enter marks for all subjects for one student. The total, percentage, and grade are calculated automatically.</p><label>Class</label><select id="resultClass"></select><label>Student</label><select id="resultStudent" disabled><option value="">Select class first</option></select><label>Exam Name</label><input id="examName" placeholder="e.g. Half Yearly Examination"><div id="subjectMarkRows"></div><datalist id="schoolSubjectOptions"><option value="Hindi"><option value="English"><option value="Mathematics"><option value="Science"><option value="SST"><option value="GK"><option value="GS"><option value="Computer"><option value="Sanskrit"><option value="Drawing / Art"><option value="Moral Science"><option value="Physical Education"><option value="EVS"><option value="Urdu"></datalist><button type="button" id="addSubjectMark" class="secondary">+ Add Subject</button><button type="button" id="saveResult">Save Complete Marksheet</button><p id="resultMessage"></p></div>':'')+
      '<div class="panel"><h3>Published Marksheets</h3><div id="resultList">Loading...</div></div>';
    if(allowResultEntry){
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
        if(!classSelect.value||!student_id||!exam_name||!entries.length){msg("resultMessage","Select a class and student, enter an exam name, and add at least one subject.",true);return;}
        const names=entries.map(x=>x.subject.toLowerCase());
        if(entries.some(x=>!x.subject||!Number.isFinite(x.marks_obtained)||!Number.isFinite(x.max_marks)||x.max_marks<=0||x.marks_obtained<0||x.marks_obtained>x.max_marks)||new Set(names).size!==names.length){msg("resultMessage","Enter valid marks for every subject. Do not repeat subjects, and obtained marks must not exceed the maximum marks.",true);return;}
        const saveButton=document.getElementById("saveResult");if(saveButton.disabled)return;saveButton.disabled=true;
        try{
          const year=await getActiveAcademicYear();if(!year)throw new Error("There is no active academic session.");
          const payload=entries.map(x=>({subject:x.subject,marks_obtained:x.marks_obtained,max_marks:x.max_marks,student_id,exam_name,academic_year_id:year.id}));
          const saved=await window.JLPSOffline.save("results",payload);
          msg("resultMessage",saved.offline?"Marks saved on this device and will sync when internet is available.":"The complete marksheet has been saved. The total, percentage, and grade are shown below.");
          subjectRows.innerHTML="";addSubjectRow();document.getElementById("examName").value="";
          await loadResults();
        }catch(e){msg("resultMessage",getErrorMessage(e),true);}finally{saveButton.disabled=false;}
      });
    }
    function gradeFor(pct){if(pct>=90)return "A+";if(pct>=80)return "A";if(pct>=70)return "B";if(pct>=60)return "C";if(pct>=50)return "D";if(pct>=33)return "E";return "F";}
    async function loadResults(){
      let data;
      const viewYear=await getViewAcademicYear();
      if(!viewYear)throw new Error("No academic session is selected.");
      try {
        data=[];let offset=0;const pageSize=1000;
        while(true){
          const page=await sb.from("results").select("student_id,exam_name,subject,marks_obtained,max_marks,academic_year_id,academic_years(name),created_at,students(id,full_name,admission_number,classes(class_name,section))")
            .eq("academic_year_id",viewYear.id).order("created_at",{ascending:false}).range(offset,offset+pageSize-1);
          if(page.error)throw page.error;const rows=page.data||[];data.push(...rows);if(rows.length<pageSize)break;offset+=pageSize;
        }
        await window.JLPSOffline?.snapshot("results",data);
      } catch(fetchError) {
        if(!window.JLPSOffline?.isNetworkError(fetchError))throw fetchError;
        data=await window.JLPSOffline?.snapshot("results")||[];
      }
      let classByStudent=new Map();
      if(principal){
        const {data:sessionEnrolments,error:enrolmentError}=await sb.from("student_enrollments")
          .select("student_id,classes(class_name,section)")
          .eq("academic_year_id",viewYear.id)
          .in("enrollment_status",["active","completed","left","transferred"]);
        if(enrolmentError)throw enrolmentError;
        classByStudent=new Map((sessionEnrolments||[]).map(row=>[row.student_id,row.classes]));
      }
      const groups=new Map();
      (data||[]).forEach(x=>{
        const student=x.students||{};
        const sessionClass=classByStudent.get(x.student_id)||student.classes||{};
        const key=(x.student_id||student.id||student.admission_number||student.full_name||"Student")+"|"+(x.academic_year_id||"no-year")+"|"+x.exam_name;
        if(!groups.has(key))groups.set(key,{student,sessionClass,exam:x.exam_name,year:x.academic_years?.name||"Academic session",subjects:[]});
        groups.get(key).subjects.push(x);
      });
      const html=[...groups.values()].map(g=>{
        const obtained=g.subjects.reduce((n,x)=>n+Number(x.marks_obtained||0),0),maximum=g.subjects.reduce((n,x)=>n+Number(x.max_marks||0),0),pct=maximum?obtained/maximum*100:0;
        return '<section class="class-row result-marksheet"><h3>'+safe(g.student.full_name||"Student")+'</h3><p><b>'+safe(g.exam)+'</b> · '+safe(g.year)+' · '+safe(g.sessionClass?.class_name||"")+' '+safe(g.sessionClass?.section||"")+'</p><table class="data-table"><thead><tr><th>Subject</th><th>Obtained</th><th>Maximum</th></tr></thead><tbody>'+g.subjects.map(x=>'<tr><td>'+safe(x.subject)+'</td><td>'+safe(x.marks_obtained)+'</td><td>'+safe(x.max_marks)+'</td></tr>').join("")+'</tbody></table><p><b>Total:</b> '+obtained+' / '+maximum+' &nbsp; <b>Percentage:</b> '+pct.toFixed(2)+'% &nbsp; <b>Grade:</b> '+gradeFor(pct)+'</p></section>';
      }).join("");
      document.getElementById("resultList").innerHTML=html||"<p>No results available. The Principal or assigned teacher must enter a marksheet first.</p>";
    }
    await loadResults();return;
  }

  if(moduleName==="Notices"){
    const noticeViewYear=await getViewAcademicYear();
    let canPublish=principal && !isHistoricalAcademicYearView();
    let noticeClasses=[], classInchargeClasses=[], classInchargeStudents=[], teacherCanPublishAll=false;
    if(teacher){
      const pr=await sb.from("profiles").select("can_publish_notices").eq("user_id",currentProfile.user_id).single();
      if(pr.error)throw pr.error;
      const ta=await sb.from("teacher_assignments").select("class_id") .eq("teacher_user_id",currentProfile.user_id).or("is_class_incharge.eq.true,assignment_type.eq.class_incharge");
      if(ta.error)throw ta.error;
      const inchargeIds=[...new Set((ta.data||[]).map(x=>x.class_id).filter(Boolean))];
      if(inchargeIds.length){
        const cr=await sb.from("classes").select("id,class_name,section").eq("academic_year_id",noticeViewYear.id).eq("is_active",true).in("id",inchargeIds).order("class_name");
        if(cr.error)throw cr.error;
        classInchargeClasses=cr.data||[];
        if(classInchargeClasses.length){
          const sr=await sb.from("students").select("id,full_name,admission_number,class_id").eq("status","active").in("class_id",classInchargeClasses.map(x=>x.id)).order("full_name");
          if(sr.error)throw sr.error;
          classInchargeStudents=sr.data||[];
        }
      }
      teacherCanPublishAll=!!pr.data?.can_publish_notices;
      canPublish=teacherCanPublishAll || classInchargeClasses.length>0;
    }
    if(canPublish&&principal){const cr=await sb.from("classes").select("id,class_name,section").eq("academic_year_id",noticeViewYear.id).eq("is_active",true).order("class_name");if(cr.error)throw cr.error;noticeClasses=cr.data||[];}
    content.innerHTML='<h2>School Notices</h2>'+(canPublish?'<div class="panel"><h3>Publish Notice</h3><label>Notice Type</label><select id="noticeAudience"><option value="school">Parents Only</option><option value="teachers">Teachers Only</option><option value="both">Both Parents and Teachers</option></select><label>Title</label><input id="noticeTitle"><label>Message</label><textarea id="noticeMessage" rows="5"></textarea>'+(principal?'<div id="noticeClassTarget"><h4>Send To Classes</h4><p class="muted">Choose one class, multiple classes, or select all classes. No selection means all classes.</p><div class="notice-select-all-row"><input type="checkbox" id="noticeSelectAll"><label for="noticeSelectAll">Select All Classes</label></div><div id="noticeClassChoices" class="notice-class-list">'+noticeClasses.map(k=>'<div class="notice-class-option"><input type="checkbox" class="notice-class-choice" id="noticeClass_'+safe(k.id)+'" value="'+safe(k.id)+'"><label for="noticeClass_'+safe(k.id)+'">'+safe(k.class_name)+(k.section?' - '+safe(k.section):'')+'</label></div>').join("")+ '</div></div>':(classInchargeClasses.length?'<div class="panel" id="inchargeNoticeTarget"><h4>Send To Your Class</h4><label>Notice Recipient</label><select id="inchargeNoticeMode"><option value="class">Entire Class — All Parents</option><option value="student">One Student — Their Parents Only</option></select><label>Class / Section</label><select id="inchargeNoticeClass">'+classInchargeClasses.map(k=>'<option value="'+safe(k.id)+'">'+safe(k.class_name)+(k.section?' - '+safe(k.section):'')+'</option>').join("")+'</select><div id="inchargeStudentWrap" style="display:none"><label>Student</label><select id="inchargeNoticeStudent"><option value="">Select student</option>'+classInchargeStudents.map(s=>'<option value="'+safe(s.id)+'" data-class="'+safe(s.class_id)+'">'+safe(s.full_name)+' · '+safe(s.admission_number||'')+'</option>').join("")+'</select></div><p class="muted">Only parents linked to the selected child or children in your assigned in-charge class will receive this notice.</p></div>':'') )+'<button id="publishNotice">Publish Notice</button><p id="noticeStatus"></p></div>':'')+'<div class="panel"><h3>Latest Notices</h3><div id="noticeList">Loading...</div></div>';
    const audienceSelect=canPublish?document.getElementById("noticeAudience"):null;
    if(audienceSelect&&teacher&&classInchargeClasses.length&&!teacherCanPublishAll){["teachers","both"].forEach(value=>{const option=audienceSelect.querySelector('option[value="'+value+'"]');if(option)option.disabled=true;});}
    if(audienceSelect&&(principal||classInchargeClasses.length)){audienceSelect.addEventListener("change",()=>{const box=document.getElementById("noticeClassTarget")||document.getElementById("inchargeNoticeTarget");if(box)box.style.display=audienceSelect.value==="teachers"?"none":"";});}
    if(classInchargeClasses.length&&!principal){
      const mode=document.getElementById("inchargeNoticeMode"),classBox=document.getElementById("inchargeNoticeClass"),studentWrap=document.getElementById("inchargeStudentWrap"),studentBox=document.getElementById("inchargeNoticeStudent");
      const refreshStudents=()=>{if(!studentBox)return;[...studentBox.options].forEach((o,i)=>{if(i>0)o.hidden=o.dataset.class!==classBox.value;});studentBox.value="";};
      mode.addEventListener("change",()=>{studentWrap.style.display=mode.value==="student"?"":"none";});
      classBox.addEventListener("change",refreshStudents);refreshStudents();
    }
    const allBox=principal?document.getElementById("noticeSelectAll"):null,choices=principal?[...document.querySelectorAll(".notice-class-choice")]:[];
    if(canPublish&&principal){
      allBox.addEventListener("change",()=>choices.forEach(x=>x.checked=allBox.checked));
      choices.forEach(x=>x.addEventListener("change",()=>{allBox.checked=choices.length>0&&choices.every(y=>y.checked);}));
    }
    if(canPublish)document.getElementById("publishNotice").addEventListener("click",async()=>{
      const button=document.getElementById("publishNotice");if(button.disabled)return;
      const title=document.getElementById("noticeTitle").value.trim(),messageText=document.getElementById("noticeMessage").value.trim(),audience=audienceSelect?.value||"school";if(!title||!messageText){msg("noticeStatus","A title and message are required.",true);return;}
      const selectedClassIds=principal&&(audience==="school"||audience==="both")?[...document.querySelectorAll(".notice-class-choice:checked")].map(x=>x.value):null;
      let targetClassIds=principal&&(audience==="school"||audience==="both")&&selectedClassIds.length&&selectedClassIds.length!==noticeClasses.length?selectedClassIds:null;
      let targetStudentIds=null;
      if(principal&&(audience==="school"||audience==="both")&&selectedClassIds.length===0&&!confirm("कोई class select नहीं है। यह notice सभी classes को भेजा जाएगा। जारी रखें?"))return;
      if(teacher&&classInchargeClasses.length&&!principal&&audience==="school"){
        const mode=document.getElementById("inchargeNoticeMode").value;
        const classId=document.getElementById("inchargeNoticeClass").value;
        if(!classInchargeClasses.some(x=>x.id===classId)){msg("noticeStatus","You can send notices only to your assigned in-charge class.",true);return;}
        if(mode==="student"){
          const studentId=document.getElementById("inchargeNoticeStudent").value;
          const student=classInchargeStudents.find(x=>x.id===studentId&&x.class_id===classId);
          if(!student){msg("noticeStatus","Select a student from your in-charge class.",true);return;}
          targetStudentIds=[studentId];targetClassIds=null;
        }else{targetClassIds=[classId];}
      }
      button.disabled=true;
      try{
        const {data:notice,error}=await sb.from("notices").insert({title,message:messageText,published_by:currentProfile.user_id,target_class_ids:targetClassIds,target_student_ids:targetStudentIds,target_audience:audience,academic_year_id:noticeViewYear.id}).select("id").single();
        if(error)throw error;
        let pushMessage="Notice published successfully.";
        try {
          const result=await sendNoticeBackgroundPush(notice.id);
          pushMessage += " Notifications sent: "+(result.sent||0)+".";
          if(result.failed) pushMessage += " Failed: "+result.failed+".";
        } catch(pushError) {
          console.error("Notice push send:",pushError);
          pushMessage += " Push delivery setup is pending or failed; the notice is published in the portal.";
        }
        msg("noticeStatus",pushMessage);document.getElementById("noticeTitle").value="";document.getElementById("noticeMessage").value="";if(principal){allBox.checked=false;choices.forEach(x=>x.checked=false);}if(teacher&&classInchargeClasses.length&&!principal){document.getElementById("inchargeNoticeStudent").value="";}await loadNotices();
      } catch(e){msg("noticeStatus",getErrorMessage(e),true);}finally{button.disabled=false;}
    });
    async function loadNotices(){let data=[],offset=0;const pageSize=1000;while(true){const page=await sb.from("notices").select("title,message,created_at,target_class_ids,target_student_ids,target_audience,academic_year_id").or("academic_year_id.is.null,academic_year_id.eq."+noticeViewYear.id).order("created_at",{ascending:false}).range(offset,offset+pageSize-1);if(page.error)throw page.error;const rows=page.data||[];data.push(...rows);if(rows.length<pageSize)break;offset+=pageSize;}let visibleClassIds=null,visibleStudentIds=null;if(currentProfile?.role==="parent"){const pr=await sb.from("parents").select("id").eq("user_id",currentProfile.user_id).maybeSingle();if(pr.error)throw pr.error;if(pr.data){const links=await sb.from("parent_students").select("student_id").eq("parent_id",pr.data.id);if(links.error)throw links.error;const ids=(links.data||[]).map(x=>x.student_id);visibleStudentIds=new Set(ids);if(ids.length){const st=await sb.from("students").select("class_id").in("id",ids);if(st.error)throw st.error;visibleClassIds=new Set((st.data||[]).map(x=>x.class_id).filter(Boolean));}else visibleClassIds=new Set();}else{visibleClassIds=new Set();visibleStudentIds=new Set();}}else if(currentProfile?.role==="student"){const st=await sb.from("students").select("id,class_id").eq("user_id",currentProfile.user_id).maybeSingle();if(st.error)throw st.error;visibleStudentIds=new Set(st.data?.id?[st.data.id]:[]);visibleClassIds=new Set(st.data?.class_id?[st.data.class_id]:[]);}if(currentProfile?.role==="parent"){data=data.filter(n=>["school","both"].includes(n.target_audience||"school"));}else if(currentProfile?.role==="student"){data=data.filter(n=>(n.target_audience||"school")==="school");}else if(currentProfile?.role==="teacher"){data=data.filter(n=>["teachers","both"].includes(n.target_audience||"school"));}if(visibleStudentIds){data=data.filter(n=>Array.isArray(n.target_student_ids)&&n.target_student_ids.length?n.target_student_ids.some(id=>visibleStudentIds.has(id)):(!visibleClassIds||!Array.isArray(n.target_class_ids)||n.target_class_ids.length===0||n.target_class_ids.some(id=>visibleClassIds.has(id))));}else if(visibleClassIds){data=data.filter(n=>!Array.isArray(n.target_class_ids)||n.target_class_ids.length===0||n.target_class_ids.some(id=>visibleClassIds.has(id)));}document.getElementById("noticeList").innerHTML=data.map(n=>'<article class="class-row"><b>'+((n.target_audience||"school")==="teachers"?"[Teachers] ":(n.target_audience||"school")==="both"?"[Parents & Teachers] ":"[Parents] ")+safe(n.title)+'</b><p>'+safe(n.message)+'</p><small>'+safe(formatDate(n.created_at))+'</small></article>').join("")||"<p>No notices for your class.</p>";}
    await loadNotices();return;
  }

  if(moduleName==="Timetable"){
    const examYear = principal ? await getViewAcademicYear() : (await sb.from("academic_years").select("id,name").eq("is_active",true).maybeSingle()).data;
    if(!examYear) throw new Error("No active academic session was found.");
    const isHistoricalExamView = principal && isHistoricalAcademicYearView();
    let examClasses = [];
    let parentChildren = [];
    if(principal){
      let q=sb.from("classes").select("id,class_name,section").eq("academic_year_id",examYear.id);
      if(!isHistoricalExamView) q=q.eq("is_active",true);
      const cr=await q.order("class_name");
      if(cr.error) throw cr.error;
      examClasses=cr.data||[];
    } else if(currentProfile?.role==="parent"){
      const pr=await sb.from("parents").select("id").eq("user_id",currentProfile.user_id).maybeSingle();
      if(pr.error) throw pr.error;
      if(pr.data){
        const links=await sb.from("parent_students").select("student_id").eq("parent_id",pr.data.id);
        if(links.error) throw links.error;
        const ids=(links.data||[]).map(x=>x.student_id);
        if(ids.length){
          const er=await sb.from("student_enrollments").select("student_id,class_id,students(full_name,admission_number),classes(class_name,section)").eq("academic_year_id",examYear.id).eq("enrollment_status","active").in("student_id",ids);
          if(er.error) throw er.error;
          parentChildren=(er.data||[]).filter(x=>x.class_id&&x.classes).map(x=>({student_id:x.student_id,class_id:x.class_id,student_name:x.students?.full_name||"Child",class_name:x.classes?.class_name||"",section:x.classes?.section||""}));
        }
      }
      examClasses=[...new Map(parentChildren.map(x=>[x.class_id,{id:x.class_id,class_name:x.class_name,section:x.section}])).values()];
    } else { content.textContent="You do not have permission to view this module."; return; }
    const classLabel=c=>c.class_name+(c.section?" - "+c.section:"");
    if(principal){
      const options=examClasses.map(c=>'<option value="'+safe(c.id)+'">'+safe(classLabel(c))+'</option>').join("");
      content.innerHTML='<h2>Examination Timetable</h2>'+
        (isHistoricalExamView?'<div class="panel"><p class="muted">Historical session — read only.</p></div>':
        '<div class="panel"><h3>Add Complete Examination Timetable</h3><input type="hidden" id="examEditId"><label>Academic Exam Name</label><input id="examName" placeholder="e.g. Half Yearly Examination"><label>Class / Section</label><select id="examClass">'+options+'</select><p class="muted">Add all subjects below and save the complete class timetable together.</p><div id="examPaperRows"></div><button type="button" id="addExamPaperRow" style="background:#475569">+ Add Another Paper</button><label>Instructions (optional)</label><textarea id="examInstructions" rows="2" placeholder="Bring required stationery..."></textarea><button type="button" id="saveExamTimetable">Save Complete Exam Timetable</button> <button type="button" id="cancelExamEdit" style="display:none;background:#64748b">Cancel Edit</button><p id="examTimetableStatus" role="status"></p></div>')+
        '<div class="panel"><h3>Class-wise Examination Schedule</h3><label>Filter Class</label><select id="examClassFilter"><option value="">All Classes</option>'+options+'</select><div id="examTimetableList">Loading...</div></div>';
    } else {
      if(!parentChildren.length){content.innerHTML='<h2>My Child’s Examination Timetable</h2><div class="panel">No active child enrollment was found for this academic session.</div>';return;}
      const childOptions=parentChildren.map((x,i)=>'<option value="'+safe(x.class_id)+'">'+safe(x.student_name+' — '+x.class_name+(x.section?' - '+x.section:''))+'</option>').join("");
      content.innerHTML='<h2>My Child’s Examination Timetable</h2><div class="panel"><label>Select Your Child</label><select id="parentExamClass">'+childOptions+'</select><p class="muted">Only examination dates, subjects and paper timings for your linked child’s class are shown.</p><div id="parentExamTimetableList">Loading...</div></div>';
    }
    const renderExamRows=async(classId,containerId)=>{
      let q=sb.from("exam_timetables").select("id,academic_year_id,class_id,exam_name,exam_date,subject,start_time,end_time,instructions,classes(class_name,section)").eq("academic_year_id",examYear.id).order("exam_date").order("start_time");
      if(classId) q=q.eq("class_id",classId);
      const r=await q;
      if(r.error) throw r.error;
      const rows=r.data||[];
      const box=document.getElementById(containerId); if(!box)return;
      if(!principal){
        box.innerHTML=rows.length
          ? '<div class="table-wrap" style="width:100%;overflow-x:auto"><table class="data-table" style="width:100%;border-collapse:collapse;min-width:560px"><thead><tr><th style="text-align:left;padding:12px;border-bottom:1px solid #dbe3ee">Exam</th><th style="text-align:left;padding:12px;border-bottom:1px solid #dbe3ee">Date</th><th style="text-align:left;padding:12px;border-bottom:1px solid #dbe3ee">Subject</th><th style="text-align:left;padding:12px;border-bottom:1px solid #dbe3ee">Timing</th></tr></thead><tbody>'+rows.map(x=>'<tr><td style="padding:12px;border-bottom:1px solid #e5eaf1">'+safe(x.exam_name)+'</td><td style="padding:12px;border-bottom:1px solid #e5eaf1;white-space:nowrap">'+safe(formatDate(x.exam_date))+'</td><td style="padding:12px;border-bottom:1px solid #e5eaf1">'+safe(x.subject)+'</td><td style="padding:12px;border-bottom:1px solid #e5eaf1;white-space:nowrap">'+safe(String(x.start_time||"").slice(0,5))+' – '+safe(String(x.end_time||"").slice(0,5))+'</td></tr>').join("")+'</tbody></table></div>'
          : '<p class="muted">No examination timetable has been published for this class.</p>';
      } else {
        box.innerHTML=rows.length?rows.map(x=>'<article class="class-row"><b>'+safe(x.exam_name)+'</b><p><b>'+safe(x.classes?.class_name||"Class")+' '+safe(x.classes?.section||"")+'</b> · '+safe(x.subject)+'</p><p>📅 '+safe(formatDate(x.exam_date))+' · ⏰ '+safe(String(x.start_time||"").slice(0,5))+' – '+safe(String(x.end_time||"").slice(0,5))+'</p>'+(x.instructions?'<p>'+safe(x.instructions)+'</p>':'')+(principal&&!isHistoricalExamView?'<button type="button" data-edit-exam="'+safe(x.id)+'">Edit</button> <button type="button" data-delete-exam="'+safe(x.id)+'" style="background:#b91c1c">Delete</button>':'')+'</article>').join(""):'<p class="muted">No examination timetable has been published for this class.</p>';
      }
      if(principal&&!isHistoricalExamView){
        box.querySelectorAll("[data-edit-exam]").forEach(btn=>btn.addEventListener("click",()=>{
          const x=rows.find(v=>v.id===btn.dataset.editExam);if(!x)return;
          document.getElementById("examEditId").value=x.id;document.getElementById("examName").value=x.exam_name;document.getElementById("examClass").value=x.class_id;document.getElementById("examInstructions").value=x.instructions||"";document.getElementById("examPaperRows").innerHTML="";addExamPaperRow({subject:x.subject,date:x.exam_date,start:String(x.start_time).slice(0,5),end:String(x.end_time).slice(0,5)});document.getElementById("saveExamTimetable").textContent="Update Exam Paper";document.getElementById("cancelExamEdit").style.display="inline-block";
        }));
        box.querySelectorAll("[data-delete-exam]").forEach(btn=>btn.addEventListener("click",async()=>{if(!confirm("Delete this examination timetable entry?"))return;const d=await sb.from("exam_timetables").delete().eq("id",btn.dataset.deleteExam);if(d.error){document.getElementById("examTimetableStatus").textContent=getErrorMessage(d.error);return;}await renderExamRows(document.getElementById("examClassFilter").value,"examTimetableList");}));
      }
    };
    if(principal){
      const filter=document.getElementById("examClassFilter");
      const refresh=()=>renderExamRows(filter.value,"examTimetableList").catch(e=>{document.getElementById("examTimetableList").textContent=getErrorMessage(e);});
      filter.addEventListener("change",refresh);
      if(!isHistoricalExamView){
        const addExamPaperRow=(v={})=>{const wrap=document.createElement("div");wrap.className="panel exam-paper-row";wrap.style.margin="10px 0";wrap.innerHTML='<label>Subject</label><input data-paper-subject placeholder="e.g. Mathematics"><label>Paper Date</label><input data-paper-date type="date"><div class="profile-grid"><div><label>Start Time</label><input data-paper-start type="time"></div><div><label>End Time</label><input data-paper-end type="time"></div></div><button type="button" data-remove-paper style="background:#b91c1c">Remove Paper</button>';wrap.querySelector("[data-paper-subject]").value=v.subject||"";wrap.querySelector("[data-paper-date]").value=v.date||"";wrap.querySelector("[data-paper-start]").value=v.start||"";wrap.querySelector("[data-paper-end]").value=v.end||"";wrap.querySelector("[data-remove-paper]").addEventListener("click",()=>{if(document.querySelectorAll(".exam-paper-row").length>1)wrap.remove();});document.getElementById("examPaperRows").appendChild(wrap);};
        addExamPaperRow();
        document.getElementById("addExamPaperRow").addEventListener("click",()=>addExamPaperRow());
        const reset=()=>{["examEditId","examName","examInstructions"].forEach(id=>document.getElementById(id).value="");document.getElementById("examPaperRows").innerHTML="";addExamPaperRow();document.getElementById("saveExamTimetable").textContent="Save Complete Exam Timetable";document.getElementById("cancelExamEdit").style.display="none";};
        document.getElementById("cancelExamEdit").addEventListener("click",reset);
        document.getElementById("saveExamTimetable").addEventListener("click",async()=>{
          const id=document.getElementById("examEditId").value,exam_name=document.getElementById("examName").value.trim(),class_id=document.getElementById("examClass").value,instructions=document.getElementById("examInstructions").value.trim(),status=document.getElementById("examTimetableStatus");
          const paperRows=[...document.querySelectorAll(".exam-paper-row")].map(row=>({subject:row.querySelector("[data-paper-subject]").value.trim(),exam_date:row.querySelector("[data-paper-date]").value,start_time:row.querySelector("[data-paper-start]").value,end_time:row.querySelector("[data-paper-end]").value}));
          if(!exam_name||!class_id||!paperRows.length||paperRows.some(p=>!p.subject||!p.exam_date||!p.start_time||!p.end_time||p.end_time<=p.start_time)){status.textContent="Please complete the exam name and every paper's subject, date and valid timing.";return;}
          const payloads=paperRows.map(p=>({academic_year_id:examYear.id,class_id,exam_name,exam_date:p.exam_date,subject:p.subject,start_time:p.start_time,end_time:p.end_time,instructions:instructions||null,created_by:currentProfile.user_id,updated_at:new Date().toISOString()}));
          const save=id?await sb.from("exam_timetables").update(payloads[0]).eq("id",id):await sb.from("exam_timetables").insert(payloads);
          if(save.error){status.textContent=getErrorMessage(save.error);return;}
          status.textContent=id?"Exam paper updated.":"Complete examination timetable saved ("+payloads.length+" papers).";reset();await refresh();
        });
      }
      await refresh();
    } else {
      const childSelect=document.getElementById("parentExamClass");
      const refresh=()=>renderExamRows(childSelect.value,"parentExamTimetableList").catch(e=>{document.getElementById("parentExamTimetableList").textContent=getErrorMessage(e);});
      childSelect.addEventListener("change",refresh);await refresh();
    }
    return;
  }

  if(moduleName==="Period Table"){
    const dayOrder=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    const activeYear=await getViewAcademicYear();
    const historicalTimetable=principal&&isHistoricalAcademicYearView();
    const canEditTimetable=principal&&!historicalTimetable;
    if(!activeYear)throw new Error("No academic session was selected.");
    let classQuery=sb.from("classes").select("id,class_name,section").eq("academic_year_id",activeYear.id);
    if(!historicalTimetable)classQuery=classQuery.eq("is_active",true);
    const classResult=principal ? await classQuery.order("class_name") : {data:[],error:null};
    if(classResult.error)throw classResult.error;
    const classes=classResult.data||[];
    classes.sort((a,b)=>String(a.class_name||"").localeCompare(String(b.class_name||""),undefined,{numeric:true,sensitivity:"base"})||String(a.section||"").localeCompare(String(b.section||"")));
    if(principal&&!classes.length){content.innerHTML='<h2>Class-wise Period Table</h2><div class="panel">No classes found in this academic session.</div>';return;}
    const teacherResult=principal
      ? (historicalTimetable
        ? await sb.from("profiles").select("user_id,full_name").eq("role","teacher").order("full_name")
        : await sb.from("profiles").select("user_id,full_name").eq("role","teacher").eq("is_active",true).order("full_name"))
      : {data:[],error:null};
    if(teacherResult.error)throw teacherResult.error;
    const teachers=teacherResult.data||[];
    const classOptions=classes.map(c=>'<option value="'+safe(c.id)+'">'+safe(c.class_name+(c.section?' - '+c.section:''))+'</option>').join("");
    const teacherOptions='<option value="">Not assigned / Free period</option>'+teachers.map(t=>'<option value="'+safe(t.user_id)+'">'+safe(t.full_name)+'</option>').join("");
    content.innerHTML='<h2>Class-wise Period Table</h2>'+
      (canEditTimetable
        ? '<div class="panel"><div class="homework-batch-heading"><div><h3>➕ Add New Period Table</h3><p class="muted">Create and manage class periods, free periods and substitute duties.</p></div><span class="badge">Principal only</span></div>'+
          '<input type="hidden" id="ttEditId" value="">'+
          '<label>Class / Section</label><select id="ttClass">'+classOptions+'</select>'+
          '<label>Day</label><select id="ttDay">'+dayOrder.map(d=>'<option value="'+d+'">'+d+'</option>').join("")+'</select>'+
          '<label>Period Number</label><input id="ttPeriodNumber" type="number" min="1" max="20" placeholder="e.g. 1">'+
          '<label>Period Type</label><select id="ttType"><option value="regular">Regular Period</option><option value="free">Free Period</option><option value="extra">Extra Period</option><option value="substitution">Substitution / Replacement Duty</option></select>'+
          '<label>Subject</label><input id="ttSubject" placeholder="e.g. Mathematics">'+
          '<div class="profile-grid"><div><label>Start Time</label><input id="ttStart" type="time"></div><div><label>End Time</label><input id="ttEnd" type="time"></div></div>'+
          '<label>Assign Teacher</label><select id="ttTeacher">'+teacherOptions+'</select>'+
          '<label>Absent Teacher (only for substitution)</label><select id="ttAbsentTeacher">'+teacherOptions+'</select>'+
          '<label>Duty Note (optional)</label><textarea id="ttNote" rows="2" placeholder="Reason / extra duty details"></textarea>'+
          '<button id="saveTimetable" type="button">Save Period</button> <button id="cancelTimetableEdit" type="button" style="display:none;background:#64748b">Cancel Edit</button><p id="ttMessage" role="status"></p></div>'
        : (historicalTimetable
          ? '<div class="panel"><h3>Historical Session Timetable</h3><p class="muted">Read-only timetable for '+safe(activeYear.name)+'. Switch to the Active Session to create or change the timetable.</p></div>'
          : '<div class="panel"><h3>My Assigned Periods</h3><p class="muted">This timetable is view-only. Only the Principal can change duties.</p><div id="ttNotifications"></div></div>'))+
      '<div class="panel"><div class="homework-batch-heading"><div><h3>Weekly Class Schedule</h3><p class="muted">Academic Session: '+safe(activeYear.name)+'</p></div>'+
      (principal?'<button id="ttRefresh" type="button">Refresh</button>':'')+'</div>'+
      (principal?'<div class="profile-grid"><div><label>Filter Class</label><select id="ttFilterClass"><option value="">All Classes</option>'+classOptions+'</select></div><div><label>Filter Day</label><select id="ttFilterDay"><option value="">All Days</option>'+dayOrder.map(d=>'<option>'+d+'</option>').join("")+'</select></div></div>':'')+
      '<div id="ttList">Loading timetable...</div></div>';
    let timetableRows=[];
    let timetablePeriods=[];
    let matrixDay="Monday";
    const matrixDraft={};
    let settingsLoaded=false;
    if(canEditTimetable){
      const settingsResult=await sb.from("timetable_settings").select("periods").eq("academic_year_id",activeYear.id).maybeSingle();
      if(settingsResult.error)throw settingsResult.error;
      if(settingsResult.data?.periods?.length)timetablePeriods=settingsResult.data.periods.map(p=>({number:Number(p.number)})).sort((a,b)=>a.number-b.number);
      settingsLoaded=!!settingsResult.data;
      document.querySelectorAll(".panel")[0]?.style.setProperty("display","none");
      document.getElementById("ttList").style.display="none";
      document.getElementById("ttList").insertAdjacentHTML("beforebegin",
        '<section class="tt-matrix-panel"><div class="homework-batch-heading"><div><h3>Annual Master Timetable</h3><p class="muted">Set the weekly timetable once for the academic year. Later, update only teacher absences below.</p></div><span class="badge">Principal only</span></div>'+
        '<div class="tt-matrix-toolbar"><label>Day <select id="ttMatrixDay"><option value="All Days">All Days (same timetable every day)</option>'+dayOrder.map(d=>'<option value="'+d+'">'+d+'</option>').join("")+'</select></label><button type="button" id="ttAddPeriod">＋ Add Period</button><button type="button" id="ttSaveMatrix">Save Entire Timetable</button></div>'+
        '<div id="ttMatrixGrid" class="tt-matrix-scroll"><p class="muted">Loading timetable editor…</p></div><p id="ttMatrixMessage" role="status"></p></section><section class="tt-matrix-panel" id="ttAbsencePanel"><div class="homework-batch-heading"><div><h3>Absent Teachers — Daily Update</h3><p class="muted">Add an absence by date here. The annual master timetable stays unchanged.</p></div></div><div class="tt-absence-form"><label>Date <input type="date" id="ttAbsenceDate"></label><label>Absent Teacher <select id="ttAbsenceTeacher"><option value="">Select teacher</option>'+teachers.map(t=>'<option value="'+safe(t.user_id)+'">'+safe(t.full_name)+'</option>').join('')+'</select></label><label>Note (optional) <input id="ttAbsenceNote" placeholder="Reason / note"></label><button type="button" id="ttAddAbsence">Add Absence</button></div><div id="ttAbsenceList">Loading absences…</div><h3>Substitute Duty Planner</h3><p class="muted">Select the absent teacher and date. The planner will show their periods and teachers free in each period. Substitutions apply only to that date; the weekly master timetable remains unchanged.</p><div id="ttSubstitutionPlanner">Select an absence to plan substitute duties.</div><p id="ttAbsenceMessage" role="status"></p></section>');
    }
    const teacherNameMap=new Map(teachers.map(t=>[t.user_id,t.full_name]));if(!principal&&currentProfile?.user_id)teacherNameMap.set(currentProfile.user_id,currentProfile.full_name||"You");
    const notifyTeacher=async(userId,message,rowId)=>{
      if(!userId)return;
      const {data:note,error}=await sb.from("timetable_notifications").insert({recipient_user_id:userId,timetable_id:rowId||null,message}).select("id").single();
      if(error){console.warn("Timetable notification could not be saved:",error.message);return;}
      try{
        const {data:push,error:pushError}=await sb.functions.invoke("send-timetable-push",{body:{notification_id:note.id}});
        if(pushError)throw pushError;
        if(!push?.success)throw new Error(push?.error||"Push delivery did not complete.");
        console.log("Timetable push delivery:",push);
      }catch(pushError){console.warn("Background duty push was not delivered. In-app alert remains saved:",pushError);}
    };
    const clearForm=()=>{
      document.getElementById("ttEditId").value="";
      document.getElementById("ttPeriodNumber").value="";
      document.getElementById("ttType").value="regular";
      document.getElementById("ttSubject").value="";
      document.getElementById("ttStart").value="";
      document.getElementById("ttEnd").value="";
      document.getElementById("ttTeacher").value="";
      document.getElementById("ttAbsentTeacher").value="";
      document.getElementById("ttNote").value="";
      document.getElementById("saveTimetable").textContent="Save Period";
      document.getElementById("cancelTimetableEdit").style.display="none";
    };
    const renderTimetableMatrix=()=>{
      if(!canEditTimetable)return;
      const grid=document.getElementById("ttMatrixGrid");if(!grid)return;
      const selectedDay=document.getElementById("ttMatrixDay")?.value||matrixDay;const day=selectedDay==="All Days"?"Monday":selectedDay;matrixDay=selectedDay;
      const periods=[...timetablePeriods].sort((a,b)=>a.number-b.number);
      if(!periods.length){grid.innerHTML='<p class="muted">Add at least one period to begin.</p>';return;}
      const existing=(cls,p)=>timetableRows.find(x=>x.class_id===cls.id&&x.day_of_week===day&&Number(x.period_number)===Number(p.number));
      const teacherOptions=teachers.map(t=>'<option value="'+safe(t.full_name)+'"></option>').join("");
      const header='<tr><th class="tt-matrix-class-head">Period</th>'+classes.map(cls=>'<th class="tt-matrix-class-head">'+safe(cls.class_name)+' '+safe(cls.section||"")+'</th>').join("")+'</tr>';
      const body=periods.map(p=>{
        const cells=classes.map(cls=>{
          const x=existing(cls,p),draft=matrixDraft[day+"|"+cls.id+"|"+p.number];
          const oldName=x?.teacher_name||teacherNameMap.get(x?.teacher_user_id)||"";
          const teacherValue=draft?draft.teacher:oldName;
          const clearValue=draft?draft.clear:false;
          return '<td><div class="tt-matrix-cell">'+
            '<input class="tt-mx-teacher-name" list="ttTeacherNames" data-class="'+safe(cls.id)+'" data-period="'+p.number+'" placeholder="Teacher name" value="'+safe(teacherValue)+'">'+
            (x?'<label class="tt-mx-clear"><input type="checkbox" data-clear-class="'+safe(cls.id)+'" data-clear-period="'+p.number+'" '+(clearValue?'checked':'')+'> Remove period</label>':'')+
            '</div></td>';
        }).join("");
        const hasSaved=timetableRows.some(x=>Number(x.period_number)===Number(p.number));
        const periodHead='<th class="tt-period-row-head"><b>Period '+safe(p.number)+'</b><button type="button" data-remove-period="'+p.number+'" '+(hasSaved?'disabled title="Remove old duties first"':'')+'>Remove</button></th>';
        return '<tr>'+periodHead+cells+'</tr>';
      }).join("");
      const freeTeacherRows=periods.map(p=>{
        const occupied=new Set(timetableRows.filter(x=>x.day_of_week===day&&Number(x.period_number)===Number(p.number)).flatMap(x=>[x.teacher_user_id,x.substitute_for_teacher_user_id]).filter(Boolean));
        const available=teachers.filter(t=>!occupied.has(t.user_id)).map(t=>t.full_name);
        const names=available.length?available.map(safe).join(" · "):"No free teacher available";
        return '<tr class="tt-available-row"><th>Period '+safe(p.number)+' · Free teachers</th><td colspan="'+classes.length+'">'+names+'</td></tr>';
      }).join("");
      grid.innerHTML='<datalist id="ttTeacherNames">'+teacherOptions+'</datalist><div class="tt-matrix-table-wrap"><table class="tt-matrix-table"><thead>'+header+'</thead><tbody>'+body+freeTeacherRows+'</tbody></table></div>';
      const captureCell=element=>{
        const cls=element.dataset.class||element.dataset.clearClass,period=element.dataset.period||element.dataset.clearPeriod;if(!cls||!period)return;
        const find=selector=>grid.querySelector(selector+'[data-class="'+cls+'"][data-period="'+period+'"]');
        const name=find(".tt-mx-teacher-name")?.value.trim()||"";
        matrixDraft[day+"|"+cls+"|"+period]={teacher:name,clear:!!grid.querySelector('[data-clear-class="'+cls+'"][data-clear-period="'+period+'"]')?.checked};
      };
      grid.querySelectorAll("[data-class][data-period],[data-clear-class]").forEach(el=>{el.addEventListener("input",()=>captureCell(el));el.addEventListener("change",()=>captureCell(el));});
      grid.querySelectorAll("[data-remove-period]").forEach(button=>button.addEventListener("click",()=>{
        const n=Number(button.dataset.removePeriod);
        if(timetableRows.some(x=>Number(x.period_number)===n)){msg("ttMatrixMessage","Is period ki saved entries pehle clear karein.",true);return;}
        timetablePeriods=timetablePeriods.filter(p=>p.number!==n);Object.keys(matrixDraft).filter(k=>k.endsWith("|"+n)).forEach(k=>delete matrixDraft[k]);renderTimetableMatrix();
      }));
    };
    const refreshList=async()=>{
      let query=sb.from("timetable").select("id,class_id,day_of_week,period_number,period_type,subject,teacher_name,start_time,end_time,teacher_user_id,substitute_for_teacher_user_id,duty_note,updated_at,classes!inner(class_name,section,academic_year_id)").order("period_number");
      if(!principal)query=query.eq("teacher_user_id",currentProfile.user_id).eq("classes.academic_year_id",activeYear.id);
      else query=query.in("class_id",classes.map(c=>c.id));
      const r=await query;
      if(r.error)throw r.error;
      timetableRows=(r.data||[]).sort((a,b)=>(dayOrder.indexOf(a.day_of_week)-dayOrder.indexOf(b.day_of_week))||Number(a.period_number||99)-Number(b.period_number||99));
      if(principal && historicalTimetable && !timetableRows.length){
        document.getElementById("ttList").innerHTML='<p class="muted">No timetable entries are saved for '+safe(activeYear.name)+'. Create the new-session timetable while viewing the Active Session.</p>';
        return;
      }
      if(principal&&!timetablePeriods.length){
        const derived=[...new Map(timetableRows.map(x=>[Number(x.period_number),{number:Number(x.period_number)}])).values()].filter(p=>p.number>0).sort((a,b)=>a.number-b.number);
        timetablePeriods=derived;
        if(!timetablePeriods.length)timetablePeriods=[{number:1}];
      }
      let shown=timetableRows;
      if(principal){
        const classFilter=document.getElementById("ttFilterClass")?.value||"";
        const dayFilter=document.getElementById("ttFilterDay")?.value||"";
        if(classFilter)shown=shown.filter(x=>x.class_id===classFilter);
        if(dayFilter)shown=shown.filter(x=>x.day_of_week===dayFilter);
      }
      document.getElementById("ttList").innerHTML=dayOrder.map(day=>{
        const rows=shown.filter(x=>x.day_of_week===day);
        if(!rows.length&&!principal)return "";
        const periodNumbers=principal&&timetablePeriods.length?timetablePeriods.map(p=>p.number):[...new Set(rows.map(x=>Number(x.period_number||0)).filter(n=>n>0))].sort((a,b)=>a-b);
        const periods=periodNumbers.length?periodNumbers:[...new Set(rows.map(x=>Number(x.period_number||0)).filter(n=>n>0))].sort((a,b)=>a-b);
        const header=periods.map(p=>{
          const sample=rows.find(x=>periodNumbers.length?Number(x.period_number)===p:String(x.start_time||"").slice(0,5)===p);
          const configured=principal?timetablePeriods.find(q=>q.number===Number(p)):null;
          return '<th><b>Period '+safe(periodNumbers.length?p:periods.indexOf(p)+1)+'</b></th>';
        }).join("");
        const displayClasses=principal?(document.getElementById("ttFilterClass")?.value?classes.filter(c=>c.id===document.getElementById("ttFilterClass").value):classes):[...new Map(rows.map(x=>[x.class_id,{id:x.class_id,class_name:x.classes?.class_name||"Class",section:x.classes?.section||""}])).values()];
        const classRows=displayClasses.filter(c=>principal||rows.some(x=>x.class_id===c.id)).map(cls=>{
          const cells=periods.map(p=>{
            const x=rows.find(item=>item.class_id===cls.id&&Number(item.period_number)===p);
            if(!x)return '<td class="timetable-empty">—</td>';
            const teacherName=x.teacher_name||teacherNameMap.get(x.teacher_user_id)||"Unassigned";
            const absentName=teacherNameMap.get(x.substitute_for_teacher_user_id)||"";
            const typeLabel={regular:"Regular",free:"Free Period",extra:"Extra Period",substitution:"Substitution"}[x.period_type]||"Regular";
            const availableForCell=teachers.filter(t=>t.user_id!==x.substitute_for_teacher_user_id&&!timetableRows.some(other=>other.day_of_week===day&&(other.teacher_user_id===t.user_id||other.substitute_for_teacher_user_id===t.user_id)&&other.id!==x.id&&String(other.start_time||"").slice(0,5)<String(x.end_time||"").slice(0,5)&&String(other.end_time||"").slice(0,5)>String(x.start_time||"").slice(0,5)));
            const coverOptions='<option value="">Select free teacher…</option>'+availableForCell.map(t=>'<option value="'+safe(t.user_id)+'">'+safe(t.full_name)+'</option>').join("");
            return '<td><div class="timetable-cell"><b>'+safe(teacherName)+'</b><small>'+safe(x.subject||"")+'</small>'+
              (absentName?'<small>Absent: '+safe(absentName)+'</small>':'')+
              (x.duty_note?'<small>'+safe(x.duty_note)+'</small>':'')+
              ""+'</div></td>';
          }).join("");
          return '<tr><th class="timetable-class-name">'+safe(cls.class_name)+' '+safe(cls.section||"")+'</th>'+cells+'</tr>';
        }).join("");
        const availabilityRow="";
        return '<section class="timetable-day"><h4>'+safe(day)+'</h4><div class="timetable-grid-wrap"><table class="timetable-grid"><thead><tr><th>Class</th>'+header+'</tr></thead><tbody>'+classRows+availabilityRow+'</tbody></table></div></section>';
      }).join("")||"<p>No timetable periods found.</p>";
      if(canEditTimetable)renderTimetableMatrix();
      if(canEditTimetable){
        document.querySelectorAll("[data-mark-absent]").forEach(button=>button.addEventListener("click",async()=>{
          const x=timetableRows.find(row=>row.id===button.dataset.markAbsent);if(!x||!x.teacher_user_id)return;
          if(!confirm("Mark "+(teacherNameMap.get(x.teacher_user_id)||"this teacher")+" absent for this period and open free-teacher choices?"))return;
          try{const {error}=await sb.from("timetable").update({period_type:"substitution",substitute_for_teacher_user_id:x.teacher_user_id,teacher_user_id:null,duty_note:((x.duty_note||"")+" Teacher marked absent").trim(),updated_at:new Date().toISOString()}).eq("id",x.id);if(error)throw error;msg("ttMessage","Teacher marked absent. Choose a free teacher from this period cell.");await refreshList();}catch(e){msg("ttMessage",getErrorMessage(e),true);}
        }));
        document.querySelectorAll("[data-cover-select]").forEach(select=>select.addEventListener("change",async()=>{
          const x=timetableRows.find(row=>row.id===select.dataset.coverSelect),newTeacher=select.value;if(!x||!newTeacher)return;
          if(newTeacher===x.substitute_for_teacher_user_id){msg("ttMessage","Absent teacher cannot be selected as their own substitute.",true);select.value="";return;}
          const free=timetableRows.some(other=>other.day_of_week===x.day_of_week&&(other.teacher_user_id===newTeacher||other.substitute_for_teacher_user_id===newTeacher)&&other.id!==x.id&&String(other.start_time||"").slice(0,5)<String(x.end_time||"").slice(0,5)&&String(other.end_time||"").slice(0,5)>String(x.start_time||"").slice(0,5));
          if(free){msg("ttMessage","This teacher already has a duty during this period. Please choose another.",true);select.value="";return;}
          try{const {error}=await sb.from("timetable").update({teacher_user_id:newTeacher,period_type:"substitution",updated_at:new Date().toISOString()}).eq("id",x.id);if(error)throw error;await notifyTeacher(newTeacher,"You have been assigned substitute duty for "+(teacherNameMap.get(x.substitute_for_teacher_user_id)||"an absent teacher")+" · "+x.day_of_week+" · "+x.start_time+"–"+x.end_time+".",x.id);msg("ttMessage","Substitute teacher assigned and notified.");await refreshList();}catch(e){msg("ttMessage",getErrorMessage(e),true);select.value="";}
        }));
        document.querySelectorAll("[data-edit-period]").forEach(button=>button.addEventListener("click",()=>{
          const x=timetableRows.find(row=>row.id===button.dataset.editPeriod);if(!x)return;
          document.getElementById("ttEditId").value=x.id;
          document.getElementById("ttClass").value=x.class_id;
          document.getElementById("ttDay").value=x.day_of_week;
          document.getElementById("ttPeriodNumber").value=x.period_number||"";
          document.getElementById("ttType").value=x.period_type||"regular";
          document.getElementById("ttSubject").value=x.subject||"";
          document.getElementById("ttStart").value=String(x.start_time||"").slice(0,5);
          document.getElementById("ttEnd").value=String(x.end_time||"").slice(0,5);
          document.getElementById("ttTeacher").value=x.teacher_user_id||"";
          document.getElementById("ttAbsentTeacher").value=x.substitute_for_teacher_user_id||"";
          document.getElementById("ttNote").value=x.duty_note||"";
          document.getElementById("saveTimetable").textContent="Update Period / Duty";
          document.getElementById("cancelTimetableEdit").style.display="inline-block";
          document.getElementById("ttMessage").textContent="Editing the selected period. Save to publish the updated duty.";
          document.getElementById("ttClass").scrollIntoView({behavior:"smooth",block:"center"});
        }));
        document.querySelectorAll("[data-delete-period]").forEach(button=>button.addEventListener("click",async()=>{
          const x=timetableRows.find(row=>row.id===button.dataset.deletePeriod);if(!x)return;
          if(!confirm("Delete this period from the class timetable?"))return;
          try{
            const {error}=await sb.from("timetable").delete().eq("id",x.id);if(error)throw error;
            if(x.teacher_user_id)await notifyTeacher(x.teacher_user_id,"Your duty was removed: "+x.subject+" ("+x.day_of_week+").",null);
            msg("ttMessage","Period deleted.");
            await refreshList();
          }catch(e){msg("ttMessage",getErrorMessage(e),true);}
        }));
      }
    };
    if(canEditTimetable){
      const absenceDate=document.getElementById("ttAbsenceDate");
      if(absenceDate){const now=new Date();absenceDate.value=[now.getFullYear(),String(now.getMonth()+1).padStart(2,"0"),String(now.getDate()).padStart(2,"0")].join("-");}
      const renderSubstitutionPlanner=async()=>{
        const box=document.getElementById("ttSubstitutionPlanner");if(!box)return;
        const date=document.getElementById("ttAbsenceDate")?.value;
        const absentId=document.getElementById("ttAbsenceTeacher")?.value;
        if(!date||!absentId){box.textContent="Select a date and absent teacher to view the periods that need cover.";return;}
        const day=new Date(date+"T00:00:00").toLocaleDateString("en-US",{weekday:"long"});
        box.textContent="Loading the absent teacher's periods and free teachers...";
        try{
          const [dutiesResult,allResult,subResult,absenceResult]=await Promise.all([
            sb.from("timetable").select("id,class_id,period_number,subject,teacher_user_id,teacher_name,classes(class_name,section)").eq("day_of_week",day).eq("teacher_user_id",absentId).order("period_number"),
            sb.from("timetable").select("period_number,teacher_user_id,substitute_for_teacher_user_id").eq("day_of_week",day).in("class_id",classes.map(x=>x.id)),
            sb.from("timetable_substitutions").select("timetable_id,period_number,substitute_teacher_user_id").eq("substitution_date",date),
            sb.from("teacher_absences").select("teacher_user_id").eq("academic_year_id",activeYear.id).eq("absence_date",date)
          ]);
          if(dutiesResult.error)throw dutiesResult.error;if(allResult.error)throw allResult.error;if(subResult.error)throw subResult.error;if(absenceResult.error)throw absenceResult.error;
          const duties=dutiesResult.data||[],allPeriods=allResult.data||[],savedSubs=subResult.data||[];
          const absentOnDate=new Set((absenceResult.data||[]).map(x=>x.teacher_user_id));
          if(!absentOnDate.has(absentId)){box.innerHTML='<p class="muted">पहले ऊपर <b>Add Absence</b> दबाकर इस तारीख की अनुपस्थिति सेव करें। उसके बाद ही substitute चुना जा सकेगा।</p>';return;}
          if(!duties.length){box.innerHTML='<div class="class-row" style="border-left:4px solid #d97706;padding:12px"><b>इस तारीख के लिए substitute duty उपलब्ध नहीं है।</b><p class="muted">'+safe(day)+' को Annual Master Timetable में इस शिक्षक का कोई period दर्ज नहीं है। तुम्हारी मौजूदा master timetable Monday से Saturday तक है; Sunday चुनने पर replace करने के लिए कोई period नहीं मिलेगा। जिस working day के लिए replacement चाहिए, वही तारीख चुनो।</p></div>';return;}
          box.innerHTML=duties.map(duty=>{
            const occupied=new Set(allPeriods.filter(x=>Number(x.period_number)===Number(duty.period_number)).flatMap(x=>[x.teacher_user_id,x.substitute_for_teacher_user_id]).filter(Boolean));
            savedSubs.filter(x=>Number(x.period_number)===Number(duty.period_number)&&x.timetable_id!==duty.id).forEach(x=>occupied.add(x.substitute_teacher_user_id));
            absentOnDate.forEach(id=>occupied.add(id));
            const saved=savedSubs.find(x=>x.timetable_id===duty.id);
            const options='<option value="">Select free teacher</option>'+teachers.filter(t=>!occupied.has(t.user_id)||t.user_id===saved?.substitute_teacher_user_id).map(t=>'<option value="'+safe(t.user_id)+'" '+(saved?.substitute_teacher_user_id===t.user_id?'selected':'')+'>'+safe(t.full_name)+'</option>').join("");
            return '<div class="class-row tt-substitution-duty"><b>'+safe(duty.classes?.class_name||"Class")+' '+safe(duty.classes?.section||"")+' · Period '+safe(duty.period_number)+'</b><div class="profile-grid"><label>Free substitute teacher<select data-substitute-for="'+safe(duty.id)+'">'+options+'</select></label><button type="button" data-save-substitute="'+safe(duty.id)+'">Save Duty</button>'+(saved?'<button type="button" data-remove-substitute="'+safe(duty.id)+'" style="background:#64748b">Clear Duty</button>':'')+'</div></div>';
          }).join("");
          box.querySelectorAll("[data-save-substitute]").forEach(button=>button.addEventListener("click",async()=>{
            const duty=duties.find(x=>x.id===button.dataset.saveSubstitute);
            const select=box.querySelector('[data-substitute-for="'+button.dataset.saveSubstitute+'"]');
            const substituteId=select?.value;
            if(!duty||!substituteId){msg("ttAbsenceMessage","Select an available substitute teacher.",true);return;}
            const occupied=new Set(allPeriods.filter(x=>Number(x.period_number)===Number(duty.period_number)).flatMap(x=>[x.teacher_user_id,x.substitute_for_teacher_user_id]).filter(Boolean));
            savedSubs.filter(x=>Number(x.period_number)===Number(duty.period_number)&&x.timetable_id!==duty.id).forEach(x=>occupied.add(x.substitute_teacher_user_id));
            absentOnDate.forEach(id=>occupied.add(id));
            if(occupied.has(substituteId)){msg("ttAbsenceMessage","यह शिक्षक इस period में पहले से व्यस्त है या आज अनुपस्थित है। दूसरा free teacher चुनें।",true);return;}
            const oldSub=savedSubs.find(x=>x.timetable_id===duty.id);
            button.disabled=true;
            try{
              const {error}=await sb.from("timetable_substitutions").upsert({
                academic_year_id:activeYear.id,substitution_date:date,timetable_id:duty.id,class_id:duty.class_id,
                period_number:duty.period_number,absent_teacher_user_id:absentId,substitute_teacher_user_id:substituteId,
                subject:duty.subject,created_by:currentProfile.user_id
              },{onConflict:"timetable_id,substitution_date"});
              if(error)throw error;
              const subName=teacherNameMap.get(substituteId)||"Substitute teacher";
              if(oldSub&&oldSub.substitute_teacher_user_id!==substituteId)await notifyTeacher(oldSub.substitute_teacher_user_id,"Your substitute duty was reassigned: "+date+" · "+duty.classes?.class_name+" · Period "+duty.period_number+".",duty.id);
              await notifyTeacher(substituteId,"Substitute duty on "+date+": "+duty.classes?.class_name+" · Period "+duty.period_number+".",duty.id);
              await notifyTeacher(absentId,"Your duty on "+date+" ("+duty.classes?.class_name+" · Period "+duty.period_number+") is covered by "+subName+".",duty.id);
              msg("ttAbsenceMessage","Substitute duty saved for "+duty.classes?.class_name+" Period "+duty.period_number+". Relevant teachers have been notified.");
              await renderSubstitutionPlanner();
            }catch(e){msg("ttAbsenceMessage",getErrorMessage(e),true);}finally{button.disabled=false;}
          }));
          box.querySelectorAll("[data-remove-substitute]").forEach(button=>button.addEventListener("click",async()=>{
            const duty=duties.find(x=>x.id===button.dataset.removeSubstitute);
            const oldSub=savedSubs.find(x=>x.timetable_id===button.dataset.removeSubstitute);
            if(!duty||!oldSub)return;
            if(!confirm("इस period की substitute duty हटाएँ? Annual Master नहीं बदलेगा।"))return;
            button.disabled=true;
            try{
              const {error}=await sb.from("timetable_substitutions").delete().eq("timetable_id",duty.id).eq("substitution_date",date);
              if(error)throw error;
              await notifyTeacher(oldSub.substitute_teacher_user_id,"Your substitute duty was cancelled: "+date+" · "+duty.classes?.class_name+" · Period "+duty.period_number+".",duty.id);
              await notifyTeacher(absentId,"Your regular duty is no longer covered by a substitute: "+date+" · "+duty.classes?.class_name+" · Period "+duty.period_number+".",duty.id);
              msg("ttAbsenceMessage","Date-specific substitute duty cleared. Annual Master remains unchanged.");
              await renderSubstitutionPlanner();
            }catch(e){msg("ttAbsenceMessage",getErrorMessage(e),true);}finally{button.disabled=false;}
          }));
        }catch(e){box.textContent="Substitute planner error: "+getErrorMessage(e);}
      };
      const refreshAbsences=async()=>{
        const list=document.getElementById("ttAbsenceList");if(!list)return;
        const {data,error}=await sb.from("teacher_absences").select("id,absence_date,teacher_user_id,teacher_name,note").eq("academic_year_id",activeYear.id).order("absence_date",{ascending:false});
        if(error){list.textContent=getErrorMessage(error);return;}
        list.innerHTML=(data||[]).length?'<div class="tt-absence-list">'+data.map(a=>'<div class="tt-absence-item"><b>'+safe(a.teacher_name||teacherNameMap.get(a.teacher_user_id)||"Teacher")+'</b><span>'+safe(a.absence_date)+'</span><small>'+safe(a.note||"")+'</small><button type="button" data-plan-absence="'+safe(a.id)+'">Plan Duties</button><button type="button" data-remove-absence="'+safe(a.id)+'">Remove</button></div>').join("")+'</div>':'<p class="muted">No absences recorded.</p>';
        list.querySelectorAll("[data-plan-absence]").forEach(btn=>btn.addEventListener("click",async()=>{
          const absence=(data||[]).find(x=>x.id===btn.dataset.planAbsence);if(!absence)return;
          document.getElementById("ttAbsenceDate").value=absence.absence_date;
          document.getElementById("ttAbsenceTeacher").value=absence.teacher_user_id;
          await renderSubstitutionPlanner();
          document.getElementById("ttSubstitutionPlanner")?.scrollIntoView({behavior:"smooth",block:"nearest"});
        }));
        list.querySelectorAll("[data-remove-absence]").forEach(btn=>btn.addEventListener("click",async()=>{if(!confirm("Remove this absence record and its date-specific substitute duties?"))return;const absence=(data||[]).find(x=>x.id===btn.dataset.removeAbsence);if(absence){const subDel=await sb.from("timetable_substitutions").delete().eq("substitution_date",absence.absence_date).eq("absent_teacher_user_id",absence.teacher_user_id);if(subDel.error){msg("ttAbsenceMessage",getErrorMessage(subDel.error),true);return;}}const del=await sb.from("teacher_absences").delete().eq("id",btn.dataset.removeAbsence);if(del.error){msg("ttAbsenceMessage",getErrorMessage(del.error),true);return;}await refreshAbsences();await renderSubstitutionPlanner();}));
      };
      document.getElementById("ttAddAbsence").addEventListener("click",async()=>{
        const date=document.getElementById("ttAbsenceDate").value,teacherId=document.getElementById("ttAbsenceTeacher").value,teacher=teachers.find(t=>t.user_id===teacherId),note=document.getElementById("ttAbsenceNote").value.trim();
        if(!date||!teacherId){msg("ttAbsenceMessage","Date aur teacher select karein.",true);return;}
        const {error}=await sb.from("teacher_absences").upsert({academic_year_id:activeYear.id,absence_date:date,teacher_user_id:teacherId,teacher_name:teacher?.full_name||"",note:note||null,created_by:currentProfile.user_id},{onConflict:"academic_year_id,absence_date,teacher_user_id"});
        if(error){msg("ttAbsenceMessage",getErrorMessage(error),true);return;}
        document.getElementById("ttAbsenceNote").value="";
        document.getElementById("ttAbsenceTeacher").value=teacherId;
        msg("ttAbsenceMessage","Absent teacher saved. Their periods are ready below; choose a free teacher for each period.");await refreshAbsences();await renderSubstitutionPlanner();
      });
      await refreshAbsences();
      document.getElementById("ttAbsenceDate").addEventListener("change",renderSubstitutionPlanner);
      document.getElementById("ttAbsenceTeacher").addEventListener("change",renderSubstitutionPlanner);
      document.getElementById("ttMatrixDay").addEventListener("change",()=>{matrixDay=document.getElementById("ttMatrixDay").value;renderTimetableMatrix();});
      document.getElementById("ttAddPeriod").addEventListener("click",()=>{
        const n=Math.max(0,...timetablePeriods.map(p=>Number(p.number)||0))+1;
        if(n>20){msg("ttMatrixMessage","Maximum 20 periods allowed.",true);return;}
        timetablePeriods.push({number:n,start_time:"",end_time:""});renderTimetableMatrix();
      });
      document.getElementById("ttSaveMatrix").addEventListener("click",async()=>{
        const periods=[...timetablePeriods].sort((a,b)=>a.number-b.number);
        if(!periods.length){msg("ttMatrixMessage","Add at least one period.",true);return;}
        const numbers=new Set();for(const p of periods){if(!Number.isInteger(Number(p.number))||p.number<1||p.number>20||numbers.has(Number(p.number))){msg("ttMatrixMessage","Period number sahi aur unique rakhein.",true);return;}numbers.add(Number(p.number));}
        const payloads=[],deletions=[],conflicts=[];
        for(const day of dayOrder)for(const cls of classes)for(const p of periods){
          const draftDay=matrixDay==="All Days"?"Monday":day;const key=draftDay+"|"+cls.id+"|"+p.number,draft=matrixDraft[key];
          const old=timetableRows.find(x=>x.class_id===cls.id&&x.day_of_week===day&&Number(x.period_number)===Number(p.number));
          const teacherName=draft?draft.teacher:(old?.teacher_name||teacherNameMap.get(old?.teacher_user_id)||"");
          if(draft?.clear&&old){deletions.push(old);continue;}
          if(!teacherName&&!old)continue;
          if(!teacherName){conflicts.push(cls.class_name+" P"+p.number+": teacher name is required");continue;}
          const matched=teachers.find(t=>t.full_name.trim().toLowerCase()===teacherName.trim().toLowerCase());
          payloads.push({class_id:cls.id,day_of_week:day,period_number:Number(p.number),period_type:"regular",subject:"",teacher_user_id:matched?.user_id||null,teacher_name:teacherName, start_time:null,end_time:null,substitute_for_teacher_user_id:null,duty_note:null,assigned_by:currentProfile.user_id,updated_at:new Date().toISOString()});
        }
        if(conflicts.length){msg("ttMatrixMessage","Save roka gaya: "+conflicts.slice(0,6).join(" | "),true);return;}
        const button=document.getElementById("ttSaveMatrix");button.disabled=true;
        try{
          const settingSave=await sb.from("timetable_settings").upsert({academic_year_id:activeYear.id,periods:periods.map(p=>({number:Number(p.number)})),updated_by:currentProfile.user_id,updated_at:new Date().toISOString()},{onConflict:"academic_year_id"});
          if(settingSave.error)throw settingSave.error;
          for(const old of deletions){const del=await sb.from("timetable").delete().eq("id",old.id);if(del.error)throw del.error;if(old.teacher_user_id)await notifyTeacher(old.teacher_user_id,"Your timetable duty was removed: "+old.subject+" · "+old.day_of_week+".",null);}
          let savedRows=[];
          if(payloads.length){const saved=await sb.from("timetable").upsert(payloads,{onConflict:"class_id,day_of_week,period_number"}).select("id,class_id,day_of_week,period_number,subject,teacher_user_id,teacher_name");if(saved.error)throw saved.error;savedRows=saved.data||[];}
          for(const row of savedRows){const old=timetableRows.find(x=>x.class_id===row.class_id&&x.day_of_week===row.day_of_week&&Number(x.period_number)===Number(row.period_number));if(old?.teacher_user_id&&old.teacher_user_id!==row.teacher_user_id)await notifyTeacher(old.teacher_user_id,"Your previous duty was reassigned: "+row.subject+" · "+row.day_of_week+".",null);if(row.teacher_user_id&&old?.teacher_user_id!==row.teacher_user_id)await notifyTeacher(row.teacher_user_id,"A timetable duty has been assigned to you: "+row.subject+" · "+row.day_of_week+".",row.id);}
          Object.keys(matrixDraft).forEach(k=>delete matrixDraft[k]);msg("ttMatrixMessage",matrixDay==="All Days"?"All Days ka same timetable Monday–Saturday ke liye save ho gaya. Kisi ek din ka difference karne ke liye Day dropdown se woh din chun kar edit karein.":"Selected day ka timetable save ho gaya.");await refreshList();
        }catch(e){msg("ttMatrixMessage",getErrorMessage(e),true);}finally{button.disabled=false;}
      });
      document.getElementById("cancelTimetableEdit").addEventListener("click",clearForm);
      document.getElementById("ttFilterClass").addEventListener("change",()=>refreshList().catch(e=>msg("ttMessage",getErrorMessage(e),true)));
      document.getElementById("ttFilterDay").addEventListener("change",()=>refreshList().catch(e=>msg("ttMessage",getErrorMessage(e),true)));
      document.getElementById("ttRefresh").addEventListener("click",()=>refreshList().catch(e=>msg("ttMessage",getErrorMessage(e),true)));
    }else{
      const nr=await sb.from("timetable_notifications").select("id,message,created_at,is_read").eq("recipient_user_id",currentProfile.user_id).order("created_at",{ascending:false}).limit(15);
      if(nr.error)throw nr.error;
      const notes=nr.data||[];
      const todayLocal=new Date().toLocaleDateString("en-CA");
      const [coverResult,absenceResult]=await Promise.all([
        sb.from("timetable_substitutions").select("substitution_date,period_number,subject,classes!inner(class_name,section,academic_year_id)").eq("substitute_teacher_user_id",currentProfile.user_id).eq("classes.academic_year_id",activeYear.id).gte("substitution_date",todayLocal).order("substitution_date"),
        sb.from("timetable_substitutions").select("substitution_date,period_number,subject,classes!inner(class_name,section,academic_year_id)").eq("absent_teacher_user_id",currentProfile.user_id).eq("classes.academic_year_id",activeYear.id).gte("substitution_date",todayLocal).order("substitution_date")
      ]);
      if(coverResult.error)throw coverResult.error;if(absenceResult.error)throw absenceResult.error;
      const coverDuties=coverResult.data||[],coveredDuties=absenceResult.data||[];
      const substitutionHtml=(coverDuties.length||coveredDuties.length)
        ? '<h4>Date-specific Substitute Duties</h4>'+coverDuties.map(x=>'<div class="class-row"><b>Substitute duty · '+safe(x.classes?.class_name||"Class")+' '+safe(x.classes?.section||"")+'</b><p>'+safe(x.substitution_date)+' · Period '+safe(x.period_number)+' · '+safe(x.subject)+'</p></div>').join("")+coveredDuties.map(x=>'<div class="class-row"><b>Your regular duty is covered · '+safe(x.classes?.class_name||"Class")+' '+safe(x.classes?.section||"")+'</b><p>'+safe(x.substitution_date)+' · Period '+safe(x.period_number)+' · '+safe(x.subject)+'</p></div>').join("")
        : '<p class="muted">No upcoming substitute duties.</p>';
      document.getElementById("ttNotifications").innerHTML='<h4>Duty Updates</h4>'+(notes.map(n=>'<div class="class-row"><b>'+safe(n.message)+'</b><p class="muted">'+safe(formatDate(n.created_at))+(n.is_read?' · Seen':' · New')+'</p></div>').join("")||'<p class="muted">No new duty updates.</p>')+substitutionHtml;
      const unread=notes.filter(n=>!n.is_read).map(n=>n.id);
      if(unread.length)await sb.from("timetable_notifications").update({is_read:true}).in("id",unread);
    }
    await refreshList();return;
  }

  if(moduleName==="Teachers"){
    if(!hasRole("principal")){content.textContent="You do not have permission to perform this action.";return;}
    const teacherViewYear=await getViewAcademicYear();
    const teacherHistoricalView=isHistoricalAcademicYearView();
    content.innerHTML='<h2>Teacher Directory & Class Assignments — '+safe(teacherViewYear?.name||"Academic Session")+'</h2><div class="panel"><h3>Create Teacher Login</h3><label>Teacher Full Name</label><input id="newTeacherName"><label>Mobile Number</label><input id="newTeacherPhone" type="tel" placeholder="10-digit mobile"><button id="createTeacherButton">Create Teacher Account</button><p id="newTeacherMessage"></p><div id="newTeacherResult"></div></div><div class="panel"><h3>Reset Teacher Password</h3><p class="muted">Select a teacher and generate a new temporary password. The old password cannot be viewed.</p><label>Teacher</label><select id="resetTeacherSelect"><option value="">Select teacher</option></select><button type="button" id="resetTeacherPasswordButton">Generate New Password</button><p id="resetTeacherPasswordStatus"></p><div id="resetTeacherPasswordResult"></div></div><div class="panel"><h3>Notice Publishing Permission</h3><p class="muted">Only selected teachers will have permission to publish school notices.</p><div id="teacherPermissions">Loading teachers...</div><p id="teacherPermissionStatus"></p></div><div class="panel"><h3>Assign Teacher to Class</h3><p class="muted">Select the teacher role for this class.</p><label>Teacher</label><select id="assignTeacher"><option value="">Select teacher</option></select><label>Class</label><select id="assignClass"><option value="">Select class</option></select><label>Teacher Assignment Type</label><select id="assignmentType"><option value="class_teacher">Class Teacher</option><option value="class_incharge">Class In-charge</option><option value="extra_teacher">Extra Teacher</option><option value="subject_teacher">Subject Teacher</option></select><p class="muted">Only the Class In-charge can add student admissions to their assigned class. Other roles will have standard teacher permissions.</p><button id="saveAssignment">Save Class Assignment</button><p id="assignmentMessage"></p></div><div class="panel"><h3>Current Assignments</h3><div id="teacherList">Loading...</div></div>';
    const activeYear = teacherViewYear;
    if (!activeYear) throw new Error("No academic session was selected.");
    let tr,cr;
    try {
      [tr,cr]=await Promise.all([
        sb.from("profiles").select("user_id,full_name,phone,can_publish_notices,is_active").eq("role","teacher").order("full_name"),
        (async()=>{let q=sb.from("classes").select("id,class_name,section,academic_year_id,is_active").eq("academic_year_id",activeYear.id);if(!teacherHistoricalView)q=q.eq("is_active",true);return await q.order("class_name");})()
      ]);
      if(tr.error)throw tr.error;if(cr.error)throw cr.error;
      await window.JLPSOffline?.snapshot("teacherProfiles",tr.data||[]);
      await window.JLPSOffline?.snapshot("classes",cr.data||[]);
    } catch(fetchError) {
      if(!window.JLPSOffline?.isNetworkError(fetchError))throw fetchError;
      tr={data:await window.JLPSOffline?.snapshot("teacherProfiles")||[]};
      cr={data:await window.JLPSOffline?.snapshot("classes")||[]};
      if(!tr.data.length)throw new Error("The teacher list has not been loaded online yet. Open the Teachers module once while online.");
    }
    if(!navigator.onLine) {
      document.getElementById("createTeacherButton").disabled=true;
      document.getElementById("newTeacherMessage").textContent="An internet connection is required to create a new teacher login.";
      document.getElementById("teacherPermissionStatus").textContent="Teacher account and notice permission changes require an internet connection. Class assignments can be queued offline.";
    }
    document.getElementById("createTeacherButton").addEventListener("click",async()=>{
      const full_name=document.getElementById("newTeacherName").value.trim(),phone=document.getElementById("newTeacherPhone").value.trim(),button=document.getElementById("createTeacherButton"),status=document.getElementById("newTeacherMessage"),out=document.getElementById("newTeacherResult");
      if(!full_name||!normalizePhone(phone)){status.textContent="Enter the teacher's name and a valid 10-digit mobile number.";return;}
      if(!confirm("Create a new teacher login?"))return;
      button.disabled=true;status.textContent="Creating the teacher account...";out.innerHTML="";
      try{
        const {data,error}=await sb.functions.invoke("create-teacher-account",{body:{full_name,phone}});
        if(error)throw error;if(!data?.success)throw new Error(data?.error||"Could not create the teacher account.");
        out.innerHTML='<div class="panel"><h3 class="success">Teacher Account Created</h3><p><b>Name:</b> '+safe(data.full_name)+'</p><p><b>Login Mobile:</b> '+safe(data.login_mobile)+'</p><label>Initial Password (shown only once)</label><input id="newTeacherTempPassword" readonly value="'+safe(data.password)+'"><button type="button" onclick="copyTeacherTempPassword()">Copy Password</button><p class="muted">Share the password securely with the teacher. The original password cannot be retrieved later.</p></div>';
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
        status.textContent="Account created. The teacher can now sign in using their mobile number. You can then assign a class.";
        document.getElementById("newTeacherName").value="";
        document.getElementById("newTeacherPhone").value="";
      }catch(e){status.textContent="Create failed: "+getErrorMessage(e);}
      finally{button.disabled=false;}
    });
    const resetTeacherSelect=document.getElementById("resetTeacherSelect");
    resetTeacherSelect.innerHTML='<option value="">Select teacher</option>'+(tr.data||[]).filter(t=>t.is_active!==false).map(t=>'<option value="'+safe(t.user_id)+'">'+safe(t.full_name)+' · '+safe(t.phone||"")+'</option>').join("");
    if(!navigator.onLine)document.getElementById("resetTeacherPasswordButton").disabled=true;
    document.getElementById("resetTeacherPasswordButton").addEventListener("click",async()=>{
      const teacherId=resetTeacherSelect.value,button=document.getElementById("resetTeacherPasswordButton"),status=document.getElementById("resetTeacherPasswordStatus"),out=document.getElementById("resetTeacherPasswordResult");
      if(!teacherId){status.textContent="Select a teacher first.";return;}
      const teacher=(tr.data||[]).find(t=>t.user_id===teacherId);
      if(!teacher||teacher.is_active===false){status.textContent="Only active teacher accounts can be reset.";return;}
      if(!confirm("Generate a new password for "+teacher.full_name+"? Their current password will stop working."))return;
      button.disabled=true;out.innerHTML="";status.textContent="Generating a secure new password...";
      try{
        const {data,error}=await sb.functions.invoke("reset-teacher-password",{body:{teacher_user_id:teacherId}});
        if(error)throw error;if(!data?.success)throw new Error(data?.error||"Password reset failed.");
        out.innerHTML='<div class="panel"><h3 class="success">New Teacher Password Ready</h3><p><b>Teacher:</b> '+safe(data.full_name)+'</p><p><b>Login Mobile:</b> '+safe(data.login_mobile||teacher.phone||"")+'</p><label>New Password — shown only now</label><input id="resetTeacherNewPassword" readonly value="'+safe(data.password)+'"><button type="button" id="copyResetTeacherPassword">Copy Password</button><p class="muted">Give this password securely to the teacher. It cannot be retrieved from the portal again. Ask the teacher to change it after signing in.</p></div>';
        document.getElementById("copyResetTeacherPassword").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(data.password);status.textContent="Password copied. Share it securely."; }catch{status.textContent="Copy was blocked. Select and copy the password manually."; }});
        status.textContent="Password reset successfully. Share the new password securely with the teacher.";
      }catch(e){status.textContent="Password reset failed: "+getErrorMessage(e);}
      finally{button.disabled=false;}
    });
    function renderTeacherPermissions() {
      const box = document.getElementById("teacherPermissions");
      if (!box) return;
      box.innerHTML = (tr.data || []).map(t =>
        teacherHistoricalView
          ? '<div class="class-row"><b>' + safe(t.full_name) + '</b> · ' + safe(t.phone || '') + '<p class="muted">' + (t.is_active === false ? 'Inactive account' : 'Active account') + ' · School-wide staff profile</p></div>'
          : '<div class="class-row"><div><b>' + safe(t.full_name) + '</b> · ' + safe(t.phone || '') + '<p class="muted">' + (t.is_active === false ? 'Inactive — login blocked' : 'Active') + ' · Notices: ' + (t.can_publish_notices ? 'Allowed' : 'Not allowed') + '</p></div><div><label><input type="checkbox" data-teacher-permission="' + safe(t.user_id) + '" ' + (t.can_publish_notices ? 'checked' : '') + ' style="width:auto"> Notice permission</label><button type="button" data-edit-teacher="' + safe(t.user_id) + '">Edit Details</button><button type="button" data-toggle-teacher="' + safe(t.user_id) + '" data-active="' + (t.is_active === false ? 'false' : 'true') + '">' + (t.is_active === false ? 'Reactivate' : 'Deactivate') + '</button></div></div>'
      ).join("") || "<p>No teacher accounts yet.</p>";
      if (!teacherHistoricalView) {
        box.querySelectorAll("[data-teacher-permission]").forEach(input => input.addEventListener("change", () => setTeacherNoticePermission(input.dataset.teacherPermission,input.checked)));
        box.querySelectorAll("[data-edit-teacher]").forEach(button => button.addEventListener("click", () => {
          const teacher = (tr.data || []).find(item => item.user_id === button.dataset.editTeacher);
          if (teacher) editTeacherAccount(teacher.user_id, teacher.full_name, teacher.phone || "");
        }));
      }
      if (!navigator.onLine) box.querySelectorAll("input,button").forEach(control => { if (!control.hasAttribute("data-remove-assignment")) control.disabled = true; });
      box.querySelectorAll("[data-toggle-teacher]").forEach(button => button.addEventListener("click", async () => {
        const teacher = (tr.data || []).find(item => item.user_id === button.dataset.toggleTeacher);
        if (!teacher) return;
        const nextActive = button.dataset.active === "false";
        const warning = nextActive
          ? "Allow this teacher to sign in again? Class assignments will need to be added manually."
          : "Deactivate this teacher login? Their class assignments will be removed, but attendance, homework, and other historical records will be preserved.";
        if (!confirm(warning)) return;
        button.disabled = true;
        try {
          const {data,error} = await sb.functions.invoke("set-teacher-status",{body:{user_id:teacher.user_id,active:nextActive}});
          if (error) throw error;
          if (!data?.success) throw new Error(data?.error || "Could not update the teacher status.");
          teacher.is_active = nextActive;
          if (!nextActive) teacher.can_publish_notices = false;
          renderTeacherPermissions();
          document.getElementById("assignTeacher").innerHTML='<option value="">Select teacher</option>'+(tr.data||[]).filter(t=>t.is_active!==false).map(t=>'<option value="'+safe(t.user_id)+'">'+safe(t.full_name)+' · '+safe(t.phone||"")+'</option>').join("");
          await loadAssignments();
          alert(nextActive ? "Teacher account reactivated. Assign the class again." : "Teacher login deactivated. Previous school records are preserved.");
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
      if(!teacher_user_id||!class_id||!assignment_type){msg("assignmentMessage","Select a teacher, class, and assignment type.",true);return;}
      try {
        const result=await window.JLPSOffline.rpc("principal_upsert_teacher_assignment",{p_teacher_user_id:teacher_user_id,p_class_id:class_id,p_assignment_type:assignment_type});
        if(result.offline) {
          const cached=await window.JLPSOffline.snapshot("teacherAssignments")||[];
          const next=cached.filter(x=>!(x.teacher_user_id===teacher_user_id&&x.class_id===class_id));
          next.push({id:"offline-"+crypto.randomUUID(),teacher_user_id,class_id,is_class_incharge:assignment_type==="class_incharge",assignment_type,classes:(cr.data||[]).find(x=>x.id===class_id)||null});
          await window.JLPSOffline.snapshot("teacherAssignments",next);
          msg("assignmentMessage","Class assignment is saved on this device. It will sync when internet is available and Principal authorization is confirmed.");
        } else {
          if(!result.data?.success)throw new Error(result.data?.error||"Could not save the assignment.");
          msg("assignmentMessage","Class assignment saved successfully.");
        }
        await loadAssignments();
      } catch(e){msg("assignmentMessage",getErrorMessage(e),true);}
    });
    async function loadAssignments(){
      let rows=[];
      try {
        const r=await sb.from("teacher_assignments")
          .select("id,teacher_user_id,is_class_incharge,assignment_type,classes!inner(class_name,section,academic_year_id)")
          .eq("classes.academic_year_id",teacherViewYear.id)
          .order("created_at",{ascending:false});
        if(r.error)throw r.error;rows=r.data||[];await window.JLPSOffline?.snapshot("teacherAssignments:"+teacherViewYear.id,rows);
      } catch(error) {
        if(!window.JLPSOffline?.isNetworkError(error))throw error;
        rows=await window.JLPSOffline?.snapshot("teacherAssignments:"+teacherViewYear.id)||[];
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
    if(!hasRole("principal")){content.textContent="You do not have permission to perform this action.";return;}
    content.innerHTML='<h2>Year-end Selective Data Cleanup</h2><div class="cleanup-warning">Download the full Excel backup for this session first. Use Select All to select every listed category, or select whole categories individually. Student cleanup removes only this session’s enrollment links; student master profiles, parent records, child links, classes, and login accounts are retained. Deleting fee records also deletes their linked fee payment rows. Shared legacy notices and fee receipts/credits are retained.</div><label>Academic Session</label><select id="cleanupYearSelect"><option value="">Loading sessions...</option></select><button id="loadYearCleanup">Preview Records</button><div id="yearCleanupRows"></div><button id="runYearCleanup" disabled>Delete Selected Records</button><p id="yearCleanupStatus"></p>';
    const yr=await sb.from("academic_years").select("id,name").eq("is_active",false).order("start_date",{ascending:false});if(yr.error)throw yr.error;
    document.getElementById("cleanupYearSelect").innerHTML='<option value="">'+((yr.data||[]).length?"Select an inactive session":"No inactive sessions available")+'</option>'+(yr.data||[]).map(y=>'<option value="'+safe(y.id)+'">'+safe(y.name)+'</option>').join("");
    if(!(yr.data||[]).length)document.getElementById("yearCleanupStatus").textContent="No inactive academic sessions are available. Create and activate a new session before cleaning an older session.";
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
      del.disabled=true;if(!yearId){box.textContent="Select an academic session.";return;}box.textContent="Loading records...";
      try{
        const backupResult=await sb.from("school_backup_logs").select("file_name,created_at").eq("academic_year_id",yearId).eq("created_by",currentProfile.user_id).gte("created_at",new Date(Date.now()-24*60*60*1000).toISOString()).order("created_at",{ascending:false}).limit(1);
        if(backupResult.error)throw backupResult.error;
        const verifiedBackup=backupResult.data?.[0]||null;
        const classes=await sb.from("classes").select("id,class_name,section").eq("academic_year_id",yearId);if(classes.error)throw classes.error;
        const classIds=(classes.data||[]).map(c=>c.id),classMap=new Map((classes.data||[]).map(c=>[c.id,c.class_name+" "+(c.section||"")]));
        const specs=[
          {key:"attendance",label:"Attendance",query:()=>sb.from("attendance").select("id,attendance_date,status,student_id,class_id,students(full_name)").in("class_id",classIds).order("attendance_date",{ascending:false})},
          {key:"homework",label:"Homework",query:()=>sb.from("homework").select("id,title,subject,class_id,created_at").in("class_id",classIds).order("created_at",{ascending:false})},
          {key:"fee_records",label:"Fee Records + linked Payments",query:()=>sb.from("fee_records").select("id,fee_title,amount,student_id,students(full_name)").eq("academic_year_id",yearId)},
          {key:"monthly_fee_schedules",label:"Monthly Fee Setup",query:()=>sb.from("class_fee_schedules").select("id,class_id,monthly_amount,effective_month").eq("academic_year_id",yearId)},
          {key:"admission_fee_schedules",label:"Admission / Annual Fee Setup",query:()=>sb.from("class_admission_fee_schedules").select("id,class_id,amount").eq("academic_year_id",yearId)},
          {key:"admission_fee_overrides",label:"Student Admission Fee Overrides",query:()=>sb.from("student_admission_fee_overrides").select("id,student_id,amount,students(full_name)").eq("academic_year_id",yearId)},
          {key:"results",label:"Examination Results",query:()=>sb.from("results").select("id,exam_name,subject,marks_obtained,student_id,students(full_name)").eq("academic_year_id",yearId)},
          {key:"timetable",label:"Timetable",query:()=>sb.from("timetable").select("id,day_of_week,subject,class_id").in("class_id",classIds)},
          {key:"teacher_assignments",label:"Teacher Class Assignments",query:()=>sb.from("teacher_assignments").select("id,teacher_user_id,class_id").in("class_id",classIds)},
          {key:"notices",label:"Session Notices",query:()=>sb.from("notices").select("id,title,created_at").eq("academic_year_id",yearId)},
          {key:"student_enrollments",label:"Students — Session Enrollments Only (student profiles remain)",query:()=>sb.from("student_enrollments").select("id,student_id,class_id,students(full_name)").eq("academic_year_id",yearId)}
        ];
        let html="",total=0;
        for(const spec of specs){
          if(spec.key!=="fee_records"&&!classIds.length)continue;
          const rows=await fetchAllCleanupRows(spec.query);total+=rows.length;
          html+='<section class="panel"><h3>'+spec.label+' ('+rows.length+')</h3><label class="class-row"><input type="checkbox" class="year-clean-category" data-kind="'+spec.key+'" '+(rows.length?'':'disabled')+'> Select entire '+spec.label+'</label>';
          html+=rows.map(x=>{
            const label=spec.key==="attendance"?(x.students?.full_name||"Student")+" · "+x.attendance_date+" · "+x.status:
              spec.key==="homework"?x.title+" · "+x.subject+" · "+(classMap.get(x.class_id)||""):
              spec.key==="fee_records"?(x.students?.full_name||"Student")+" · "+x.fee_title+" · "+formatAmount(x.amount):
              spec.key==="results"?(x.students?.full_name||"Student")+" · "+x.exam_name+" · "+x.subject:
              spec.key==="timetable"?x.day_of_week+" · "+x.subject+" · "+(classMap.get(x.class_id)||""):
              spec.key==="notices"?x.title+" · "+formatDate(x.created_at):
              spec.key==="student_enrollments"?(x.students?.full_name||"Student")+" · "+(classMap.get(x.class_id)||"")+" · Session enrollment":
              spec.key==="monthly_fee_schedules"?(classMap.get(x.class_id)||"")+" · "+formatAmount(x.monthly_amount)+" · "+formatDate(x.effective_month):
              spec.key==="admission_fee_schedules"?(classMap.get(x.class_id)||"")+" · "+formatAmount(x.amount):
              spec.key==="admission_fee_overrides"?(x.students?.full_name||"Student")+" · "+formatAmount(x.amount):
              (classMap.get(x.class_id)||"")+" · Teacher assignment";
            return '<label class="class-row"><input type="checkbox" class="year-clean-item" data-kind="'+spec.key+'" value="'+safe(x.id)+'"> '+safe(label)+'</label>';
          }).join("");
          html+=rows.length?"":'<p class="muted">No records.</p>';
          html+='</section>';
        }
        box.innerHTML='<section class="panel"><h3>Select All Categories</h3><label class="class-row"><input type="checkbox" id="yearCleanupSelectAll" '+(total?'':'disabled')+'> <b>Select All — all available records in this session ('+total+')</b></label><p class="muted">You can also select a complete category heading below.</p></section>'+html;
        const selectAll=document.getElementById("yearCleanupSelectAll");
        selectAll?.addEventListener("change",()=>{document.querySelectorAll(".year-clean-item").forEach(cb=>cb.checked=selectAll.checked);document.querySelectorAll(".year-clean-category").forEach(cb=>cb.checked=selectAll.checked);});
        document.querySelectorAll(".year-clean-category").forEach(group=>group.addEventListener("change",()=>{document.querySelectorAll('.year-clean-item[data-kind="'+group.dataset.kind+'"]').forEach(cb=>cb.checked=group.checked);}));
        box.addEventListener("change",ev=>{if(ev.target?.classList?.contains("year-clean-item")){const kind=ev.target.dataset.kind,items=[...document.querySelectorAll('.year-clean-item[data-kind="'+kind+'"]')],group=document.querySelector('.year-clean-category[data-kind="'+kind+'"]');if(group)group.checked=items.length>0&&items.every(cb=>cb.checked);if(selectAll)selectAll.checked=[...document.querySelectorAll(".year-clean-item")].every(cb=>cb.checked);}});
        del.disabled=total===0||!verifiedBackup;
        document.getElementById("yearCleanupStatus").textContent=verifiedBackup
          ?"Preview ready. Verified backup: "+verifiedBackup.file_name+" ("+formatDate(verifiedBackup.created_at)+"). Only the records you select can be deleted."
          :"Preview ready, but no verified Excel backup from the last 24 hours exists for this session. Deletion is disabled until a fresh backup is confirmed.";
      }catch(e){box.textContent="Preview failed: "+getErrorMessage(e);}
    }
    async function runYearCleanup(){
      const yearId=document.getElementById("cleanupYearSelect").value,chosen=[...document.querySelectorAll(".year-clean-item:checked")];
      if(!yearId||!chosen.length){msg("yearCleanupStatus","Select records to delete.",true);return;}
      const records={attendance:[],homework:[],fee_records:[],results:[],timetable:[],teacher_assignments:[],notices:[],student_enrollments:[],monthly_fee_schedules:[],admission_fee_schedules:[],admission_fee_overrides:[]};
      chosen.forEach(x=>records[x.dataset.kind].push(x.value));
      const selectedCount=chosen.length;
      if(!confirm("PERMANENT DELETE: "+selectedCount+" selected records will be removed from this inactive session. Fee records also remove linked fee payment rows; student selection removes session enrollment links only (student profiles and parent logins remain); session notices, results, homework, attendance, timetable, assignments and fee setup selected above will be deleted. Fee receipts/credits and shared legacy notices are retained. A recent verified backup is required. Continue?"))return;
      const button=document.getElementById("runYearCleanup");button.disabled=true;
      try{const {data,error}=await sb.rpc("cleanup_academic_year_records",{p_academic_year_id:yearId,p_records:records});if(error)throw error;document.getElementById("yearCleanupStatus").textContent="Cleanup complete: "+JSON.stringify(data);await loadYearCleanup();}
      catch(e){msg("yearCleanupStatus","Cleanup failed: "+getErrorMessage(e),true);}
      finally{button.disabled=false;}
    }
    return;
  }

  if(moduleName==="Parent Mobile Logins"){
    if(!hasRole("principal")){content.textContent="You do not have permission to perform this action.";return;}
    content.innerHTML='<h2>Parent Mobile Login Management</h2>'+
      '<div class="panel"><h3>Search Parent by Mobile Number</h3><p>Enter a mobile number and select Search. All children linked to this number will be shown together.</p><label>Parent Mobile Number</label><input id="parentChildrenSearchPhone" type="tel" inputmode="numeric" placeholder="10-digit mobile number"><button type="button" id="searchParentChildrenButton">Search</button><p id="searchParentChildrenStatus"></p><div id="searchParentChildrenResults"></div></div>'+
      '<div class="panel"><h3>Create Parent Login</h3><p>The mobile number will be the Parent Login ID. A password will be generated for a new number. If the same number is entered again, children will be added to the existing login and its password will remain unchanged.</p>'+
      '<input id="parentLoginName" type="hidden">'+
      '<label>Parent Mobile Number (Login ID)</label><input id="parentLoginPhone" type="tel" placeholder="Father ya Mother 10 digit number">'+
      '<input id="parentLoginRelation" type="hidden" value="Parent">'+
      '<p class="muted">Enter the number that should be used for the login. The system will search both the Father Mobile and Mother Mobile fields. If the number is not listed, you can select children manually.</p>'+
      '<div id="parentLoginLinkedChildren" class="panel muted">When you enter a mobile number, all children with that number saved in the Father or Mother mobile field will appear here.</div>'+
      '<label id="parentLoginStudentLabel" hidden>Children</label><select id="parentLoginStudents" multiple hidden></select>'+
      ''+
      '<button type="button" id="createParentLoginButton">Create Parents Login</button> <button type="button" id="createUpdateParentLoginButton" onclick="document.getElementById(&quot;createParentLoginButton&quot;).click()">Create &amp; Update Parents Login</button><p id="parentLoginStatus"></p><div id="parentLoginResult"></div></div>'+
      '<div class="panel"><h3>Reset Parent Password</h3><p>A new temporary password will be generated for the registered mobile number. The previous password cannot be retrieved.</p><label>Parent Mobile Number</label><input id="resetFamilyPhone" type="tel" placeholder="10-digit mobile number"><button id="resetFamilyButton">Generate New Password</button><p id="resetFamilyMessage"></p><div id="resetFamilyResult"></div></div>'+
      '<div class="panel"><h3>Registered Parent Mobile Logins</h3><div id="parentLoginDirectory">Loading...</div></div>';
    const studentSelect=document.getElementById("parentLoginStudents");
    const linkedChildrenBox=document.getElementById("parentLoginLinkedChildren");
    const studentLabel=document.getElementById("parentLoginStudentLabel");
    const studentResult=await sb.from("students").select("id,full_name,admission_number,father_name,father_phone,mother_name,mother_phone,classes(class_name,section)").order("full_name");
    if(studentResult.error)throw studentResult.error;
    const allParentLoginStudents=studentResult.data||[];
    const studentOption=s=>'<option value="'+safe(s.id)+'">'+safe(s.full_name)+' · '+safe(s.admission_number||"")+' · '+safe(s.classes?.class_name||"")+' '+safe(s.classes?.section||"")+'</option>';
    studentSelect.innerHTML='<option disabled>Enter mobile number first</option>';
    async function lookupParentLoginPhone(){
      const phone=document.getElementById("parentLoginPhone").value.trim();
      const normalized=normalizePhone(phone);
      studentSelect.innerHTML="";
      linkedChildrenBox.textContent="Searching the Father and Mother mobile number fields...";
      if(!normalized){
        linkedChildrenBox.textContent="Enter a valid mobile number to see all children linked through the Father or Mother number.";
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
          const namedMatch=phoneMatches.find(student=>normalizePhone(student.father_phone)?.slice(-10)===key && student.father_name) || phoneMatches.find(student=>normalizePhone(student.mother_phone)?.slice(-10)===key && student.mother_name) || phoneMatches.find(student=>student.father_name||student.mother_name);
          document.getElementById("parentLoginName").value=namedMatch ? (normalizePhone(namedMatch.father_phone)?.slice(-10)===key ? namedMatch.father_name : namedMatch.mother_name) : ("Parent " + phone.slice(-4));
        }
        const linked=(parent?.parent_students||[]).map(link=>link.students).filter(Boolean);
        const unique=new Map();
        [...linked,...phoneMatches].forEach(student=>unique.set(student.id,student));
        const children=[...unique.values()].sort((x,y)=>String(x.full_name||"").localeCompare(String(y.full_name||"")));
        if(children.length){
          const sourceText=phoneMatches.length
            ? "Matched through the Father or Mother mobile number: "+phoneMatches.length+" children found"
            : "Children already linked to this Parent Login";
          linkedChildrenBox.innerHTML='<b>'+sourceText+' (total '+children.length+'):</b><ul>'+
            children.map(student=>'<li>'+safe(student.full_name)+' · Admission: '+safe(student.admission_number||"")+' · '+safe(student.classes?.class_name||"")+' '+safe(student.classes?.section||"")+'</li>').join("")+
            '</ul><p class="muted">All matching children are selected below. You can change the selection if needed.</p>';
          studentLabel.textContent="Children found for this mobile number";
          studentSelect.innerHTML=children.map(studentOption).join("");
          Array.from(studentSelect.options).forEach(option=>option.selected=true);
        }else{
          linkedChildrenBox.textContent="This number was not found in any student Father or Mother mobile field. You can select children manually below.";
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
      if(!normalized){status.textContent="Enter a valid 10-digit mobile number.";return;}
      const key=normalized.slice(-10);
      button.disabled=true;status.textContent="Searching...";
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
          status.textContent="No children are linked to this number.";
          results.innerHTML='<p class="muted">The search checked both Parent login links and Father or Mother mobile fields.</p>';
          return;
        }
        status.textContent="Total children found: "+children.length+".";
        results.innerHTML=(parentNames.length?'<p><b>Parent account:</b> '+parentNames.join(", ")+'</p>':'')+
          '<div class="class-row"><b>Mobile: '+safe(phone)+'</b><ol>'+
          children.map(student=>'<li style="margin:8px 0"><button type="button" class="parent-search-student-link" data-student-id="'+safe(student.id)+'">'+safe(student.full_name)+'</button> · Admission: '+safe(student.admission_number||"")+' · '+safe(student.classes?.class_name||"")+' '+safe(student.classes?.section||"")+
          '<div id="parentSearchProfile-'+safe(student.id)+'" class="parent-search-student-profile"></div></li>').join("")+
          '</ol></div><p class="muted">Select any child name to open the full profile here. Other children profiles can remain open alongside it.</p>';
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
      if(!normalizePhone(phone)||!student_ids.length){status.textContent="Enter a valid 10-digit mobile number. Children are detected automatically from Father/Mother mobile fields.";return;}
      if(!confirm("Use this mobile number as the Parent Login ID and link the selected students? If the number is already registered, its existing password will remain unchanged."))return;
      button.disabled=true;status.textContent="Processing the parent login...";
      try{
        const {data,error}=await sb.functions.invoke("create-user-account",{body:{full_name,phone,student_ids,relation}});
        if(error)throw error;
        if(!data?.success)throw new Error(data?.error||"Could not create or update the parent login.");
        if(data.existing_account){
          result.innerHTML='<div class="panel"><h3 class="success">Existing Parent Login Updated</h3><p><b>Login ID:</b> '+safe(data.login_mobile)+'</p><p><b>Total children:</b> '+safe(data.student_count)+'</p><p><b>Newly linked:</b> '+safe(data.added_count)+'</p><p>Sign in using this mobile number and the existing password. No new password was created.</p></div>';
        }else{
          result.innerHTML='<div class="panel"><h3 class="success">Parent Login Created</h3><p><b>Login ID (Mobile):</b> '+safe(data.login_mobile)+'</p><p><b>Initial Password:</b></p><input id="newFamilyPassword" readonly value="'+safe(data.password)+'"><button type="button" onclick="copyFamilyPassword()">Copy Password</button><p class="muted">Share this password securely with the Parent now. It is not stored in plain text and cannot be retrieved later.</p></div>';
        }
        status.textContent="Done.";
        await loadParentLoginDirectory();
      }catch(e){status.textContent="Error: "+getErrorMessage(e);}
      finally{button.disabled=false;}
    });
    document.getElementById("resetFamilyButton").addEventListener("click",async()=>{
      const phone=document.getElementById("resetFamilyPhone").value.trim();
      const status=document.getElementById("resetFamilyMessage"),result=document.getElementById("resetFamilyResult"),button=document.getElementById("resetFamilyButton");
      if(!normalizePhone(phone)){status.textContent="Enter a valid 10-digit mobile number.";return;}
      if(!confirm("Reset the password for this mobile number? The new password will replace the existing password."))return;
      button.disabled=true;status.textContent="Performing a secure password reset...";result.innerHTML="";
      try{
        const {data,error}=await sb.functions.invoke("reset-family-password",{body:{phone}});
        if(error)throw error;
        if(!data?.success)throw new Error(data?.error||"Could not reset the password.");
        result.innerHTML='<div class="panel"><h3 class="success">Password Reset Successfully</h3><p><b>Login ID (Mobile):</b> '+safe(data.login_mobile)+'</p><label>New Temporary Password (shown once)</label><input id="resetFamilyNewPassword" readonly value="'+safe(data.password)+'"><button type="button" onclick="copyResetFamilyPassword()">Copy Password</button><p class="muted">Share the password securely with the Parent. It is not stored in plain text in the database.</p></div>';
        status.textContent="Reset complete.";
      }catch(e){status.textContent="Reset failed: "+getErrorMessage(e);}
      finally{button.disabled=false;}
    });
    return;
  }

  if(moduleName==="Student Promotion"){
    if(!hasRole("principal")){content.textContent="You do not have permission to perform this action.";return;}
    content.innerHTML='<h2>Student Promotion</h2><div class="panel"><p>Choose the previous session. Students are grouped by their previous class. For each student, click Continue or Not Continue once. Choose the destination class once for each previous-class group. Previous-session records remain preserved.</p><label>Previous Academic Session</label><select id="promotionSourceYear"><option value="">Select previous session</option></select><p id="promotionInfo" class="muted"></p><div id="promotionStudentList">Select a previous session to load its students.</div><button id="promoteSelectedStudents" disabled>Save Student Decisions</button><p id="promotionStatus" role="status"></p></div>';
    const pair=await Promise.all([
      sb.from("academic_years").select("id,name,is_active,start_date,end_date").order("start_date",{ascending:false}),
      getActiveAcademicYear()
    ]);
    if(pair[0].error)throw pair[0].error;
    if(!pair[1])throw new Error("Create and activate the new academic session first.");
    const allYears=pair[0].data||[];
    const activeYear=allYears.find(y=>y.id===pair[1].id)||pair[1];
    const source=document.getElementById("promotionSourceYear");
    const list=document.getElementById("promotionStudentList");
    const go=document.getElementById("promoteSelectedStudents");

    // Only show genuinely earlier sessions that actually contain active student enrolments.
    // This prevents a newly created empty future session from appearing as the previous session.
    const enrollmentCheck=await sb.from("student_enrollments")
      .select("academic_year_id,enrollment_status,students!inner(status)")
      .eq("enrollment_status","active");
    if(enrollmentCheck.error)throw enrollmentCheck.error;
    const activeStudentCounts=new Map();
    (enrollmentCheck.data||[]).forEach(row=>{
      if(String(row.students?.status||"").toLowerCase()!=="active")return;
      activeStudentCounts.set(row.academic_year_id,(activeStudentCounts.get(row.academic_year_id)||0)+1);
    });
    const previousYears=allYears.filter(y=>
      !y.is_active &&
      y.start_date &&
      activeYear.start_date &&
      y.start_date < activeYear.start_date &&
      (activeStudentCounts.get(y.id)||0)>0
    );
    source.innerHTML='<option value="">Select previous session</option>'+
      previousYears.map(y=>'<option value="'+safe(y.id)+'">'+safe(y.name)+' ('+activeStudentCounts.get(y.id)+' students)</option>').join("");

    const classes=await sb.from("classes").select("id,class_name,section")
      .eq("academic_year_id",pair[1].id).eq("is_active",true).order("class_name");
    if(classes.error)throw classes.error;
    const targetClasses=classes.data||[];

    if(!previousYears.length){
      // The active session is still the old year in this state; never allow its classes
      // to be selected as the target for promotion into a future session.
      const nextSession=allYears.filter(y=>!y.is_active&&y.start_date&&activeYear.start_date&&y.start_date>activeYear.start_date)
        .sort((a,b)=>String(a.start_date).localeCompare(String(b.start_date)))[0];
      const nextClasses=nextSession
        ? await sb.from("classes").select("id").eq("academic_year_id",nextSession.id)
        : {data:[]};
      if(nextClasses.error)throw nextClasses.error;
      const nextClassCount=(nextClasses.data||[]).length;
      source.disabled=true;
      go.disabled=true;
      const instructions=nextSession
        ? 'No eligible previous session was found. "'+safe(activeYear.name)+'" is currently active and contains the enrolled students. "'+
          safe(nextSession.name)+'" is inactive. Activate "'+safe(nextSession.name)+
          '" in Academic Years, then create its classes in Classes. Return here after that; the previous-session students will appear automatically.'
        : 'No active student enrolments were found in an earlier session. Set up the correct academic sessions and classes first.';
      document.getElementById("promotionInfo").textContent=instructions;
      list.textContent='Student Promotion is not available yet. All previous-session student records remain preserved.';
      if(nextSession&&nextClassCount===0){
        list.textContent+=' No classes have been created in the new session yet. Activate that session and create its classes in the Classes module.';
      }
    }else{
      source.disabled=false;
      document.getElementById("promotionInfo").textContent=
        'Target active session: '+activeYear.name+'. Previous-session list shows only earlier sessions that contain active enrolled students.';
      list.textContent="Select a previous session to load its students.";
    }
    if(!previousYears.length){
      go.disabled=true;
    }
    async function loadPromotionStudents(){
      go.disabled=true;
      if(!source.value){list.textContent="Select a previous session first.";return;}
      list.textContent="Loading students from the previous session...";
      const q=await sb.from("student_enrollments")
        .select("student_id,enrollment_status,students!inner(id,full_name,admission_number,status),classes!inner(class_name,section)")
        .eq("academic_year_id",source.value)
        .eq("enrollment_status","active")
        .order("created_at");
      if(q.error){list.textContent=getErrorMessage(q.error);return;}
      const rows=(q.data||[]).filter(x=>String(x.students?.status||"").toLowerCase()==="active")
        .map(x=>({...x.students,previousClass:(x.classes?.class_name||"Class")+" "+(x.classes?.section||"")}));
      if(!rows.length){list.innerHTML="<p>No eligible students remain in this previous session.</p>";return;}
      const groups=new Map();
      rows.forEach(st=>{if(!groups.has(st.previousClass))groups.set(st.previousClass,[]);groups.get(st.previousClass).push(st);});
      let html='<div class="class-row" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><b>'+rows.length+' students found</b><span id="promotionSelectionSummary" class="muted">Selected: 0</span></div>';
      if(!targetClasses.length){
        html+='<div class="panel" style="border:1px solid #d97706;background:#fffbeb;margin:12px 0">';
        html+='<b>No destination classes have been created for '+safe(pair[1].name)+' yet.</b>';
        html+='<p>Create the new-session classes first. The Continue / Not Continue choices below can still be marked now; Continue decisions can be saved after destination classes are created.</p>';
        html+='<button type="button" class="secondary" data-open-promotion-classes>Open Classes Management</button>';
        html+='</div>';
      }
      for(const [className,students] of groups.entries()){
        html+='<section class="promotion-class-group" data-promotion-class-group data-previous-class="'+safe(className)+'">';
        html+='<div class="class-row" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">';
        html+='<h3 style="margin:0">Previous Class: '+safe(className)+'</h3>';
        if(targetClasses.length){
          html+='<label style="min-width:260px">New Session Class <select class="promotion-target-class"><option value="">Select destination class</option>'+
            targetClasses.map(c=>'<option value="'+safe(c.id)+'">'+safe(c.class_name)+' '+safe(c.section||"")+'</option>').join("")+
            '</select></label>';
        }else{
          html+='<span class="muted">Destination class: Not created yet</span>';
        }
        html+='</div>';
        html+=students.map(st=>
          '<div class="class-row promotion-student-row" data-promotion-row data-student-id="'+safe(st.id)+'" data-decision="" style="display:flex;justify-content:space-between;gap:14px;align-items:center;flex-wrap:wrap">'+
            '<div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><b>'+safe(st.full_name)+'</b><span class="muted">Admission No. '+safe(st.admission_number||"")+'</span></div>'+
            '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">'+
              '<button type="button" class="secondary" data-promotion-choice="continue" aria-pressed="false">Continue</button>'+
              '<button type="button" class="secondary" data-promotion-choice="not_continue" aria-pressed="false">Not Continue</button>'+
            '</div>'+
          '</div>'
        ).join("");
        html+='</section>';
      }
      list.innerHTML=html;
      const refreshPromotionChoices=()=>{
        const selectedRows=[...list.querySelectorAll("[data-promotion-row]")].filter(row=>
          row.dataset.decision==="continue" || row.dataset.decision==="not_continue"
        );
        const continueCount=selectedRows.filter(row=>row.dataset.decision==="continue").length;
        const leftCount=selectedRows.filter(row=>row.dataset.decision==="not_continue").length;
        const summary=list.querySelector("#promotionSelectionSummary");
        if(summary)summary.textContent="Selected: "+selectedRows.length+" · Continue: "+continueCount+" · Not Continue: "+leftCount;
        go.disabled=selectedRows.length===0;
      };
      list.onclick=event=>{
        const openClassesButton=event.target.closest("button[data-open-promotion-classes]");
        if(openClassesButton && list.contains(openClassesButton)){
          openModule("Classes");
          return;
        }
        const choice=event.target.closest("button[data-promotion-choice]");
        if(!choice || !list.contains(choice))return;
        const row=choice.closest("[data-promotion-row]");
        if(!row)return;
        row.dataset.decision=choice.dataset.promotionChoice;
        row.querySelectorAll("[data-promotion-choice]").forEach(button=>{
          const selected=button.dataset.promotionChoice===row.dataset.decision;
          button.setAttribute("aria-pressed",selected?"true":"false");
          button.style.background=selected
            ? (button.dataset.promotionChoice==="continue"?"#e8f5e9":"#fff1f2")
            : "#ffffff";
          button.style.borderColor=selected
            ? (button.dataset.promotionChoice==="continue"?"#16a34a":"#e11d48")
            : "#cbd5e1";
          button.style.color=selected
            ? (button.dataset.promotionChoice==="continue"?"#166534":"#9f1239")
            : "#243b53";
          button.style.fontWeight=selected?"700":"500";
        });
        refreshPromotionChoices();
      };
      list.querySelectorAll("[data-promotion-row]").forEach(row=>{
        row.querySelectorAll("[data-promotion-choice]").forEach(button=>{
          button.style.minWidth="124px";
          button.style.padding="9px 14px";
        });
      });
      refreshPromotionChoices();
      const promotionInfo=document.getElementById("promotionInfo");
      promotionInfo.textContent="Previous session: "+previousYears.find(y=>y.id===source.value)?.name+" · New session: "+pair[1].name;
      if(!targetClasses.length){
        promotionInfo.textContent+=" The active new session has no classes yet. Use Open Classes Management above to create them. Continue decisions need a destination class for each previous-class group.";
      }
    }
    source.addEventListener("change",loadPromotionStudents);
    go.addEventListener("click",async()=>{
      const decisions=[...list.querySelectorAll("[data-promotion-row]")].filter(row=>
        row.dataset.decision==="continue" || row.dataset.decision==="not_continue"
      );
      const continueRows=decisions.filter(row=>row.dataset.decision==="continue");
      const leftIds=decisions.filter(row=>row.dataset.decision==="not_continue").map(row=>row.dataset.studentId);
      if(!continueRows.length&&!leftIds.length)return;

      const continueAssignments=[];
      const classGroups=[...list.querySelectorAll("[data-promotion-class-group]")];
      for(const group of classGroups){
        const groupContinueRows=[...group.querySelectorAll("[data-promotion-row]")].filter(row=>row.dataset.decision==="continue");
        if(!groupContinueRows.length)continue;
        const destination=group.querySelector(".promotion-target-class")?.value;
        if(!destination){
          const status=document.getElementById("promotionStatus");
          status.textContent="Select a New Session Class for Previous Class: "+group.dataset.previousClass+". Each previous class needs its own destination before Continue decisions can be saved.";
          group.querySelector(".promotion-target-class")?.focus();
          return;
        }
        groupContinueRows.forEach(row=>continueAssignments.push({
          student_id:row.dataset.studentId,
          target_class_id:destination
        }));
      }

      if(!confirm("Save these decisions? Continue: "+continueAssignments.length+". Not Continue: "+leftIds.length+". Each previous class will be promoted to its selected destination. Previous-session records and parent links will be preserved."))return;
      go.disabled=true;
      const status=document.getElementById("promotionStatus");
      status.textContent="Saving decisions securely...";
      try{
        const {data,error}=await sb.rpc("principal_save_student_promotion_by_class",{
          p_source_year_id:source.value,
          p_continue_assignments:continueAssignments,
          p_not_continue_student_ids:leftIds
        });
        if(error)throw error;
        const promoted=Number(data?.promoted||0);
        const markedLeft=Number(data?.marked_not_continuing||0);
        status.textContent="Saved successfully. Continued: "+promoted+". Not continuing: "+markedLeft+". Previous-session records have been preserved.";
        await loadPromotionStudents();
        await loadStudents();
      }catch(error){
        status.textContent="Could not save decisions: "+getErrorMessage(error);
        go.disabled=false;
      }
    });
    return;
  }

  if(moduleName==="Academic Years"){
    if(!hasRole("principal")){content.textContent="You do not have permission to perform this action.";return;}
    content.innerHTML='<h2>Academic Session Management</h2><div class="panel"><h3>Create Session</h3><label>Session Name</label><input id="yearName" placeholder="2027-2028"><label>Start Date</label><input id="yearStart" type="date"><label>End Date</label><input id="yearEnd" type="date"><button type="button" onclick="exportSchoolBackup()">Download Full Excel Backup</button><p class="muted">The Excel workbook contains four sheets only: Student Master, Fee Pending, Academic Sessions, and Staff Profiles. Student and fee values are read from the live database at download time.</p><p id="backupExportStatus" role="status"></p><div id="backupConfirmArea"></div><button id="createYear">Create Session</button><p id="yearMessage"></p></div><div class="panel"><h3>Available Sessions</h3><div id="yearList">Loading...</div></div>';
    document.getElementById("createYear").addEventListener("click",async()=>{const name=document.getElementById("yearName").value.trim(),start_date=document.getElementById("yearStart").value,end_date=document.getElementById("yearEnd").value;if(!name||!start_date||!end_date||end_date<=start_date){msg("yearMessage","Enter a valid session name and date range.",true);return;}try{const {error}=await sb.from("academic_years").insert({name,start_date,end_date,is_active:false});if(error)throw error;msg("yearMessage","Session created. Select it from the list to activate it.");await loadYears();await initializePortalAcademicYearSwitcher();}catch(e){msg("yearMessage",getErrorMessage(e),true);}});
    async function loadYears(){const r=await sb.from("academic_years").select("id,name,start_date,end_date,is_active").order("start_date",{ascending:false});if(r.error)throw r.error;await initializePortalAcademicYearSwitcher();document.getElementById("yearList").innerHTML=(r.data||[]).map(y=>'<div class="class-row"><b>'+safe(y.name)+'</b><p>'+safe(formatDate(y.start_date))+' – '+safe(formatDate(y.end_date))+'</p><strong>'+(y.is_active?"ACTIVE SESSION":"Inactive")+'</strong>'+(y.is_active?"":' <button onclick="activateAcademicYear(\''+safe(y.id)+'\')">Set Active</button>')+'</div>').join("")||"<p>No sessions.</p>";}
    await loadYears();renderPendingSchoolBackupConfirmation();return;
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
  if (!hasRole("principal") || !confirm("Remove only the student link from this Parent login? The student record and mobile login will not be deleted.")) return;
  const { error } = await sb.from("parent_students").delete().eq("id", linkId);
  if (error) { alert("Unlink failed: " + getErrorMessage(error)); return; }
  await openModule("Parent Mobile Logins");
}

async function editTeacherAccount(userId, currentName, currentPhone) {
  if (!hasRole("principal")) return;
  const full_name = prompt("Teacher naya naam:", currentName || "");
  if (full_name === null) return;
  const phone = prompt("Teacher naya mobile / Login ID:", currentPhone || "");
  if (phone === null) return;
  if (!full_name.trim() || !normalizePhone(phone)) {
    alert("Enter the teacher's name and a valid 10-digit Indian mobile number.");
    return;
  }
  if (!confirm("Update the teacher name and login mobile number? The teacher will need to sign in using the new mobile number.")) return;
  try {
    const { data, error } = await sb.functions.invoke("update-teacher-account", {
      body: { user_id: userId, full_name: full_name.trim(), phone: phone.trim() }
    });
    if (error) throw error;
    if (!data?.success) throw new Error(data?.error || "Could not update the teacher details.");
    alert("Teacher details and login mobile number updated successfully.");
    await openModule("Teachers");
  } catch (error) {
    alert("Teacher update failed: " + getErrorMessage(error));
  }
}

async function setTeacherNoticePermission(userId, enabled) {
  if (!hasRole("principal")) return;
  const status = document.getElementById("teacherPermissionStatus");
  if (status) status.textContent = "Updating permissions...";
  try {
    const { data, error } = await sb.functions.invoke("set-teacher-notice-permission", {
      body: { teacher_user_id: userId, can_publish: !!enabled }
    });
    if (error) throw error;
    if (!data?.success) throw new Error(data?.error || "Could not update the permission.");
    const checkbox = document.querySelector('[data-teacher-permission="' + userId + '"]');
    const stateLabel = checkbox?.closest("label")?.querySelector("small");
    if (stateLabel) stateLabel.textContent = enabled ? "Allowed" : "Not allowed";
    if (status) {
      status.textContent = enabled
        ? "The teacher has been granted permission to publish notices."
        : "The teacher notice publishing permission has been revoked.";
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
  if(!hasRole("principal")||!confirm("Remove this teacher assignment?"))return;
  const {error}=await sb.from("teacher_assignments").delete().eq("id",id);
  if(error){alert(getErrorMessage(error));return;}await openModule("Teachers");
}

async function activateAcademicYear(id) {
  if(!hasRole("principal"))return;
  if(isHistoricalAcademicYearView()){
    alert("Switch to the Active Session view before changing which academic year is active.");
    return;
  }
  if(!confirm("Activate this session? The currently active session will be deactivated."))return;
  const {error}=await sb.rpc("set_active_academic_year",{p_year_id:id});
  if(error){alert(getErrorMessage(error));return;}
  selectedPortalAcademicYear=null;
  await getActiveAcademicYear();
  await initializePortalAcademicYearSwitcher();
  await openModule("Academic Years");
}


function renderPendingSchoolBackupConfirmation() {
  const pending=window.__jlpsPendingSchoolBackup;
  const status=document.getElementById("backupExportStatus");
  const area=document.getElementById("backupConfirmArea");
  if(!status||!area)return;
  if(!pending){area.innerHTML="";return;}
  status.textContent="Download started for "+pending.fileName+". Check the file in your Downloads folder. Only after confirming that the file is present should you press the confirmation button below.";
  area.innerHTML='<button type="button" id="confirmSchoolBackupButton">I have verified the downloaded Excel file</button>';
  document.getElementById("confirmSchoolBackupButton").addEventListener("click",confirmSchoolBackupDownload);
}

async function confirmSchoolBackupDownload() {
  if(!hasRole("principal")){alert("Only the Principal can confirm a school backup.");return;}
  const pending=window.__jlpsPendingSchoolBackup;
  if(!pending){alert("There is no pending Excel backup to confirm.");return;}
  const button=document.getElementById("confirmSchoolBackupButton");
  const status=document.getElementById("backupExportStatus");
  if(button)button.disabled=true;
  if(status)status.textContent="Recording the verified backup for each academic session...";
  try{
    for(const year of pending.backupYears){
      const existing=await sb.from("school_backup_logs").select("id")
        .eq("academic_year_id",year.id).eq("created_by",currentProfile.user_id)
        .eq("file_name",pending.fileName).limit(1);
      if(existing.error)throw existing.error;
      if((existing.data||[]).length)continue;
      const {error}=await sb.rpc("log_school_backup",{
        p_academic_year_id:year.id,
        p_file_name:pending.fileName,
        p_record_counts:pending.recordCounts
      });
      if(error)throw new Error("Backup log for "+year.name+" could not be saved: "+error.message);
    }
    window.__jlpsPendingSchoolBackup=null;
    if(status)status.textContent="Backup verified and logged for all academic sessions. Keep the Excel file in a secure location.";
    const area=document.getElementById("backupConfirmArea");if(area)area.innerHTML="";
    alert("The verified Excel backup has been recorded. Session cleanup can now be previewed for inactive sessions.");
  }catch(e){
    if(status)status.textContent="The file was downloaded, but its backup log could not be completed. Session cleanup remains blocked. "+getErrorMessage(e);
  }finally{
    if(button)button.disabled=false;
  }
}

async function exportSchoolBackup() {
  if (!hasRole("principal")) { alert("Only Principal can export school data."); return; }
  if (!window.XLSX) { alert("The Excel export library could not be loaded. Refresh the page and try again."); return; }
  if (window.__jlpsPendingSchoolBackup) {
    alert("Please verify the previously downloaded backup before starting another export.");
    renderPendingSchoolBackupConfirmation();
    return;
  }
  if (!confirm("Download the school Excel workbook with only four sheets: Student Master, Fee Pending, Academic Sessions and Staff Profiles?")) return;

  const button = [...document.querySelectorAll("button")].find(b => b.getAttribute("onclick") === "exportSchoolBackup()");
  if (button) { button.disabled = true; button.textContent = "Preparing Excel Backup..."; }

  const requiredTables = [
    "academic_years", "students", "classes", "student_enrollments",
    "parents", "parent_students", "fee_records", "fee_payments", "profiles"
  ];
  const humanLabels = {
    admission_number:"Admission Number", full_name:"Student Name", class_name:"Class",
    section:"Section", roll_number:"Roll Number", gender:"Gender",
    date_of_birth:"Date of Birth", admission_date:"Admission Date", status:"Status",
    father_name:"Father Name", father_phone:"Father Mobile", mother_name:"Mother Name",
    mother_phone:"Mother Mobile", guardian_name:"Guardian Name",
    guardian_relation:"Guardian Relation", guardian_phone:"Guardian Mobile",
    address:"Home Address", emergency_contact_name:"Emergency Contact Name",
    emergency_contact_phone:"Emergency Contact Mobile", created_at:"Created On",
    updated_at:"Last Updated", name:"Session Name", start_date:"Start Date",
    end_date:"End Date", is_active:"Active", role:"Role", phone:"Mobile Number",
    can_publish_notices:"Can Publish Notices"
  };
  const labelFor = key => humanLabels[key] || key.split("_").map(word =>
    word ? word[0].toUpperCase() + word.slice(1) : ""
  ).join(" ");
  const isTechnicalColumn = key => {
    const normalized = String(key || "").toLowerCase().replace(/[^a-z0-9]+/g, "");
    return normalized === "id" ||
      normalized === "userid" ||
      normalized === "loginid" ||
      normalized === "loginaccountid" ||
      normalized === "studentrecordid" ||
      normalized === "studentid" ||
      normalized === "classid" ||
      normalized === "sessionid" ||
      normalized === "academicyearid" ||
      /(?:^|_)(?:id|user_id|login_id|login_account_id|student_record_id|student_id|class_id|session_id|academic_year_id)$/.test(String(key || "").toLowerCase());
  };

  try {
    // Ask the database for the live list of public tables and current column names.
    // This keeps the export aligned with future schema changes, rather than a fixed table list.
    const { data: tableCatalog, error: catalogError } = await sb.rpc("school_backup_catalog");
    if (catalogError) throw new Error("Could not read the live backup catalog: " + catalogError.message);
    if (!Array.isArray(tableCatalog) || !tableCatalog.length) {
      throw new Error("The database backup catalog returned no tables. No Excel file was created.");
    }
    const catalogByName = new Map(tableCatalog.map(item => [item.table_name, item]));
    for (const table of requiredTables) {
      if (!catalogByName.has(table)) throw new Error("Required table " + table + " is missing from the live database catalog.");
    }

    const exportTables = tableCatalog.map(item => item.table_name).filter(Boolean).sort();
    if (!requiredTables.every(table => exportTables.includes(table))) {
      throw new Error("The live catalog is missing one or more required school tables.");
    }
    const dataByTable = {};
    const recordCounts = {};
    for (const table of exportTables) {
      const meta = catalogByName.get(table);
      const expectedRows = Number(meta.row_count);
      if (!Number.isSafeInteger(expectedRows) || expectedRows < 0) {
        throw new Error("The database returned an invalid record count for " + table + ".");
      }
      let all = [], offset = 0, pageSize = 1000, exactVisibleCount = null;
      while (true) {
        const options = offset === 0 ? { count: "exact" } : undefined;
        const { data, error, count } = await sb.from(table).select("*", options)
          .range(offset, offset + pageSize - 1);
        if (error) throw new Error(table + ": " + error.message);
        if (offset === 0) exactVisibleCount = count;
        const rows = data || [];
        all.push(...rows);
        if (rows.length < pageSize) break;
        offset += pageSize;
      }
      if (exactVisibleCount === null || Number(exactVisibleCount) !== expectedRows || all.length !== expectedRows) {
        throw new Error("BACKUP STOPPED — " + table + " contains " + all.length +
          " readable records, while the live database catalog reports " + expectedRows +
          ". The workbook was not downloaded, so no records are silently missing. Check Principal access and retry.");
      }
      dataByTable[table] = all;
      recordCounts[table] = expectedRows;
    }

    const students = dataByTable.students || [];
    const classes = dataByTable.classes || [];
    const sessions = dataByTable.academic_years || [];
    const profiles = dataByTable.profiles || [];
    const yearById = new Map(sessions.map(item => [item.id, item]));
    const classById = new Map(classes.map(item => [item.id, item]));
    const enrolmentsByStudent = new Map();
    for (const enrolment of (dataByTable.student_enrollments || [])) {
      if (!enrolmentsByStudent.has(enrolment.student_id)) enrolmentsByStudent.set(enrolment.student_id, []);
      enrolmentsByStudent.get(enrolment.student_id).push(enrolment);
    }
    const resolveStudentClass = student => {
      const enrolments = (enrolmentsByStudent.get(student.id) || []).slice().sort((a,b) => {
        const ay = yearById.get(a.academic_year_id);
        const by = yearById.get(b.academic_year_id);
        if (!!ay?.is_active !== !!by?.is_active) return ay?.is_active ? -1 : 1;
        return String(by?.start_date || b.created_at || "").localeCompare(String(ay?.start_date || a.created_at || ""));
      });
      const chosen = enrolments.find(item => item.enrollment_status === "active") || enrolments[0] || null;
      const classId = student.class_id || chosen?.class_id || null;
      const classRow = classId ? classById.get(classId) || null : null;
      const sessionId = classRow?.academic_year_id || chosen?.academic_year_id || null;
      const sessionRow = sessionId ? yearById.get(sessionId) || null : null;
      return { classRow, sessionRow, enrolment:chosen };
    };

    // Collect linked parent contact names only for the human-readable student summary.
    const parentById = new Map((dataByTable.parents || []).map(item => [item.id, item]));
    const parentsByStudent = new Map();
    for (const link of (dataByTable.parent_students || [])) {
      const parent = parentById.get(link.parent_id);
      if (!parent) continue;
      if (!parentsByStudent.has(link.student_id)) parentsByStudent.set(link.student_id, []);
      parentsByStudent.get(link.student_id).push({
        name:parent.full_name || "",
        phone:parent.phone || "",
        relation:link.relation || ""
      });
    }

    const workbook = XLSX.utils.book_new();

    // SHEET 1 — Student Master. Exactly the Principal-requested fields, class-wise.
    // Fee totals are calculated only for the student's resolved academic session.
    const paidByFeeForMaster = new Map();
    for (const payment of (dataByTable.fee_payments || [])) {
      paidByFeeForMaster.set(payment.fee_record_id,
        (paidByFeeForMaster.get(payment.fee_record_id) || 0) +
        Math.round(Number(payment.amount_paid || 0) * 100));
    }
    const feeTotalsByStudentSession = new Map();
    for (const fee of (dataByTable.fee_records || [])) {
      const key = String(fee.student_id || "") + "|" + String(fee.academic_year_id || "");
      const totalPaise = Math.round(Number(
        fee.amount ?? (Number(fee.gross_amount || 0) - Number(fee.discount_amount || 0))
      ) * 100);
      const paidPaise = paidByFeeForMaster.get(fee.id) || 0;
      const current = feeTotalsByStudentSession.get(key) || { total:0, paid:0 };
      current.total += totalPaise;
      current.paid += paidPaise;
      feeTotalsByStudentSession.set(key, current);
    }

    const studentHeaders = [
      "Admission Number",
      "Class",
      "Student Name",
      "Roll Number",
      "Gender",
      "Date of Birth",
      "Admission Date",
      "Student Status",
      "Academic Session",
      "Father Name",
      "Mother Name",
      "Parent Mobile Number",
      "Home Address",
      "Total Session Fee (INR)",
      "Fee Paid (INR)",
      "Pending Fee (INR)"
    ];
    const studentRows = students.map(student => {
      const resolved = resolveStudentClass(student);
      const classLabel = resolved.classRow
        ? [resolved.classRow.class_name, resolved.classRow.section].filter(Boolean).join(" - ")
        : "Not Assigned";
      const sessionKey = String(student.id) + "|" + String(resolved.sessionRow?.id || "");
      const feeTotals = feeTotalsByStudentSession.get(sessionKey) || { total:0, paid:0 };
      const totalSessionFee = feeTotals.total / 100;
      const feePaid = feeTotals.paid / 100;
      const pendingFee = Math.max(0, feeTotals.total - feeTotals.paid) / 100;
      return {
        "Admission Number":student.admission_number ?? "",
        "Class":classLabel,
        "Student Name":student.full_name ?? "",
        "Roll Number":student.roll_number ?? "",
        "Gender":student.gender ?? "",
        "Date of Birth":student.date_of_birth ?? "",
        "Admission Date":student.admission_date ?? "",
        "Student Status":student.status ?? resolved.enrolment?.enrollment_status ?? "",
        "Academic Session":resolved.sessionRow?.name ?? "",
        "Father Name":student.father_name ?? "",
        "Mother Name":student.mother_name ?? "",
        "Parent Mobile Number":student.father_phone || student.mother_phone || "",
        "Home Address":student.address ?? "",
        "Total Session Fee (INR)":totalSessionFee,
        "Fee Paid (INR)":feePaid,
        "Pending Fee (INR)":pendingFee
      };
    }).sort((a,b) =>
      String(a.Class).localeCompare(String(b.Class),"en",{numeric:true,sensitivity:"base"}) ||
      String(a["Roll Number"]).localeCompare(String(b["Roll Number"]),"en",{numeric:true,sensitivity:"base"}) ||
      String(a["Student Name"]).localeCompare(String(b["Student Name"]),"en",{numeric:true,sensitivity:"base"})
    );

    const studentSheet = XLSX.utils.json_to_sheet(
      studentRows.length ? studentRows : [Object.fromEntries(studentHeaders.map(h=>[h,""]))],
      { header:studentHeaders }
    );
    studentSheet["!cols"] = studentHeaders.map(header => ({
      wch:Math.min(30,Math.max(14,header.length+3))
    }));
    if (studentRows.length) studentSheet["!autofilter"] = { ref:XLSX.utils.encode_range({
      s:{r:0,c:0}, e:{r:studentRows.length,c:studentHeaders.length-1}
    })};
    for (let row = 2; row <= studentRows.length + 1; row++) {
      for (const col of ["N","O","P"]) {
        const cell = studentSheet[col + row];
        if (cell) cell.z = '"₹"#,##0.00';
      }
    }
    XLSX.utils.book_append_sheet(workbook, studentSheet, "Student Master");

    // SHEET 2 — Fee Pending. Balance formula matches the live Principal fee ledger:
    // each fee record less linked payments, floored at zero, then totalled per student.
    const paidByFee = new Map();
    for (const payment of (dataByTable.fee_payments || [])) {
      paidByFee.set(payment.fee_record_id,
        (paidByFee.get(payment.fee_record_id) || 0) + Math.round(Number(payment.amount_paid || 0) * 100));
    }
    const pendingByStudent = new Map();
    for (const fee of (dataByTable.fee_records || [])) {
      const feePaise = Math.round(Number(fee.amount || 0) * 100);
      const remainingPaise = Math.max(0, feePaise - (paidByFee.get(fee.id) || 0));
      pendingByStudent.set(fee.student_id,
        (pendingByStudent.get(fee.student_id) || 0) + remainingPaise);
    }
    const feeRows = students.map(student => {
      const resolved = resolveStudentClass(student);
      return {
        "Student Name":student.full_name ?? "",
        "Class":resolved.classRow
          ? [resolved.classRow.class_name, resolved.classRow.section].filter(Boolean).join(" - ")
          : "Not Assigned",
        "Roll Number":student.roll_number ?? "",
        "Admission Number":student.admission_number ?? "",
        "Pending Fee (INR)":(pendingByStudent.get(student.id) || 0) / 100
      };
    }).sort((a,b) =>
      String(a.Class).localeCompare(String(b.Class),"en",{numeric:true}) ||
      String(a["Roll Number"]).localeCompare(String(b["Roll Number"]),"en",{numeric:true}) ||
      String(a["Student Name"]).localeCompare(String(b["Student Name"]),"en")
    );
    const feeSheet = XLSX.utils.json_to_sheet(feeRows.length ? feeRows : [{
      "Student Name":"","Class":"","Roll Number":"","Admission Number":"","Pending Fee (INR)":0
    }]);
    feeSheet["!cols"] = [{wch:30},{wch:22},{wch:16},{wch:22},{wch:22}];
    if (feeRows.length) feeSheet["!autofilter"] = { ref:XLSX.utils.encode_range({
      s:{r:0,c:0}, e:{r:feeRows.length,c:4}
    })};
    for (let row = 2; row <= feeRows.length + 1; row++) {
      const cell = feeSheet["E" + row];
      if (cell) cell.z = '"₹"#,##0.00';
    }
    XLSX.utils.book_append_sheet(workbook, feeSheet, "Fee Pending");

    // SHEET 3 — Academic Sessions, without database IDs.
    const sessionColumns = (catalogByName.get("academic_years").columns || [])
      .filter(key => !isTechnicalColumn(key));
    const sessionHeaders = sessionColumns.map(key => labelFor(key));
    const sessionRows = sessions.map(item => Object.fromEntries(sessionColumns.map(key => [
      labelFor(key), Array.isArray(item[key]) || (item[key] && typeof item[key] === "object")
        ? JSON.stringify(item[key]) : (item[key] ?? "")
    ])));
    const sessionSheet = XLSX.utils.json_to_sheet(sessionRows.length ? sessionRows : [Object.fromEntries(sessionHeaders.map(h=>[h,""]))], {header:sessionHeaders});
    sessionSheet["!cols"] = sessionHeaders.map(header => ({wch:Math.min(32,Math.max(16,header.length+3))}));
    XLSX.utils.book_append_sheet(workbook, sessionSheet, "Academic Sessions");

    // SHEET 4 — Staff Profiles only. Parent/student portal profiles are not staff.
    const staffColumns = (catalogByName.get("profiles").columns || [])
      .filter(key => !isTechnicalColumn(key));
    const staffHeaders = staffColumns.map(key => labelFor(key));
    const staffRows = profiles.filter(profile => ["principal","teacher"].includes(String(profile.role || "").toLowerCase()))
      .map(profile => Object.fromEntries(staffColumns.map(key => [
        labelFor(key), Array.isArray(profile[key]) || (profile[key] && typeof profile[key] === "object")
          ? JSON.stringify(profile[key]) : (profile[key] ?? "")
      ])));
    const staffSheet = XLSX.utils.json_to_sheet(staffRows.length ? staffRows : [Object.fromEntries(staffHeaders.map(h=>[h,""]))], {header:staffHeaders});
    staffSheet["!cols"] = staffHeaders.map(header => ({wch:Math.min(32,Math.max(16,header.length+3))}));
    XLSX.utils.book_append_sheet(workbook, staffSheet, "Staff Profiles");

    // FULL RESTORE DATA — one additional raw worksheet for every public table.
    // Unlike the four human-readable summaries above, these sheets retain every
    // database column (including IDs and foreign keys) so relationships can be reconstructed.
    const usedSheetNames = new Set(workbook.SheetNames.map(name => name.toLowerCase()));
    for (const table of exportTables) {
      const rows = dataByTable[table] || [];
      let baseName = ("RAW " + table).slice(0, 31);
      let sheetName = baseName;
      let suffix = 2;
      while (usedSheetNames.has(sheetName.toLowerCase())) {
        const tail = "_" + suffix++;
        sheetName = baseName.slice(0, 31 - tail.length) + tail;
      }
      usedSheetNames.add(sheetName.toLowerCase());
      const rawRows = rows.map(record => Object.fromEntries(
        Object.entries(record).map(([key,value]) => [
          key,
          value === null || value === undefined ? "" :
            (typeof value === "object" ? JSON.stringify(value) : value)
        ])
      ));
      const rawSheet = XLSX.utils.json_to_sheet(rawRows.length ? rawRows : [{}]);
      rawSheet["!cols"] = (rows[0] ? Object.keys(rows[0]) : []).map(key => ({
        wch:Math.min(36, Math.max(14, String(key).length + 3))
      }));
      XLSX.utils.book_append_sheet(workbook, rawSheet, sheetName);
    }

    // Keep the four human-readable summaries first, followed by every full raw table.
    // Do not truncate SheetNames: that would silently discard the complete backup.
    const fileName = "JL_Public_School_COMPLETE_DATABASE_BACKUP_" +
      new Date().toISOString().replace(/[-:]/g,"").replace(/\.\d+Z$/,"Z") + ".xlsx";
    XLSX.writeFile(workbook, fileName);

    window.__jlpsPendingSchoolBackup = {
      fileName,
      backupYears:sessions.map(item=>({id:item.id,name:item.name})),
      recordCounts:{
        academic_years:sessions.length,
        students:students.length,
        classes:classes.length,
        student_enrollments:(dataByTable.student_enrollments || []).length,
        parents:(dataByTable.parents || []).length,
        parent_students:(dataByTable.parent_students || []).length,
        fee_records:(dataByTable.fee_records || []).length,
        fee_payments:(dataByTable.fee_payments || []).length,
        profiles:profiles.filter(profile=>["principal","teacher"].includes(String(profile.role || "").toLowerCase())).length,
        fee_pending_students:feeRows.length
      }
    };
    renderPendingSchoolBackupConfirmation();
    const status=document.getElementById("backupExportStatus");
    if (status) status.textContent = "Complete workbook created: " + workbook.SheetNames.length + " worksheets (4 readable summaries + " + exportTables.length + " full raw table exports). Every table was checked against the live database row count.";
  } catch (e) {
    const status=document.getElementById("backupExportStatus");
    if (status) status.textContent = "Excel backup failed: " + getErrorMessage(e);
    else alert("Excel backup failed: " + getErrorMessage(e));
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
window.confirmSchoolBackupDownload = confirmSchoolBackupDownload;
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
