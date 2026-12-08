const translations = {
  en: {
    brand: "Qarib",
    eyebrow: "GOOD WITHIN REACH",
    introTitle: "Your next act of kindness starts here.",
    introText: "Join as an individual, charity or restaurant. Offer help, find support and connect with your community.",
    introNote: "In Ramadan and throughout the year.",
    backHome: "Back to home",
    registerTab: "Create account",
    loginTab: "Sign in",
    registerTitle: "Welcome to Qarib",
    registerSubtitle: "Create your account to get started.",
    loginTitle: "Welcome back",
    loginSubtitle: "Sign in to your Qarib account.",
    accountType: "Account type",
    individual: "Individual",
    charity: "Charity",
    restaurant: "Restaurant",
    nameLabel: "Your name or organization name",
    emailLabel: "Email",
    passwordLabel: "Password",
    passwordHelp: "Use between 12 and 128 characters.",
    countryLabel: "Country",
    cityLabel: "City",
    volunteerLegend: "How would you like to help? Optional",
    volunteerOption: "I would like to volunteer my time",
    courierOption: "I can volunteer with deliveries",
    verificationNote: "Creating an organization account does not give it verified status.",
    createAccount: "Create account",
    signIn: "Sign in",
    signOut: "Sign out",
    accountEyebrow: "YOUR ACCOUNT",
    accountTitle: "You are signed in",
    profileName: "Name",
    locationLabel: "Location",
    accountNext: "Your account is ready. Help requests, offers and meal reservations are the next features being developed.",
    working: "Please wait…",
    checking: "Checking your session…",
    created: "Your account has been created.",
    signedIn: "You have signed in successfully.",
    signedOut: "You have signed out.",
    connectionError: "Could not reach the server. Check your connection and try again.",
    sessionError: "Could not check your session. Reload the page before continuing.",
    INVALID_REGISTRATION: "Check your name, email, country, city and account type.",
    PASSWORD_LENGTH: "Your password must contain between 12 and 128 characters.",
    EMAIL_IN_USE: "This email is already registered. Sign in instead.",
    INVALID_CREDENTIALS: "The email or password is incorrect.",
    TOO_MANY_ATTEMPTS: "Too many attempts. Please wait 15 minutes before trying again.",
    ORIGIN_NOT_ALLOWED: "Open this page using the app’s official address.",
    ORIGIN_REQUIRED: "This request could not be verified. Reload the page and try again.",
    SERVER_ERROR: "Something went wrong on the server. Please try again.",
    UNKNOWN_ERROR: "The request could not be completed. Please try again."
  },

  ar: {
    brand: "قريب للخير",
    eyebrow: "الخير أقرب إليك",
    introTitle: "خطوتك القادمة نحو الخير تبدأ هنا.",
    introText: "انضم بصفتك فردًا أو جمعية أو مطعمًا. قدّم المساعدة، واعثر على الدعم، وتواصل مع مجتمعك.",
    introNote: "في رمضان وطوال العام.",
    backHome: "العودة إلى الرئيسية",
    registerTab: "إنشاء حساب",
    loginTab: "تسجيل الدخول",
    registerTitle: "مرحبًا بك في قريب للخير",
    registerSubtitle: "أنشئ حسابك للبدء.",
    loginTitle: "مرحبًا بعودتك",
    loginSubtitle: "سجّل الدخول إلى حسابك في قريب للخير.",
    accountType: "نوع الحساب",
    individual: "فرد",
    charity: "جمعية",
    restaurant: "مطعم",
    nameLabel: "اسمك أو اسم المؤسسة",
    emailLabel: "البريد الإلكتروني",
    passwordLabel: "كلمة المرور",
    passwordHelp: "استخدم كلمة مرور من 12 إلى 128 حرفًا.",
    countryLabel: "الدولة",
    cityLabel: "المدينة",
    volunteerLegend: "كيف ترغب في المساعدة؟ اختياري",
    volunteerOption: "أرغب في التطوع بوقتي",
    courierOption: "أستطيع التطوع بالتوصيل",
    verificationNote: "إنشاء حساب جمعية أو مطعم لا يعني أنه أصبح حسابًا موثّقًا.",
    createAccount: "إنشاء حساب",
    signIn: "تسجيل الدخول",
    signOut: "تسجيل الخروج",
    accountEyebrow: "حسابك",
    accountTitle: "أنت مسجّل الدخول",
    profileName: "الاسم",
    locationLabel: "الموقع",
    accountNext: "حسابك جاهز. نعمل في الخطوة القادمة على طلبات المساعدة والعروض وحجوزات الوجبات.",
    working: "يرجى الانتظار…",
    checking: "جارٍ التحقق من جلسة الدخول…",
    created: "تم إنشاء حسابك بنجاح.",
    signedIn: "تم تسجيل الدخول بنجاح.",
    signedOut: "تم تسجيل الخروج.",
    connectionError: "تعذر الاتصال بالخادم. تحقق من الاتصال وحاول مجددًا.",
    sessionError: "تعذر التحقق من جلسة الدخول. أعد تحميل الصفحة قبل المتابعة.",
    INVALID_REGISTRATION: "تحقق من الاسم والبريد الإلكتروني والدولة والمدينة ونوع الحساب.",
    PASSWORD_LENGTH: "يجب أن تتكون كلمة المرور من 12 إلى 128 حرفًا.",
    EMAIL_IN_USE: "هذا البريد الإلكتروني مسجّل بالفعل. استخدم تسجيل الدخول.",
    INVALID_CREDENTIALS: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
    TOO_MANY_ATTEMPTS: "محاولات كثيرة. يرجى الانتظار 15 دقيقة قبل المحاولة مجددًا.",
    ORIGIN_NOT_ALLOWED: "افتح هذه الصفحة باستخدام العنوان الرسمي للتطبيق.",
    ORIGIN_REQUIRED: "تعذر التحقق من الطلب. أعد تحميل الصفحة وحاول مجددًا.",
    SERVER_ERROR: "حدث خطأ في الخادم. يرجى المحاولة مجددًا.",
    UNKNOWN_ERROR: "تعذر إتمام الطلب. يرجى المحاولة مجددًا."
  }
};

const element = id => document.getElementById(id);

let language = "en";
let mode = "register";
let user = null;
let busy = false;
let checkingSession = true;

const messages = {
  form: null,
  account: null
};

try {
  const saved = localStorage.getItem("qarib-language");
  if (saved === "en" || saved === "ar") language = saved;
} catch {}

function translate(key) {
  return translations[language][key] || translations[language].UNKNOWN_ERROR;
}

function setMessage(area, key, kind = "success") {
  messages[area] = key ? { key, kind } : null;
  renderMessages();
}

function renderMessages() {
  for (const area of ["form", "account"]) {
    const box = element(area === "form" ? "formMessage" : "accountMessage");
    const message = messages[area];

    box.textContent = message ? translate(message.key) : "";
    box.dataset.kind = message?.kind || "";
  }
}

function renderControls() {
  const disabled = busy || checkingSession;

  document.querySelectorAll(
    "#registerForm input, #loginForm input"
  ).forEach(input => {
    input.disabled = disabled;
  });

  element("registerTab").disabled = disabled;
  element("loginTab").disabled = disabled;
  element("logoutButton").disabled = disabled;

  document.querySelectorAll(".submit-button").forEach(button => {
    button.disabled = disabled;

    if (checkingSession) {
      button.textContent = translate("checking");
    } else if (busy) {
      button.textContent = translate("working");
    } else {
      button.textContent = translate(
        button.form.id === "registerForm" ? "createAccount" : "signIn"
      );
    }
  });

  element("logoutButton").textContent = translate(
    busy ? "working" : "signOut"
  );
}

function renderMode() {
  element("registerForm").hidden = mode !== "register";
  element("loginForm").hidden = mode !== "login";

  element("registerTab").setAttribute(
    "aria-pressed", String(mode === "register")
  );
  element("loginTab").setAttribute(
    "aria-pressed", String(mode === "login")
  );

  const titleKey = mode === "register" ? "registerTitle" : "loginTitle";
  const subtitleKey = mode === "register"
    ? "registerSubtitle"
    : "loginSubtitle";

  element("formTitle").dataset.i18n = titleKey;
  element("formSubtitle").dataset.i18n = subtitleKey;
  element("formTitle").textContent = translate(titleKey);
  element("formSubtitle").textContent = translate(subtitleKey);
}

function renderAccount() {
      const profileMenu = element("profileMenu");
  profileMenu.hidden = !user;

  element("headerName").textContent = user?.name || "";
  element("headerAvatar").textContent = user
    ? Array.from(user.name.trim())[0].toLocaleUpperCase()
    : "";

  element("profileAccountLink").textContent =
    language === "ar" ? "حسابي" : "My account";

  element("headerLogout").textContent =
    language === "ar" ? "تسجيل الخروج" : "Sign out";

  if (!user) profileMenu.open = false;
  element("authArea").hidden = Boolean(user);
  element("accountArea").hidden = !user;

  if (!user) {
    for (const id of [
      "profileName", "profileEmail", "profileType", "profileLocation"
    ]) {
      element(id).textContent = "";
    }
    return;
  }

  // textContent prevents names and locations from becoming HTML.
  element("profileName").textContent = user.name;
  element("profileEmail").textContent = user.email;
  element("profileType").textContent = translate(user.accountType);
  element("profileLocation").textContent = `${user.city}, ${user.country}`;
}

function applyLanguage() {
  const arabic = language === "ar";

  document.documentElement.lang = language;
  document.documentElement.dir = arabic ? "rtl" : "ltr";
  document.title = arabic ? "حسابك — قريب للخير" : "Your account — Qarib";

  document.querySelectorAll("[data-i18n]").forEach(node => {
    node.textContent = translate(node.dataset.i18n);
  });

  const button = element("languageButton");
  button.textContent = arabic ? "English" : "العربية";
  button.lang = arabic ? "en" : "ar";
  button.setAttribute(
    "aria-label",
    arabic ? "Switch to English" : "التبديل إلى العربية"
  );

  document.querySelector(".mode-switch").setAttribute(
    "aria-label",
    arabic ? "خيارات الحساب" : "Account options"
  );

  renderMode();
  renderAccount();
  renderMessages();
  renderControls();
}

async function api(path, data) {
  let response;

  try {
    response = await fetch(path, {
      method: data === undefined ? "GET" : "POST",
      credentials: "same-origin",
      headers: data === undefined ? {} : {
        "Content-Type": "application/json"
      },
      body: data === undefined ? undefined : JSON.stringify(data)
    });
  } catch {
    throw new Error("connectionError");
  }

  let result;

  try {
    result = await response.json();
  } catch {
    throw new Error("UNKNOWN_ERROR");
  }

  if (!response.ok) {
    throw new Error(result.error || "UNKNOWN_ERROR");
  }

  return result;
}

function showError(area, error) {
  const key = Object.hasOwn(translations.en, error.message)
    ? error.message
    : "UNKNOWN_ERROR";

  setMessage(area, key, "error");
}

function changeMode(nextMode) {
  if (busy || checkingSession) return;

  mode = nextMode;
  setMessage("form", null);
  renderMode();
  renderControls();

  element(mode === "register" ? "registerName" : "loginEmail").focus();
}

element("registerTab").addEventListener("click", () => {
  changeMode("register");
});

element("loginTab").addEventListener("click", () => {
  changeMode("login");
});

element("languageButton").addEventListener("click", () => {
  language = language === "en" ? "ar" : "en";

  try {
    localStorage.setItem("qarib-language", language);
  } catch {}

  applyLanguage();
});

element("registerForm").addEventListener("submit", async event => {
  event.preventDefault();
  if (busy || checkingSession) return;

  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  // Read values before disabling the inputs.
  const fields = new FormData(form);
  const data = {
    name: fields.get("name"),
    email: fields.get("email"),
    password: fields.get("password"),
    accountType: fields.get("accountType"),
    country: fields.get("country"),
    city: fields.get("city"),
    volunteer: element("registerVolunteer").checked,
    courier: element("registerCourier").checked
  };

  busy = true;
  setMessage("form", null);
  renderControls();

  try {
    const result = await api("/api/auth/register", data);
    user = result.user;
    form.reset();

    setMessage("account", "created");
    renderAccount();

    element("accountTitle").tabIndex = -1;
    element("accountTitle").focus();
  } catch (error) {
    showError("form", error);
  } finally {
    // Passwords are never stored in localStorage.
    element("registerPassword").value = "";
    busy = false;
    renderControls();
  }
});

element("loginForm").addEventListener("submit", async event => {
  event.preventDefault();
  if (busy || checkingSession) return;

  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const fields = new FormData(form);
  const data = {
    email: fields.get("email"),
    password: fields.get("password")
  };

  busy = true;
  setMessage("form", null);
  renderControls();

  try {
    const result = await api("/api/auth/login", data);
    user = result.user;
    form.reset();

    setMessage("account", "signedIn");
    renderAccount();

    element("accountTitle").tabIndex = -1;
    element("accountTitle").focus();
  } catch (error) {
    showError("form", error);
  } finally {
    element("loginPassword").value = "";
    busy = false;
    renderControls();
  }
});

element("logoutButton").addEventListener("click", async () => {
  if (busy || checkingSession) return;

  busy = true;
  setMessage("account", null);
  renderControls();

  try {
    await api("/api/auth/logout", {});
    user = null;
    mode = "login";

    element("registerForm").reset();
    element("loginForm").reset();

    setMessage("form", "signedOut");
    renderMode();
    renderAccount();
    element("loginEmail").focus();
  } catch (error) {
    showError("account", error);
  } finally {
    busy = false;
    renderControls();
  }
});

async function initialize() {
  applyLanguage();

  try {
    const result = await api("/api/auth/me");
    user = result.user;
    renderAccount();

    checkingSession = false;
    renderControls();
  } catch {
    // Keep forms disabled until a reload can verify the session.
    setMessage("form", "sessionError", "error");
  }
}

initialize();
element("headerLogout").addEventListener("click", () => {
  element("profileMenu").open = false;
  element("logoutButton").click();
});

element("profileAccountLink").addEventListener("click", () => {
  element("profileMenu").open = false;
  element("accountTitle").tabIndex = -1;
  element("accountTitle").focus();
});

document.addEventListener("click", event => {
  const menu = element("profileMenu");
  if (!menu.contains(event.target)) menu.open = false;
});

document.addEventListener("keydown", event => {
  const menu = element("profileMenu");

  if (event.key === "Escape" && menu.open) {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
});