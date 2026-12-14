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
Object.assign(translations.en, {
  editAccountTypeLabel: "Change account type",
  saveAccountType: "Save account type",
  accountTypeSaved: "Your account type has been updated.",
  INVALID_ACCOUNT_TYPE: "Choose Individual, Charity or Restaurant.",
  SIGN_IN_REQUIRED: "Your session has expired. Reload and sign in again.",
  API_NOT_FOUND: "Account editing is not connected to the server yet.",
});

Object.assign(translations.ar, {
  editAccountTypeLabel: "تغيير نوع الحساب",
  saveAccountType: "حفظ نوع الحساب",
  accountTypeSaved: "تم تحديث نوع حسابك.",
  INVALID_ACCOUNT_TYPE: "اختر فردًا أو جمعية أو مطعمًا.",
  SIGN_IN_REQUIRED: "انتهت جلسة الدخول. حدّث الصفحة وسجّل الدخول مجددًا.",
  API_NOT_FOUND: "لم نربط تعديل الحساب بالسيرفر بعد.",
});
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
    '#registerForm input, #loginForm input, #accountTypeForm select, ' +
    '#volunteeringSettingsForm input'
  ).forEach(input => { input.disabled = disabled; });
  for (const id of ['registerTab', 'loginTab', 'logoutButton', 'headerLogout',
    'saveVolunteering']) {
    if (element(id)) element(id).disabled = disabled;
  }
  const labels = { registerForm: 'createAccount', loginForm: 'signIn',
    accountTypeForm: 'saveAccountType' };
  document.querySelectorAll('.submit-button').forEach(button => {
    button.disabled = disabled;
    const key = checkingSession ? 'checking' : busy ? 'working' : labels[button.form?.id];
    if (key) button.textContent = translate(key);
  });
  element('logoutButton').textContent = translate(busy ? 'working' : 'signOut');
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
  element("editAccountType").value = user.accountType;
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
element("accountTypeForm").addEventListener("submit", async event => {
  event.preventDefault();

  if (busy || checkingSession || !user) return;

  const accountType = element("editAccountType").value;

  if (!["individual", "charity", "restaurant"].includes(accountType)) {
    setMessage("account", "INVALID_ACCOUNT_TYPE", "error");
    return;
  }

  busy = true;
  setMessage("account", null);
  renderControls();

  try {
    const result = await api("/api/auth/account-type", {
      accountType,
    });

    if (!result.user) {
      throw new Error("UNKNOWN_ERROR");
    }

    user = result.user;
    renderAccount();
    setMessage("account", "accountTypeSaved");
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
// Personal activity dashboard
(() => {
  const dictionary = {
    en: {
      exploreCommunity: "Explore community",
      refreshDashboard: "Refresh activity",
      myListings: "My posts",
      incomingRequests: "Incoming requests",
      outgoingRequests: "My sent responses",
      completedRequests: "Completed help",
      accountSettings: "Account settings",
      loading: "Loading your activity…",
      empty: "Nothing here yet.",
      failed: "Could not load your activity. Try refreshing.",
      updated: "The response has been updated.",
      pending: "Awaiting approval",
      accepted: "Accepted",
      declined: "Declined",
      cancelled: "Cancelled",
      completed: "Receipt confirmed",
      offer: "Offer",
      request: "Request for help",
      available: "Available",
      expired: "Expired",
      full: "No remaining quantity",
      quantity: "Quantity",
      owner: "Post owner",
      requester: "Response from",
      until: "Available until",
      accept: "Accept",
      decline: "Decline",
      cancel: "Cancel my response",
      complete: "Confirm receipt",
      confirmComplete: "Confirm only if you actually received the help. Continue?",
      confirmCancel: "Cancel your response?",
      more: "Post details",
      meals: "meals",
      baskets: "baskets",
      items: "items",
      volunteers: "volunteers",
      deliveries: "deliveries",
      limited: "Shows up to 100 recent posts and 200 recent responses.",
      SIGN_IN_REQUIRED: "Your session expired. Reload and sign in again.",
      NOT_ENOUGH_AVAILABLE: "There is not enough quantity left to accept this response.",
      REQUEST_STATE_CHANGED: "This response has changed. Refresh your activity.",
      LISTING_EXPIRED: "This post has expired.",
      NOT_ALLOWED: "Your account cannot perform this action.",
      REQUEST_NOT_FOUND: "This response could not be found.",
      TOO_MANY_ATTEMPTS: "Too many attempts. Please wait before trying again.",
      API_NOT_FOUND: "This service is unavailable. Check that the server is running the latest code.",
    },

    ar: {
      exploreCommunity: "تصفّح المجتمع",
      refreshDashboard: "تحديث النشاط",
      myListings: "إعلاناتي",
      incomingRequests: "الطلبات الواردة",
      outgoingRequests: "طلباتي المرسلة",
      completedRequests: "المساعدات المكتملة",
      accountSettings: "إعدادات الحساب",
      loading: "جارٍ تحميل نشاطك…",
      empty: "لا توجد عناصر هنا بعد.",
      failed: "تعذّر تحميل النشاط. حاول التحديث مجددًا.",
      updated: "تم تحديث الرد.",
      pending: "بانتظار الموافقة",
      accepted: "مقبول",
      declined: "مرفوض",
      cancelled: "ملغى",
      completed: "تم تأكيد الاستلام",
      offer: "عرض مساعدة",
      request: "طلب مساعدة",
      available: "المتاح",
      expired: "انتهت المدة",
      full: "لا توجد كمية متبقية",
      quantity: "العدد",
      owner: "صاحب الإعلان",
      requester: "صاحب الرد",
      until: "متاح إلى",
      accept: "قبول",
      decline: "رفض",
      cancel: "إلغاء ردّي",
      complete: "تأكيد الاستلام",
      confirmComplete: "أكّد فقط إذا استلمت المساعدة فعلًا. هل تريد المتابعة؟",
      confirmCancel: "هل تريد إلغاء ردّك؟",
      more: "تفاصيل الإعلان",
      meals: "وجبات",
      baskets: "سلال",
      items: "قطع",
      volunteers: "متطوعون",
      deliveries: "عمليات توصيل",
      limited: "تُعرض أحدث 100 إعلان و200 رد كحد أقصى.",
      SIGN_IN_REQUIRED: "انتهت جلسة الدخول. حدّث الصفحة وسجّل الدخول مجددًا.",
      NOT_ENOUGH_AVAILABLE: "الكمية المتبقية لا تكفي لقبول هذا الرد.",
      REQUEST_STATE_CHANGED: "تغيّرت حالة الرد. حدّث النشاط.",
      LISTING_EXPIRED: "انتهت مدة هذا الإعلان.",
      NOT_ALLOWED: "لا يملك حسابك صلاحية تنفيذ هذا الإجراء.",
      REQUEST_NOT_FOUND: "لم يتم العثور على هذا الرد.",
      TOO_MANY_ATTEMPTS: "محاولات كثيرة. انتظر قليلًا قبل إعادة المحاولة.",
      API_NOT_FOUND: "الخدمة غير متاحة. تأكد من تشغيل آخر نسخة من السيرفر.",
    },
  };

  Object.assign(dictionary.en, {
    createDelivery: 'Arrange delivery', showDelivery: 'View delivery',
    DELIVERY_NOT_DELIVERED: 'Wait for the courier to mark arrival before confirming receipt.',
    DELIVERY_ALREADY_STARTED: 'The courier already collected the help. The request cannot be cancelled.',
  });
  Object.assign(dictionary.ar, {
    createDelivery: 'تنظيم التوصيل', showDelivery: 'عرض التوصيل',
    DELIVERY_NOT_DELIVERED: 'انتظر حتى يؤكد الموصّل الوصول قبل تأكيد الاستلام.',
    DELIVERY_ALREADY_STARTED: 'أخذ الموصّل المساعدة بالفعل. لا يمكن إلغاء الطلب.',
  });

  Object.assign(dictionary.en, {
    editPost: 'Edit post', closePost: 'Close post', reopenPost: 'Reopen post', closed: 'Closed',
  });
  Object.assign(dictionary.ar, {
    editPost: 'تعديل الإعلان', closePost: 'إغلاق الإعلان', reopenPost: 'إعادة فتح الإعلان', closed: 'مغلق',
  });

  const dashboard = element("accountDashboard");
  if (!dashboard) return;

  const state = {
    ownerId: null,
    listings: [],
    requests: [],
    loading: false,
    failed: false,
    acting: false,
    version: 0,
    notice: null,
  };

  const text = key => dictionary[language][key] ||
    dictionary.en[key] || key;

  function create(tag, value, className) {
    const item = document.createElement(tag);
    if (value !== undefined) item.textContent = value;
    if (className) item.className = className;
    return item;
  }

  function dateText(value) {
    const date = new Date(value);
    if (!Number.isFinite(date.getTime())) return "—";

    return new Intl.DateTimeFormat(
      language === "ar" ? "ar-MA" : "en-GB",
      { dateStyle: "medium", timeStyle: "short" }
    ).format(date);
  }

  function metadata(card, label, value) {
    if (value === undefined || value === null || value === "") return;
    card.append(create(
      "p",
      `${text(label)}: ${value}`,
      "dashboard-meta"
    ));
  }

  function badge(label, status) {
    const item = create("span", text(label), "dashboard-status");
    item.dataset.status = status || label;
    return item;
  }

  function listingCard(listing) {
    const card = create("article", undefined, "dashboard-card");
    const header = create("div", undefined, "dashboard-card-header");

    header.append(
      create("h3", listing.title),
      badge(listing.kind)
    );

    card.append(header);

    const remaining = listing.remainingQuantity ?? listing.quantity;
    const expired = Date.parse(listing.availableUntil) <= Date.now();

    if (listing.closed) {
      card.append(badge('closed', 'cancelled'));
    } else if (expired) {
      card.append(badge("expired", "cancelled"));
    } else if (remaining === 0) {
      card.append(badge("full", "accepted"));
    }

    metadata(
      card,
      "available",
      `${remaining} / ${listing.quantity} ${text(listing.unit)}`
    );

    metadata(card, "until", dateText(listing.availableUntil));

    const details = create("details");
    details.append(
      create("summary", text("more")),
      create("p", listing.description, "dashboard-message"),
      create(
        "p",
        [listing.area, listing.city, listing.country]
          .filter(Boolean).join(" · "),
        "dashboard-meta"
      )
    );

    card.append(details);
    const actions = create('div', undefined, 'dashboard-card-actions');
    for (const action of ['edit', listing.closed ? 'reopen' : 'close']) {
      const key = action === 'edit' ? 'editPost' : action === 'close' ? 'closePost' : 'reopenPost';
      const button = create('button', text(key),
        `dashboard-action ${action === 'close' ? 'danger' : ''}`);
      button.type = 'button';
      button.disabled = busy || checkingSession || state.acting;
      button.addEventListener('click', () => {
        if (busy || checkingSession) return;
        document.dispatchEvent(new CustomEvent('qarib:manage-listing', {
          detail: { action, listing },
        }));
      });
      actions.append(button);
    }
    card.append(actions);
    return card;
  }

  function responseCard(request) {
    const card = create("article", undefined, "dashboard-card");
    const header = create("div", undefined, "dashboard-card-header");

    header.append(
      create("h3", request.listingTitle),
      badge(request.status)
    );

    card.append(header);

    metadata(card, "owner", request.ownerName);
    metadata(card, "requester", request.requesterName);
    metadata(
      card,
      "quantity",
      `${request.quantity} ${text(request.unit)}`
    );

    if (request.message) {
      card.append(create(
        "p",
        request.message,
        "dashboard-message"
      ));
    }

    const actions = create(
      "div", undefined, "dashboard-card-actions"
    );

    const choices = [
      ["accept", request.canReview, "primary"],
      ["decline", request.canReview, "danger"],
      ["cancel", request.canCancel, "danger"],
      ["complete", request.canComplete, "primary"],
    ];

    for (const [action, allowed, style] of choices) {
      if (!allowed) continue;

      const button = create(
        "button",
        text(action),
        `dashboard-action ${style}`
      );

      button.type = "button";
      button.disabled = state.acting || busy || checkingSession;
      button.addEventListener("click", () => perform(action, request));
      actions.append(button);
    }

    if (request.canCreateDelivery || request.delivery) {
      const button = create('button', text(request.delivery ? 'showDelivery' : 'createDelivery'),
        'dashboard-action primary');
      button.type = 'button';
      button.disabled = busy || checkingSession || state.acting;
      button.addEventListener('click', () => {
        if (busy || checkingSession) return;
        if (request.delivery) {
          document.dispatchEvent(new Event('qarib:show-delivery'));
        } else {
          document.dispatchEvent(new CustomEvent('qarib:create-delivery', {
            detail: { request, listing: state.listings.find(item => item.id === request.listingId) },
          }));
        }
      });
      actions.append(button);
    }
    card.append(actions);
    return card;
  }

  function fill(containerId, countId, items, builder) {
    const container = element(containerId);
    const count = element(countId);

    container.setAttribute("aria-busy", String(state.loading));

    if (state.loading || state.failed) {
      count.textContent = "—";
      container.replaceChildren(create(
        "p",
        text(state.loading ? "loading" : "failed"),
        "dashboard-empty"
      ));
      return;
    }

    count.textContent = String(items.length);

    container.replaceChildren(
      ...(items.length
        ? items.map(builder)
        : [create("p", text("empty"), "dashboard-empty")])
    );
  }

  function render() {
    document.querySelectorAll("[data-dashboard-i18n]").forEach(item => {
      item.textContent = text(item.dataset.dashboardI18n);
    });

    const incoming = state.requests.filter(
      item => item.ownerId === state.ownerId &&
        item.status !== "completed"
    );

    const outgoing = state.requests.filter(
      item => item.requesterId === state.ownerId &&
        item.status !== "completed"
    );

    const completed = state.requests.filter(
      item => item.status === "completed"
    );

    fill(
      "dashboardListings", "myListingsCount",
      state.listings, listingCard
    );
    fill(
      "dashboardIncoming", "incomingRequestsCount",
      incoming, responseCard
    );
    fill(
      "dashboardOutgoing", "outgoingRequestsCount",
      outgoing, responseCard
    );
    fill(
      "dashboardCompleted", "completedRequestsCount",
      completed, responseCard
    );

    const message = element("dashboardMessage");

    message.textContent = state.notice
      ? text(state.notice.key)
      : state.loading
        ? text("loading")
        : state.failed
          ? text("failed")
          : user
            ? text("limited")
            : "";

    message.dataset.kind = state.notice?.kind ||
      (state.failed ? "error" : "");

    element("refreshDashboard").disabled =
      state.loading || state.acting || busy || checkingSession;
  }

  async function load() {
    if (!user || state.acting) return;

    const ownerId = user.id;
    const version = ++state.version;

    state.ownerId = ownerId;
    state.loading = true;
    state.failed = false;
    render();

    try {
      const [posts, responses] = await Promise.all([
        api("/api/listings/mine"),
        api("/api/requests/mine"),
      ]);

      if (version !== state.version || user?.id !== ownerId) return;

      if (
        !Array.isArray(posts.listings) ||
        !Array.isArray(responses.requests)
      ) {
        throw new Error("UNKNOWN_ERROR");
      }

      state.listings = posts.listings;
      state.requests = responses.requests;
    } catch (error) {
      if (version !== state.version || user?.id !== ownerId) return;

      state.failed = true;
      state.listings = [];
      state.requests = [];

      state.notice = {
        key: dictionary.en[error.message] ? error.message : "failed",
        kind: "error",
      };
    } finally {
      if (version === state.version && user?.id === ownerId) {
        state.loading = false;
        render();
      }
    }
  }

  async function perform(action, request) {
    if (state.acting || state.loading || busy || checkingSession || !user) {
      return;
    }

    if (
      action === "complete" &&
      !window.confirm(text("confirmComplete"))
    ) {
      return;
    }

    if (
      action === "cancel" &&
      !window.confirm(text("confirmCancel"))
    ) {
      return;
    }

    const ownerId = user.id;
    state.acting = true;
    state.notice = null;

    // Prevent sign-out or account changes during this request.
    busy = true;
    renderControls();
    element("headerLogout").disabled = true;
    element("editAccountType").disabled = true;
    render();

    try {
      await api("/api/requests", {
        action,
        requestId: request.id,
      });

      if (user?.id === ownerId) {
        state.notice = { key: "updated", kind: "success" };
      }
    } catch (error) {
      if (user?.id === ownerId) {
        state.notice = {
          key: dictionary.en[error.message] ? error.message : "failed",
          kind: "error",
        };
      }
    } finally {
      state.acting = false;
      busy = false;
      renderControls();
      element("headerLogout").disabled = checkingSession;
      element("editAccountType").disabled = checkingSession;

      if (user?.id === ownerId) {
        await load();
        document.dispatchEvent(new Event('qarib:request-updated'));
      }
    }
  }

  function syncSession() {
    if (!user) {
      state.version += 1;
      state.ownerId = null;
      state.listings = [];
      state.requests = [];
      state.loading = false;
      state.failed = false;
      state.notice = null;
      render();
      return;
    }

    if (state.ownerId !== user.id) {
      state.notice = null;
      load();
    }
  }

  document.addEventListener('qarib:refresh-activity', () => {
    if (user && !state.acting) load();
  });

  element("refreshDashboard").addEventListener("click", () => {
    state.notice = null;
    load();
  });

  new MutationObserver(syncSession).observe(element("accountArea"), {
    attributes: true,
    attributeFilter: ["hidden"],
  });

  new MutationObserver(render).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"],
  });

  window.addEventListener("pageshow", () => {
    if (user && !state.acting) {
      state.notice = null;
      load();
    }
  });

  syncSession();
})();
// Delivery workspace. Uses the existing account and dashboard APIs.
(() => {
  if (!element('deliveryDashboard')) return;

  const labels = {
    deliveryHeading: ['Volunteer deliveries', 'التوصيل التطوعي'],
    refresh: ['Refresh deliveries', 'تحديث التوصيلات'],
    myDeliveries: ['My deliveries', 'توصيلاتي'],
    opportunities: ['Delivery opportunities', 'فرص التوصيل'],
    enableHint: ['Enable volunteer deliveries in Account settings to view opportunities.', 'فعّل التطوع بالتوصيل في إعدادات الحساب لعرض الفرص.'],
    country: ['Country', 'الدولة'], city: ['City', 'المدينة'],
    search: ['Search opportunities', 'البحث عن فرص'], loadMore: ['Load more', 'عرض المزيد'],
    volunteeringSettings: ['Volunteering preferences', 'إعدادات التطوع'],
    volunteerTime: ['I would like to volunteer my time', 'أرغب في التطوع بوقتي'],
    volunteerDelivery: ['I can volunteer with deliveries', 'أستطيع التطوع بالتوصيل'],
    savePreferences: ['Save volunteering preferences', 'حفظ إعدادات التطوع'],
    loading: ['Loading…', 'جارٍ التحميل…'], empty: ['No deliveries here yet.', 'لا توجد مهام توصيل هنا بعد.'],
    failed: ['Could not load deliveries. Try refreshing.', 'تعذّر تحميل التوصيلات. حاول التحديث مجددًا.'],
    saved: ['Saved successfully.', 'تم الحفظ بنجاح.'],
    create: ['Arrange volunteer delivery', 'تنظيم توصيل تطوعي'],
    createHint: ['Enter only your own public neighbourhood. Each party adds their own neighbourhood and exact address after the task is created. The task opens to couriers when both addresses are ready.', 'اكتب حيّك العام فقط. بعد إنشاء المهمة، يدخل كل طرف حيّه وعنوانه الدقيق. تظهر المهمة للمتطوعين بعد اكتمال العنوانين.'],
    pickupArea: ['Collection neighbourhood', 'حي الاستلام'],
    dropoffArea: ['Destination neighbourhood', 'حي الوجهة'],
    availableFrom: ['Collection starts', 'بداية وقت الاستلام'],
    availableUntil: ['Collection deadline', 'آخر وقت للاستلام'],
    localTime: ['Times use your device time zone. The collection deadline must not exceed the post end time.', 'الأوقات حسب توقيت جهازك. يجب ألا يتجاوز آخر وقت للاستلام نهاية مدة الإعلان.'],
    createTask: ['Create delivery task', 'إنشاء مهمة التوصيل'],
    draft: ['Waiting for addresses', 'بانتظار العناوين'], open: ['Looking for a courier', 'البحث عن متطوع للتوصيل'],
    assigned: ['Courier approved', 'تمت الموافقة على الموصّل'], picked_up: ['Collected — in transit', 'تم الاستلام — في الطريق'],
    delivered: ['Arrived — waiting for receipt confirmation', 'وصلت — بانتظار تأكيد المستفيد'],
    completed: ['Receipt confirmed', 'تم تأكيد الاستلام'], cancelled: ['Cancelled', 'ملغاة'],
    pending: ['Awaiting approval', 'بانتظار الموافقة'], approved: ['Approved', 'مقبول'],
    declined: ['Declined', 'مرفوض'], withdrawn: ['Withdrawn', 'تم الانسحاب'],
    apply: ['Offer to deliver', 'أعرض التوصيل'], withdraw: ['Withdraw my application', 'سحب ترشحي'],
    approve: ['Approve courier', 'الموافقة على الموصّل'], decline: ['Decline', 'رفض'],
    release: ['Withdraw before collection', 'الانسحاب قبل أخذ المساعدة'],
    cancel: ['Cancel delivery task', 'إلغاء مهمة التوصيل'], reopen: ['Reopen delivery task', 'إعادة فتح المهمة'],
    pickup: ['I collected the help', 'استلمت المساعدة للتوصيل'],
    deliver: ['I arrived at the destination', 'وصلت إلى الوجهة'],
    confirm: ['Confirm I received the help', 'تأكيد استلامي للمساعدة'],
    confirmReceipt: ['Confirm only if you actually received the help. Continue?', 'أكّد فقط إذا استلمت المساعدة فعليًا. هل تريد المتابعة؟'],
    confirmPickup: ['Confirm that you actually collected the help?', 'هل تؤكد أنك أخذت المساعدة فعليًا للتوصيل؟'],
    confirmDeliver: ['Confirm that you reached the recipient with the help?', 'هل تؤكد أنك وصلت بالمساعدة إلى المستفيد؟'],
    confirmCancel: ['Cancel this delivery task? This does not cancel the accepted help request.', 'هل تريد إلغاء مهمة التوصيل؟ هذا لا يلغي طلب المساعدة المقبول.'],
    confirmRelease: ['Withdraw from this delivery? The task will look for another courier.', 'هل تريد الانسحاب من التوصيل؟ ستعود المهمة للبحث عن متطوع آخر.'],
    confirmDecline: ['Decline this courier application?', 'هل تريد رفض ترشح هذا المتطوع؟'],
    editDetails: ['Enter or edit my delivery details', 'إدخال أو تعديل معلوماتي للتوصيل'],
    myPickup: ['My collection address', 'عنواني لتسليم المساعدة للموصّل'],
    myDropoff: ['My destination address', 'عنواني لاستقبال المساعدة'],
    contact: ['Contact instructions or phone — optional', 'تعليمات التواصل أو رقم الهاتف — اختياري'],
    privateHint: ['Exact addresses and contact details are shared only with the two parties and the approved courier.', 'العناوين الدقيقة ومعلومات التواصل تظهر فقط للطرفين والموصّل الموافق عليه.'],
    saveDetails: ['Save my details', 'حفظ معلوماتي'],
    close: ['Close', 'إغلاق'], privateDetails: ['Private delivery details', 'معلومات التوصيل الخاصة'],
    pickupAddress: ['Collection address', 'عنوان أخذ المساعدة'], dropoffAddress: ['Destination address', 'عنوان المستفيد'],
    pickupContact: ['Collection contact', 'التواصل عند أخذ المساعدة'], dropoffContact: ['Recipient contact', 'التواصل مع المستفيد'],
    pickupReady: ['Collection address ready', 'عنوان أخذ المساعدة جاهز'], dropoffReady: ['Destination address ready', 'عنوان المستفيد جاهز'],
    yes: ['Yes', 'نعم'], no: ['Not yet', 'ليس بعد'], courier: ['Courier', 'الموصّل'],
    applications: ['Courier applications', 'ترشيحات الموصّلين'], noApplications: ['No courier applications yet.', 'لا توجد ترشيحات للتوصيل بعد.'],
    myApplication: ['My application', 'ترشحي'], quantity: ['Quantity', 'العدد'],
    meals: ['meals', 'وجبات'], baskets: ['baskets', 'سلال'], items: ['items', 'قطع'],
    volunteers: ['volunteers', 'متطوعون'], deliveries: ['deliveries', 'عمليات توصيل'],
    pickupWindow: ['Collection can be confirmed only during the collection window.', 'يمكن تأكيد أخذ المساعدة خلال الفترة المحددة للاستلام فقط.'],
    expired: ['Collection window ended', 'انتهت فترة أخذ المساعدة'],
    limited: ['Shows up to 200 recent delivery tasks.', 'تُعرض أحدث 200 مهمة توصيل كحد أقصى.'],
    invalidDates: ['Choose an end time after the start time, in the future, and within the post availability.', 'اختر وقت نهاية بعد البداية وفي المستقبل، ضمن مدة الإعلان.'],
    SIGN_IN_REQUIRED: ['Your session expired. Reload and sign in again.', 'انتهت جلسة الدخول. حدّث الصفحة وسجّل الدخول مجددًا.'],
    COURIER_REQUIRED: ['Enable volunteer deliveries in your account settings first.', 'فعّل التطوع بالتوصيل من إعدادات حسابك أولًا.'],
    NOT_ALLOWED: ['Your account cannot perform this action.', 'لا يملك حسابك صلاحية هذا الإجراء.'],
    DELIVERY_STATE_CHANGED: ['This task changed. Refresh deliveries.', 'تغيّرت حالة المهمة. حدّث التوصيلات.'],
    REQUEST_STATE_CHANGED: ['The help request must still be accepted.', 'يجب أن يبقى طلب المساعدة مقبولًا.'],
    DELIVERY_EXPIRED: ['The collection window has ended.', 'انتهت فترة أخذ المساعدة.'],
    INVALID_DATES: ['Check the collection dates and the post end time.', 'تحقق من أوقات أخذ المساعدة ونهاية الإعلان.'],
    INVALID_LISTING: ['Check the fields and their lengths.', 'تحقق من الحقول وطول النصوص.'],
    DELIVERY_ALREADY_EXISTS: ['A delivery task already exists for this response. Refresh deliveries.', 'توجد مهمة توصيل لهذا الرد بالفعل. حدّث التوصيلات.'],
    DELIVERY_NOT_APPLICABLE: ['Volunteer delivery is available for food or essential supplies marked as needing a courier.', 'التوصيل التطوعي متاح للطعام والمستلزمات المعلَّمة بأنها تحتاج متطوعًا للتوصيل.'],
    DELIVERY_NOT_FOUND: ['This delivery could not be found.', 'لم يتم العثور على مهمة التوصيل.'],
    APPLICATION_ALREADY_EXISTS: ['You have already applied for this delivery.', 'سبق أن ترشحت لهذه المهمة.'],
    COURIER_UNAVAILABLE: ['This person has disabled volunteer deliveries.', 'هذا المتطوع أوقف التطوع بالتوصيل.'],
    OUTSIDE_PICKUP_WINDOW: ['Collection can only be confirmed within the specified time window.', 'لا يمكن تأكيد أخذ المساعدة خارج الفترة المحددة.'],
    OWN_DELIVERY: ['A party to the request cannot apply as its volunteer courier.', 'لا يمكن لطرف في الطلب الترشح كموصّل تطوعي لنفس المهمة.'],
    TOO_MANY_ATTEMPTS: ['Too many attempts. Wait before trying again.', 'محاولات كثيرة. انتظر قبل إعادة المحاولة.'],
    connectionError: ['Could not connect to the server.', 'تعذّر الاتصال بالسيرفر.'],
  };
  const t = key => labels[key]?.[language === 'ar' ? 1 : 0] ||
    (translations[language][key] || labels.failed[language === 'ar' ? 1 : 0]);
  const state = { ownerId: null, courier: null, tasks: [], feed: [], cursor: null,
    loading: false, feedLoading: false, loadError: false, acting: false,
    version: 0, feedVersion: 0, notice: null, feedNotice: null, prefNotice: null };
  const el = element;
  const make = (tag, value, cls) => {
    const n = document.createElement(tag);
    if (value !== undefined) n.textContent = value;
    if (cls) n.className = cls;
    return n;
  };
  function localDate(value) {
    const date = new Date(value);
    if (!Number.isFinite(date.getTime())) return '—';
    return new Intl.DateTimeFormat(language === 'ar' ? 'ar-MA' : 'en-GB',
      { dateStyle: 'medium', timeStyle: 'short' }).format(date);
  }
  function localInput(value) {
    const date = new Date(value);
    return new Date(date.getTime() - date.getTimezoneOffset() * 60000)
      .toISOString().slice(0, 16);
  }
  function meta(parent, key, value) {
    if (value !== undefined && value !== null && value !== '') {
      parent.append(make('p', `${t(key)}: ${value}`, 'dashboard-meta'));
    }
  }
  function translated(tag, key, cls) {
    const n = make(tag, t(key), cls);
    n.dataset.deliveryI18n = key;
    return n;
  }
  function actionButton(key, handler, style = '') {
    const b = translated('button', key, `dashboard-action ${style}`);
    b.type = 'button'; b.disabled = busy || checkingSession || state.acting;
    b.addEventListener('click', handler); return b;
  }
  function notice(id, message) {
    el(id).textContent = message ? t(message.key) : '';
    el(id).dataset.kind = message?.kind || '';
  }

  const modal = document.createElement('dialog');
  modal.setAttribute('aria-labelledby', 'deliveryModalTitle');
  Object.assign(modal.style, { width: 'min(640px, 94vw)', maxHeight: '90dvh',
    overflowY: 'auto', border: '1px solid #dedfd4', borderRadius: '18px',
    padding: '24px', color: '#203c34', background: '#fffdf8' });
  const heading = make('h2'); heading.id = 'deliveryModalTitle';
  const close = actionButton('close', () => { if (!state.acting) modal.close(); });
  const modalBody = make('div');
  modal.append(close, heading, modalBody); document.body.append(modal);
  modal.addEventListener('cancel', event => { if (state.acting) event.preventDefault(); });

  function field(form, key, name, value = '', type = 'text', max = 100, required = true) {
    const label = make('label');
    label.append(translated('span', key));
    Object.assign(label.style, { display: 'block', marginBlock: '14px 6px', fontWeight: '700' });
    const input = document.createElement(type === 'textarea' ? 'textarea' : 'input');
    if (type !== 'textarea') input.type = type;
    input.name = name; input.value = value; input.required = required;
    if (type !== 'datetime-local') input.maxLength = max;
    if (type === 'textarea') input.rows = 3;
    Object.assign(input.style, { display: 'block', width: '100%', padding: '11px',
      border: '1px solid #cbd1c6', borderRadius: '8px', font: 'inherit',
      color: '#203c34', background: 'white' });
    label.append(input); form.append(label); return input;
  }
  function openForm(key) {
    if (busy || state.acting || !user) return null;
    heading.dataset.deliveryI18n = key; heading.textContent = t(key);
    modalBody.replaceChildren();
    const form = make('form');
    const status = make('p', '', 'message'); status.setAttribute('role', 'status');
    modalBody.append(form, status);
    if (!modal.open) modal.showModal();
    return { form, status };
  }
  function showCreate(request, listing) {
    const view = openForm('create'); if (!view) return;
    const { form, status } = view;
    form.append(translated('p', 'createHint', 'field-help'));
    field(form, 'country', 'country', listing?.country || user.country);
    field(form, 'city', 'city', listing?.city || user.city);
    if (request.listingKind === 'offer') {
      field(form, 'pickupArea', 'pickupArea', listing?.area || '');
    } else {
      field(form, 'dropoffArea', 'dropoffArea', listing?.area || '');
    }
    const start = field(form, 'availableFrom', 'availableFrom', localInput(Date.now()), 'datetime-local');
    const postEnd = Date.parse(listing?.availableUntil || '');
    const endValue = Math.min(Date.now() + 3600000, Number.isFinite(postEnd) ? postEnd : Infinity);
    const end = field(form, 'availableUntil', 'availableUntil', localInput(endValue), 'datetime-local');
    form.append(translated('p', 'localTime', 'field-help'));
    if (Number.isFinite(postEnd)) meta(form, 'availableUntil', localDate(postEnd));
    const submit = translated('button', 'createTask', 'dashboard-action primary');
    submit.type = 'submit'; form.append(submit);
    form.addEventListener('submit', async event => {
      event.preventDefault(); if (busy || !form.reportValidity()) return;
      const from = new Date(start.value); const until = new Date(end.value);
      if (!Number.isFinite(from.getTime()) || !Number.isFinite(until.getTime()) ||
          until <= from || until.getTime() <= Date.now() ||
          (Number.isFinite(postEnd) && until.getTime() > postEnd)) {
        status.textContent = t('invalidDates'); status.dataset.kind = 'error'; return;
      }
      const data = Object.fromEntries(new FormData(form));
      data.action = 'create'; data.requestId = request.id;
      data.availableFrom = from.toISOString(); data.availableUntil = until.toISOString();
      await mutate('/api/deliveries', data, status, true);
    });
  }
  function showDetails(task) {
    const view = openForm('editDetails'); if (!view) return;
    const { form, status } = view;
    const pickup = task.myDetailsSide === 'pickup';
    form.append(translated('p', 'privateHint', 'field-help'));
    field(form, pickup ? 'pickupArea' : 'dropoffArea',
      pickup ? 'pickupArea' : 'dropoffArea', pickup ? task.pickupArea : task.dropoffArea, 'text', 120);
    const address = field(form, pickup ? 'myPickup' : 'myDropoff', 'address',
      pickup ? task.pickupAddress : task.dropoffAddress, 'textarea', 500);
    address.minLength = 5;
    field(form, 'contact', 'contact', pickup ? task.pickupContact : task.dropoffContact,
      'text', 200, false);
    const submit = translated('button', 'saveDetails', 'dashboard-action primary');
    submit.type = 'submit'; form.append(submit);
    form.addEventListener('submit', async event => {
      event.preventDefault(); if (busy || !form.reportValidity()) return;
      await mutate('/api/deliveries', {
        ...Object.fromEntries(new FormData(form)), action: 'details', deliveryId: task.id,
      }, status, true);
    });
  }

  function taskCard(task) {
    const card = make('article', undefined, 'dashboard-card');
    const head = make('div', undefined, 'dashboard-card-header');
    const badge = make('span', t(task.status), 'dashboard-status');
    badge.dataset.status = task.status;
    head.append(make('h3', task.listingTitle), badge); card.append(head);
    card.append(make('p', [task.city, task.country].join(' · '), 'dashboard-meta'));
    meta(card, 'quantity', `${task.quantity} ${t(task.unit)}`);
    meta(card, 'pickupArea', task.pickupArea); meta(card, 'dropoffArea', task.dropoffArea);
    meta(card, 'availableFrom', localDate(task.availableFrom));
    meta(card, 'availableUntil', localDate(task.availableUntil));
    if (['open', 'draft', 'assigned'].includes(task.status) &&
        Date.parse(task.availableUntil) <= Date.now()) card.append(translated('p', 'expired'));
    if (task.myApplication) meta(card, 'myApplication', t(task.myApplication.status));
    if (task.pickupReady !== undefined) {
      meta(card, 'pickupReady', t(task.pickupReady ? 'yes' : 'no'));
      meta(card, 'dropoffReady', t(task.dropoffReady ? 'yes' : 'no'));
    }
    if (task.courierName) meta(card, 'courier', task.courierName);
    if (task.pickupAddress !== undefined && task.status !== 'cancelled') {
      const details = make('details');
      details.append(translated('summary', 'privateDetails'));
      meta(details, 'pickupAddress', task.pickupAddress);
      meta(details, 'pickupContact', task.pickupContact);
      meta(details, 'dropoffAddress', task.dropoffAddress);
      meta(details, 'dropoffContact', task.dropoffContact);
      details.append(translated('p', 'privateHint', 'field-help')); card.append(details);
    }
    const actions = make('div', undefined, 'dashboard-card-actions');
    if (task.canEditDetails) actions.append(actionButton('editDetails', () => showDetails(task), 'primary'));
    const choices = [
      ['apply', task.canApply, '', 'primary'], ['withdraw', task.canWithdraw, '', ''],
      ['release', task.canRelease, 'confirmRelease', 'danger'],
      ['cancel', task.canCancel, 'confirmCancel', 'danger'],
      ['reopen', task.canReopen, '', ''], ['pickup', task.canPickUp, 'confirmPickup', 'primary'],
      ['deliver', task.canMarkDelivered, 'confirmDeliver', 'primary'],
      ['confirm', task.canConfirmReceipt, 'confirmReceipt', 'primary'],
    ];
    for (const [action, allowed, question, style] of choices) {
      if (!allowed) continue;
      actions.append(actionButton(action, async () => {
        if (question && !window.confirm(t(question))) return;
        await mutate('/api/deliveries', { action, deliveryId: task.id });
      }, style));
    }
    card.append(actions);
    if (task.canRelease && !task.canPickUp) card.append(translated('p', 'pickupWindow', 'field-help'));
    if (task.applications !== undefined) {
      const applications = make('details');
      applications.append(translated('summary', 'applications'));
      if (!task.applications.length) applications.append(translated('p', 'noApplications', 'dashboard-empty'));
      for (const application of task.applications) {
        const entry = make('div', undefined, 'dashboard-card');
        entry.append(make('p', application.courierName), make('span', t(application.status), 'dashboard-status'));
        if (task.canReview && application.status === 'pending') {
          const buttons = make('div', undefined, 'dashboard-card-actions');
          for (const action of ['approve', 'decline']) buttons.append(actionButton(action, async () => {
            if (action === 'decline' && !window.confirm(t('confirmDecline'))) return;
            await mutate('/api/deliveries', { action, deliveryId: task.id, applicationId: application.id });
          }, action === 'approve' ? 'primary' : 'danger'));
          entry.append(buttons);
        }
        applications.append(entry);
      }
      card.append(applications);
    }
    return card;
  }

  function render() {
    document.querySelectorAll('[data-delivery-i18n]').forEach(n => {
      n.textContent = t(n.dataset.deliveryI18n);
    });
    const enabled = Boolean(user?.courier);
    el('courierEnableHint').hidden = enabled;
    el('deliveryFilterForm').hidden = !enabled;
    el('myDeliveriesCount').textContent = state.loading || state.loadError ? '—' : String(state.tasks.length);
    el('myDeliveriesList').setAttribute('aria-busy', String(state.loading));
    el('myDeliveriesList').replaceChildren(...(state.loading || state.loadError
      ? [make('p', t(state.loading ? 'loading' : 'failed'), 'dashboard-empty')]
      : state.tasks.length ? state.tasks.map(taskCard) : [translated('p', 'empty', 'dashboard-empty')]));
    el('deliveryOpportunitiesList').setAttribute('aria-busy', String(state.feedLoading));
    el('deliveryOpportunitiesList').replaceChildren(...(!enabled ? [] :
      state.feed.length ? state.feed.map(taskCard) :
        state.feedLoading ? [translated('p', 'loading', 'dashboard-empty')] :
          state.feedNotice ? [] : [translated('p', 'empty', 'dashboard-empty')]));
    el('moreDeliveryOpportunities').hidden = !enabled || !state.cursor;
    el('moreDeliveryOpportunities').disabled = busy || state.feedLoading;
    el('refreshDeliveries').disabled = busy || state.loading;
    el('saveVolunteering').disabled = busy || checkingSession;
    notice('deliveryMessage', state.notice || (state.loadError ? { key: 'failed', kind: 'error' } : null));
    notice('deliveryFeedMessage', state.feedNotice);
    notice('volunteeringMessage', state.prefNotice);
    close.disabled = state.acting;
  }

  async function loadMine() {
    if (!user) return;
    const ownerId = user.id; const version = ++state.version;
    state.loading = true; state.loadError = false; render();
    try {
      const result = await api('/api/deliveries/mine');
      if (ownerId !== user?.id || version !== state.version) return;
      if (!Array.isArray(result.deliveries)) throw new Error('failed');
      state.tasks = result.deliveries;
    } catch (error) {
      if (ownerId !== user?.id || version !== state.version) return;
      state.tasks = []; state.loadError = true;
      state.notice = { key: labels[error.message] ? error.message : 'failed', kind: 'error' };
    } finally {
      if (ownerId === user?.id && version === state.version) { state.loading = false; render(); }
    }
  }
  async function loadFeed(append = false) {
    if (!user?.courier) return;
    if (append && (state.feedLoading || !state.cursor)) return;
    const ownerId = user.id; const version = ++state.feedVersion;
    const params = new URLSearchParams();
    for (const [key, value] of new FormData(el('deliveryFilterForm'))) {
      if (String(value).trim()) params.set(key, String(value).trim());
    }
    if (append) params.set('cursor', state.cursor);
    state.feedLoading = true; state.feedNotice = null; render();
    try {
      const result = await api(`/api/deliveries?${params}`);
      if (ownerId !== user?.id || version !== state.feedVersion) return;
      if (!Array.isArray(result.deliveries)) throw new Error('failed');
      state.feed = append ? [...state.feed, ...result.deliveries] : result.deliveries;
      state.cursor = result.nextCursor || null;
    } catch (error) {
      if (ownerId !== user?.id || version !== state.feedVersion) return;
      if (!append) state.feed = [];
      state.cursor = null;
      state.feedNotice = { key: labels[error.message] ? error.message : 'failed', kind: 'error' };
    } finally {
      if (ownerId === user?.id && version === state.feedVersion) { state.feedLoading = false; render(); }
    }
  }
  async function reload() {
    await Promise.all([loadMine(), user?.courier ? loadFeed() : Promise.resolve()]);
  }
  async function mutate(path, data, status = null, closeAfter = false) {
    if (busy || checkingSession || state.acting || !user) return;
    const ownerId = user.id;
    state.acting = true; busy = true; state.notice = null;
    renderControls(); render();
    modal.querySelectorAll('input, textarea, button').forEach(n => { n.disabled = true; });
    try {
      const result = await api(path, data);
      if (ownerId !== user?.id) return;
      if (path === '/api/auth/volunteering') {
        user = result.user; state.courier = Boolean(user.courier);
        el('editVolunteer').checked = user.volunteer;
        el('editCourier').checked = user.courier;
        state.prefNotice = { key: 'saved', kind: 'success' };
        if (!user.courier) { state.feedVersion++; state.feed = []; state.cursor = null; state.feedNotice = null; }
        renderAccount();
      }
      state.notice = { key: 'saved', kind: 'success' };
      if (closeAfter) modal.close();
      document.dispatchEvent(new Event('qarib:refresh-activity'));
    } catch (error) {
      const key = labels[error.message] || translations[language][error.message] ? error.message : 'failed';
      state.notice = { key, kind: 'error' };
      if (status) { status.textContent = t(key); status.dataset.kind = 'error'; }
      if (path === '/api/auth/volunteering') state.prefNotice = { key, kind: 'error' };
    } finally {
      state.acting = false; busy = false; renderControls();
      modal.querySelectorAll('input, textarea, button').forEach(n => { n.disabled = false; });
      if (ownerId === user?.id) await reload();
      render();
    }
  }

  function sync() {
    if (!user) {
      state.version++; state.feedVersion++; state.ownerId = null; state.courier = null;
      state.tasks = []; state.feed = []; state.cursor = null;
      state.loading = false; state.feedLoading = false; state.loadError = false;
      state.notice = null; state.prefNotice = null; state.feedNotice = null;
      el('volunteeringSettingsForm').reset(); el('deliveryFilterForm').reset();
      if (modal.open) modal.close(); modalBody.replaceChildren(); render(); return;
    }
    if (state.ownerId !== user.id || state.courier !== Boolean(user.courier)) {
      state.ownerId = user.id; state.courier = Boolean(user.courier);
      el('editVolunteer').checked = Boolean(user.volunteer);
      el('editCourier').checked = Boolean(user.courier);
      el('deliveryFilterCountry').value = user.country || '';
      el('deliveryFilterCity').value = user.city || '';
      reload();
    }
  }
  el('volunteeringSettingsForm').addEventListener('submit', async event => {
    event.preventDefault();
    await mutate('/api/auth/volunteering', {
      volunteer: el('editVolunteer').checked, courier: el('editCourier').checked,
    });
  });
  el('deliveryFilterForm').addEventListener('submit', event => {
    event.preventDefault(); if (!busy) loadFeed();
  });
  el('moreDeliveryOpportunities').addEventListener('click', () => { if (!busy) loadFeed(true); });
  el('refreshDeliveries').addEventListener('click', () => {
    if (!busy) { state.notice = null; reload(); }
  });
  document.addEventListener('qarib:create-delivery', event => showCreate(event.detail.request, event.detail.listing));
  document.addEventListener('qarib:show-delivery', () => {
    el('myDeliveriesSection').open = true;
    el('deliveryDashboard').scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (!busy) reload();
  });
  document.addEventListener('qarib:request-updated', () => { if (!busy && user) reload(); });
  new MutationObserver(sync).observe(el('accountArea'), { attributes: true, attributeFilter: ['hidden'] });
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  window.addEventListener('pageshow', () => { if (user && !busy) reload(); });
  sync(); render();
})();

// Owner-only listing management forms.
(() => {
  const labels = {
    edit: ['Edit post', 'تعديل الإعلان'], close: ['Close post', 'إغلاق الإعلان'],
    reopen: ['Reopen post', 'إعادة فتح الإعلان'], closed: ['Closed', 'مغلق'],
    save: ['Save changes', 'حفظ التعديلات'], dismiss: ['Close window', 'إغلاق النافذة'],
    saved: ['Changes saved.', 'تم حفظ التعديلات.'],
    closedDone: ['The post is closed. Accepted help and deliveries remain valid.', 'تم إغلاق الإعلان. الطلبات المقبولة وتوصيلاتها ما زالت سارية.'],
    reopenedDone: ['The post is open again.', 'تمت إعادة فتح الإعلان.'],
    closeQuestion: ['Close this post? It will disappear from public browsing and pending responses will be declined. Accepted responses and deliveries will continue.', 'هل تريد إغلاق الإعلان؟ سيختفي من التصفح العام وتُرفض الردود المنتظرة. ستستمر الطلبات المقبولة والتوصيلات.'],
    reopenQuestion: ['Reopen this post to new responses?', 'هل تريد إعادة فتح الإعلان لاستقبال ردود جديدة؟'],
    locked: ['This post has pending, accepted or completed responses. To preserve the agreement, only the total quantity and end time can change; the end time can only be extended. Create a new post for other changes.', 'يرتبط هذا الإعلان بردود منتظرة أو مقبولة أو مكتملة. للحفاظ على الاتفاق، يمكن تعديل العدد الإجمالي وتمديد وقت النهاية فقط. للتغييرات الأخرى، انشر إعلانًا جديدًا.'],
    privacy: ['Do not publish phone numbers or an exact home address.', 'لا تنشر أرقام الهواتف أو عنوان المنزل الدقيق.'],
    timeHint: ['Dates use your device time zone. The total quantity includes accepted and completed responses.', 'الأوقات حسب توقيت جهازك. العدد الإجمالي يشمل الطلبات المقبولة والمكتملة.'],
    kind: ['Post type', 'نوع الإعلان'], title: ['Title', 'العنوان'], description: ['Description', 'الوصف'],
    category: ['Category', 'الفئة'], country: ['Country', 'الدولة'], city: ['City', 'المدينة'],
    area: ['Public neighbourhood', 'الحي العام'], quantity: ['Total quantity', 'العدد الإجمالي'],
    unit: ['Unit', 'الوحدة'], audience: ['Audience', 'الجمهور'], handoff: ['Collection or delivery', 'الاستلام أو التوصيل'],
    availableFrom: ['Available from', 'متاح ابتداءً من'], availableUntil: ['Available until', 'متاح إلى'],
    foodDetails: ['Ingredients, allergens and food instructions', 'المكونات ومسببات الحساسية وتعليمات الطعام'],
    offer: ['Offer help', 'عرض مساعدة'], request: ['Request help', 'طلب مساعدة'],
    food: ['Food and meals', 'الطعام والوجبات'], essentials: ['Essential supplies', 'المستلزمات الأساسية'],
    volunteering: ['Volunteering', 'التطوع'], delivery: ['Delivery', 'التوصيل'],
    meals: ['Meals', 'وجبات'], baskets: ['Baskets', 'سلال'], items: ['Items', 'قطع'],
    volunteers: ['Volunteers', 'متطوعون'], deliveries: ['Deliveries', 'عمليات توصيل'],
    anyone: ['Anyone', 'الجميع'], individual: ['Individuals', 'الأفراد'], charity: ['Charities', 'الجمعيات'],
    pickup: ['Collect from a fixed location', 'الاستلام من مكان ثابت'],
    owner_delivery: ['The provider can deliver', 'صاحب العرض يستطيع التوصيل'],
    volunteer_delivery: ['A volunteer courier is needed', 'أحتاج إلى متطوع للتوصيل'],
    not_applicable: ['Not applicable', 'لا ينطبق'],
    failed: ['Could not save. Please try again.', 'تعذّر الحفظ. حاول مجددًا.'],
    LISTING_CHANGED: ['This post has changed. Close this window, refresh your activity and try again.', 'تغيّر الإعلان. أغلق النافذة وحدّث النشاط، ثم حاول مجددًا.'],
    LISTING_DETAILS_LOCKED: ['These details are protected because responses are linked to the post. Refresh your activity.', 'هذه المعلومات محمية لارتباط الإعلان بردود. حدّث النشاط.'],
    QUANTITY_BELOW_COMMITTED: ['The total cannot be less than the quantity already accepted or completed.', 'لا يمكن أن يقل العدد الإجمالي عن العدد المقبول أو المكتمل.'],
    NO_QUANTITY_AVAILABLE: ['Increase the total quantity before reopening this post.', 'زد العدد الإجمالي قبل إعادة فتح الإعلان.'],
    LISTING_EXPIRED: ['Extend the end time before reopening this post.', 'مدّد وقت النهاية قبل إعادة فتح الإعلان.'],
    INVALID_DATES: ['The end time must be after the start time and in the future.', 'يجب أن يكون وقت النهاية بعد البداية وفي المستقبل.'],
    INVALID_LISTING: ['Check the fields and their required lengths.', 'تحقق من الحقول وأطوال النصوص المطلوبة.'],
    INVALID_QUANTITY: ['Enter a whole number between 1 and 10000.', 'أدخل عددًا صحيحًا بين 1 و10000.'],
    SIGN_IN_REQUIRED: ['Your session expired. Reload and sign in.', 'انتهت جلسة الدخول. حدّث الصفحة وسجّل الدخول.'],
    NOT_ALLOWED: ['Only the post owner can change it.', 'يمكن لصاحب الإعلان فقط تعديله.'],
    TOO_MANY_ATTEMPTS: ['Too many attempts. Wait before trying again.', 'محاولات كثيرة. انتظر قبل إعادة المحاولة.'],
    API_NOT_FOUND: ['The server needs the listing management update.', 'خاصية إدارة الإعلانات غير متاحة في نسخة السيرفر الحالية.'],
  };
  const t = key => labels[key]?.[language === 'ar' ? 1 : 0] ||
    translations[language][key] || labels.failed[language === 'ar' ? 1 : 0];
  const make = (tag, value, cls) => {
    const node = document.createElement(tag);
    if (value !== undefined) node.textContent = value;
    if (cls) node.className = cls;
    return node;
  };
  function labelled(tag, key, cls) {
    const node = make(tag, t(key), cls);
    node.dataset.manageI18n = key;
    return node;
  }
  function localInput(value) {
    const date = new Date(value);
    return new Date(date.getTime() - date.getTimezoneOffset() * 60000)
      .toISOString().slice(0, 16);
  }
  let saving = false;
  let notice = null;
  let modalError = null;
  const dialog = document.createElement('dialog');
  dialog.setAttribute('aria-labelledby', 'managePostTitle');
  Object.assign(dialog.style, { width: 'min(680px, 94vw)', maxHeight: '90dvh',
    overflowY: 'auto', padding: '24px', border: '1px solid #dedfd4',
    borderRadius: '18px', color: '#203c34', background: '#fffdf8' });
  const close = labelled('button', 'dismiss', 'dashboard-action'); close.type = 'button';
  const title = labelled('h2', 'edit'); title.id = 'managePostTitle';
  const body = make('div'); const errorBox = make('p', '', 'message');
  errorBox.setAttribute('role', 'status');
  dialog.append(close, title, body, errorBox); document.body.append(dialog);
  const status = make('p', '', 'message'); status.setAttribute('role', 'status');
  element('accountDashboard').prepend(status);
  close.addEventListener('click', () => { if (!saving) dialog.close(); });
  dialog.addEventListener('cancel', event => { if (saving) event.preventDefault(); });

  function renderLabels() {
    document.querySelectorAll('[data-manage-i18n]').forEach(node => {
      node.textContent = t(node.dataset.manageI18n);
    });
    status.textContent = notice ? t(notice.key) : '';
    status.dataset.kind = notice?.kind || '';
    errorBox.textContent = modalError ? t(modalError) : '';
    errorBox.dataset.kind = modalError ? 'error' : '';
  }

  async function submit(action, listing, payload = {}) {
    if (busy || checkingSession || saving || !user) return;
    const ownerId = user.id;
    saving = true; busy = true; modalError = null; notice = null;
    renderControls(); renderLabels();
    dialog.querySelectorAll('input, textarea, select, button').forEach(n => { n.disabled = true; });
    try {
      await api('/api/listings/manage', {
        ...payload, action, listingId: listing.id, revision: listing.revision,
      });
      if (ownerId !== user?.id) return;
      notice = { key: action === 'close' ? 'closedDone' : action === 'reopen' ? 'reopenedDone' : 'saved', kind: 'success' };
      if (dialog.open) dialog.close();
    } catch (error) {
      if (ownerId !== user?.id) return;
      const key = labels[error.message] || translations[language][error.message] ? error.message : 'failed';
      if (dialog.open) modalError = key;
      else notice = { key, kind: 'error' };
    } finally {
      saving = false; busy = false; renderControls();
      dialog.querySelectorAll('input, textarea, select, button').forEach(n => { n.disabled = false; });
      body.querySelectorAll('[data-fixed]').forEach(n => { n.disabled = true; });
      renderLabels();
      if (ownerId === user?.id) document.dispatchEvent(new Event('qarib:refresh-activity'));
    }
  }

  function edit(listing) {
    if (busy || checkingSession || !user) return;
    body.replaceChildren(); modalError = null;
    const locked = Boolean(listing.management?.detailsLocked);
    if (locked) body.append(labelled('p', 'locked', 'field-help'));
    body.append(labelled('p', 'privacy', 'field-help'));
    const form = make('form'); body.append(form);
    const inputs = {};
    function field(key, type = 'text', min = 0, max = 100, choices = null) {
      const label = make('label');
      Object.assign(label.style, { display: 'block', fontWeight: '700', marginBlock: '14px 6px' });
      label.append(labelled('span', key));
      const input = document.createElement(choices ? 'select' : type === 'textarea' ? 'textarea' : 'input');
      if (!choices && type !== 'textarea') input.type = type;
      input.name = key; input.required = min > 0;
      if (choices) for (const value of choices) {
        const option = labelled('option', value); option.value = value; input.append(option);
      }
      if (type === 'number') { input.min = String(Math.max(1, listing.management?.minimumQuantity || 1)); input.max = '10000'; input.step = '1'; }
      else if (!choices && type !== 'datetime-local') { input.minLength = min; input.maxLength = max; }
      if (type === 'textarea') input.rows = 3;
      input.value = type === 'datetime-local' ? localInput(listing[key]) : String(listing[key] ?? '');
      if (locked && !['quantity', 'availableUntil'].includes(key)) {
        input.disabled = true; input.dataset.fixed = 'true';
      }
      Object.assign(input.style, { display: 'block', width: '100%', padding: '11px',
        border: '1px solid #cbd1c6', borderRadius: '8px', font: 'inherit', color: '#203c34', background: 'white' });
      label.append(input); form.append(label); inputs[key] = input; return label;
    }
    field('kind', 'text', 1, 100, ['offer', 'request']);
    field('title', 'text', 5, 120); field('description', 'textarea', 15, 2000);
    field('category', 'text', 1, 100, ['food', 'essentials', 'volunteering', 'delivery']);
    field('country', 'text', 1, 100); field('city', 'text', 1, 100); field('area', 'text', 0, 120);
    field('quantity', 'number', 1); field('unit', 'text', 1, 100, ['meals', 'baskets', 'items', 'volunteers', 'deliveries']);
    field('audience', 'text', 1, 100, ['anyone', 'individual', 'charity']);
    field('handoff', 'text', 1, 100, ['pickup', 'owner_delivery', 'volunteer_delivery', 'not_applicable']);
    field('availableFrom', 'datetime-local', 1); field('availableUntil', 'datetime-local', 1);
    const food = field('foodDetails', 'textarea', 0, 1000);
    const foodVisibility = () => { food.hidden = inputs.category.value !== 'food'; };
    inputs.category.addEventListener('change', foodVisibility); foodVisibility();
    form.append(labelled('p', 'timeHint', 'field-help'));
    const save = labelled('button', 'save', 'dashboard-action primary'); save.type = 'submit'; form.append(save);
    form.addEventListener('submit', async event => {
      event.preventDefault(); if (busy || !form.reportValidity()) return;
      const payload = Object.fromEntries(Object.entries(inputs).map(([key, input]) => [key, input.value.trim()]));
      payload.quantity = Number(payload.quantity);
      for (const key of ['availableFrom', 'availableUntil']) {
        // Keep seconds intact when an unchanged date is displayed to the minute.
        payload[key] = inputs[key].value === localInput(listing[key])
          ? listing[key] : new Date(inputs[key].value).toISOString();
      }
      if (new Date(payload.availableUntil) <= new Date(payload.availableFrom) ||
          Date.parse(payload.availableUntil) <= Date.now()) {
        modalError = 'INVALID_DATES'; renderLabels(); return;
      }
      if (payload.category !== 'food') payload.foodDetails = '';
      await submit('edit', listing, payload);
    });
    renderLabels(); if (!dialog.open) dialog.showModal();
  }

  document.addEventListener('qarib:manage-listing', event => {
    if (busy || checkingSession || !user) return;
    const { action, listing } = event.detail;
    if (listing.ownerId !== user.id) return;
    if (action === 'edit') edit(listing);
    else if (['close', 'reopen'].includes(action) && window.confirm(t(action === 'close' ? 'closeQuestion' : 'reopenQuestion'))) {
      submit(action, listing);
    }
  });
  new MutationObserver(renderLabels).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  new MutationObserver(() => {
    if (!user) { if (dialog.open) dialog.close(); body.replaceChildren(); notice = null; modalError = null; renderLabels(); }
  }).observe(element('accountArea'), { attributes: true, attributeFilter: ['hidden'] });
  renderLabels();
})();

// Return to the requested post form after a successful sign-in.
(() => {
  const next = new URLSearchParams(window.location.search).get('next');
  if (!['/community.html?compose=request', '/community.html?compose=offer'].includes(next)) return;
  let returning = false;
  function resume() {
    if (!returning && user && !busy && !checkingSession) {
      returning = true;
      window.location.replace(next);
    }
  }
  new MutationObserver(resume).observe(element('accountArea'), {
    attributes: true, attributeFilter: ['hidden'],
  });
  resume();
})();
