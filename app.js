
// J L PUBLIC SCHOOL - Supabase Login

const sb = window.supabase.createClient(
  window.SUPABASE_URL,
  window.SUPABASE_PUBLISHABLE_KEY,
  {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true
    }
  }
);

function showMessage(message) {
  document.getElementById("message").textContent = message;
}

// Login function
window.login = async function () {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const selectedRole = document.getElementById("role").value;

  if (!email || !password) {
    showMessage("Email aur password bharein.");
    return;
  }

  showMessage("Login ho raha hai...");

  const { data, error } = await sb.auth.signInWithPassword({
    email: email,
    password: password
  });

  if (error) {
    showMessage("Login failed: " + error.message);
    return;
  }

  // Database se asli role check hoga
  const { data: profile, error: profileError } = await sb
    .from("profiles")
    .select("full_name, role")
    .eq("user_id", data.user.id)
    .maybeSingle();

  if (profileError || !profile) {
    await sb.auth.signOut();
    showMessage("School profile nahi mila. Administrator se sampark karein.");
    return;
  }

  if (profile.role !== selectedRole) {
    await sb.auth.signOut();
    showMessage("Aapne galat login type select kiya hai.");
    return;
  }

  showMessage(
    "Namaste " + profile.full_name +
    "! Login successful. Role: " + profile.role
  );
};

// Pehle se login hai ya nahi, check karein
sb.auth.getSession().then(({ data }) => {
  if (data.session) {
    showMessage("Aap pehle se login hain.");
  }
});

// Session refresh aur logout state
sb.auth.onAuthStateChange((event, session) => {
  if (event === "SIGNED_OUT") {
    showMessage("Aap logout ho gaye hain.");
  }
});
