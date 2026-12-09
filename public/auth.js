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
       button.form.id === "registerForm"
  ? "createAccount"
  : button.form.id === "accountTypeForm"
    ? "saveAccountType"
    : "signIn"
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

    if (expired) {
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

      if (user?.id === ownerId) await load();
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