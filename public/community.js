(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);

  const words = {
    en: {
      pageTitle: "Good starts nearby.",
      eyebrow: "THE QARIB COMMUNITY",
      intro: "Offer help, find support and volunteer in your community, during Ramadan and throughout the year.",
      home: "Home",
      account: "My account",
      publish: "Post an offer or request",
      browseTitle: "Explore your community",
      refresh: "Refresh",
      search: "Search",
      country: "Country",
      city: "City",
      kind: "Type",
      category: "Category",
      all: "All",
      offer: "Offer help",
      request: "Request help",
      food: "Food and meals",
      essentials: "Essential supplies",
      volunteering: "Volunteering",
      delivery: "Delivery",
      applyFilters: "Search",
      clearFilters: "Clear",
      emptyTitle: "No matching posts yet",
      emptyText: "Try another search or publish the first post in your area.",
      loadMore: "Load more",
      activityTitle: "My activity",
      activityIntro: "Your offers and requests.",
      publishTitle: "Share an offer or request",
      title: "Title",
      description: "Description",
      privacyHelp: "Do not include phone numbers or an exact home address.",
      area: "Neighbourhood or public area",
      quantity: "Quantity",
      unit: "Unit",
      meals: "Meals",
      baskets: "Baskets",
      items: "Items",
      volunteers: "Volunteers",
      deliveries: "Deliveries",
      audience: "Who is this for?",
      anyone: "Anyone",
      individual: "Individuals",
      charity: "Charities",
      availableFrom: "Available from",
      availableUntil: "Available until",
      timeHelp: "Choose dates and times in your local time zone.",
      handoff: "Collection or delivery",
      pickup: "Collect from a fixed location",
      owner_delivery: "I can deliver",
      volunteer_delivery: "A volunteer courier is needed",
      not_applicable: "Not applicable",
      foodDetails: "Ingredients, allergens and food instructions",
      publicConsent: "I understand that this post will be public.",
      publishSubmit: "Publish post",
      close: "Close",
      details: "View details",
      loading: "Loading…",
      saving: "Publishing…",
      signIn: "Please sign in before publishing a post.",
      unavailable: "The community service is not connected yet. We will connect it in the next step.",
      failed: "Something went wrong. Please try again.",
      published: "Your post has been published.",
      invalidDates: "The end time must be later than the start time and still in the future.",
      expired: "Expired",
      owner: "Posted by",
      remaining: "Available",
      noActivity: "You have not published any posts yet.",
      footer: "Qarib — Good starts nearby.",
      noscript: "Enable JavaScript to use the community.",
    },

    ar: {
      pageTitle: "الخير يبدأ بالقرب منك.",
      eyebrow: "مجتمع قريب للخير",
      intro: "قدّم المساعدة، واعثر على الدعم، وتطوّع في مجتمعك، في رمضان وطوال العام.",
      home: "الرئيسية",
      account: "حسابي",
      publish: "انشر عرضًا أو طلبًا",
      browseTitle: "اكتشف مجتمعك",
      refresh: "تحديث",
      search: "بحث",
      country: "الدولة",
      city: "المدينة",
      kind: "النوع",
      category: "الفئة",
      all: "الكل",
      offer: "عرض مساعدة",
      request: "طلب مساعدة",
      food: "الطعام والوجبات",
      essentials: "المستلزمات الأساسية",
      volunteering: "التطوع",
      delivery: "التوصيل",
      applyFilters: "بحث",
      clearFilters: "مسح",
      emptyTitle: "لا توجد إعلانات مطابقة حاليًا",
      emptyText: "جرّب بحثًا آخر، أو انشر أول إعلان في منطقتك.",
      loadMore: "عرض المزيد",
      activityTitle: "نشاطي",
      activityIntro: "عروض المساعدة والطلبات التي نشرتها.",
      publishTitle: "انشر عرض مساعدة أو طلبًا",
      title: "العنوان",
      description: "الوصف",
      privacyHelp: "لا تكتب أرقام الهواتف أو عنوان المنزل الدقيق.",
      area: "الحي أو المنطقة العامة",
      quantity: "العدد",
      unit: "الوحدة",
      meals: "وجبات",
      baskets: "سلال",
      items: "قطع",
      volunteers: "متطوعون",
      deliveries: "عمليات توصيل",
      audience: "لمن هذا الإعلان؟",
      anyone: "الجميع",
      individual: "الأفراد",
      charity: "الجمعيات",
      availableFrom: "متاح ابتداءً من",
      availableUntil: "متاح إلى",
      timeHelp: "اختر التاريخ والوقت حسب التوقيت المحلي لجهازك.",
      handoff: "الاستلام أو التوصيل",
      pickup: "الاستلام من مكان ثابت",
      owner_delivery: "أستطيع التوصيل",
      volunteer_delivery: "أحتاج إلى متطوع للتوصيل",
      not_applicable: "لا ينطبق",
      foodDetails: "المكونات ومسببات الحساسية وتعليمات الطعام",
      publicConsent: "أفهم أن هذا الإعلان سيكون ظاهرًا للعموم.",
      publishSubmit: "نشر الإعلان",
      close: "إغلاق",
      details: "عرض التفاصيل",
      loading: "جارٍ التحميل…",
      saving: "جارٍ النشر…",
      signIn: "يرجى تسجيل الدخول قبل نشر إعلان.",
      unavailable: "لم نربط خدمة المجتمع بعد. سنربطها في الخطوة القادمة.",
      failed: "حدث خطأ. يرجى المحاولة مجددًا.",
      published: "تم نشر إعلانك.",
      invalidDates: "يجب أن يكون وقت النهاية بعد وقت البداية، وألّا يكون قد مضى.",
      expired: "انتهت المدة",
      owner: "نشره",
      remaining: "المتاح",
      noActivity: "لم تنشر أي إعلان بعد.",
      footer: "قريب للخير — الخير يبدأ بالقرب منك.",
      noscript: "فعّل JavaScript لاستخدام صفحة المجتمع.",
    },
  };

  let language = "en";
  try {
    language = localStorage.getItem("qarib-language") === "ar"
      ? "ar"
      : "en";
  } catch {}

  let user = null;
  let listings = [];
  let nextCursor = null;
  let loading = false;
  let publishing = false;
  let loadVersion = 0;
  let pageMessage = null;
  let publishMessage = null;
  let selectedListing = null;

  const t = (key) => words[language][key] || words.en[key] || key;

  function showMessage(id, message) {
    const target = $(id);
    if (!target) return;
    target.textContent = message ? t(message.key) : "";
    target.dataset.kind = message?.kind || "";
  }

  function node(tag, text, className) {
    const item = document.createElement(tag);
    if (text !== undefined) item.textContent = text;
    if (className) item.className = className;
    return item;
  }

  async function api(path, data) {
    const response = await fetch(path, {
      method: data === undefined ? "GET" : "POST",
      credentials: "same-origin",
      cache: "no-store",
      headers: data === undefined
        ? {}
        : { "Content-Type": "application/json" },
      body: data === undefined ? undefined : JSON.stringify(data),
    });

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
      const error = new Error(result.error || "REQUEST_FAILED");
      error.status = response.status;
      throw error;
    }

    return result;
  }

  function errorKey(error) {
    if (Object.hasOwn(words.en, error.message)) return error.message;
    if (error.status === 401) return "signIn";
    if (error.status === 404) return "unavailable";
    return "failed";
  }

  function dateLabel(value) {
    const date = new Date(value);
    if (!Number.isFinite(date.getTime())) return "—";

    return new Intl.DateTimeFormat(
      language === "ar" ? "ar-MA" : "en-GB",
      { dateStyle: "medium", timeStyle: "short" },
    ).format(date);
  }

  function addMeta(parent, label, value) {
    if (value === undefined || value === null || value === "") return;
    parent.append(node("p", `${t(label)}: ${value}`));
  }

  function makeCard(listing) {
    const card = node("article", undefined, "listing-card");
    const top = node("div", undefined, "card-top");

    top.append(node(
      "span",
      t(listing.kind),
      listing.kind === "request" ? "badge request" : "badge",
    ));

    top.append(node("span", t(listing.category), "badge muted"));

    card.append(
      top,
      node("h3", listing.title),
      node("p", listing.description, "listing-description"),
    );

    const meta = node("div", undefined, "listing-meta");
    meta.append(node(
      "p",
      [listing.area, listing.city, listing.country]
        .filter(Boolean)
        .join(" · "),
    ));

    addMeta(meta, "availableUntil", dateLabel(listing.availableUntil));
    card.append(meta);

    const bottom = node("div", undefined, "card-bottom");
    const remaining = listing.remainingQuantity ?? listing.quantity;
    bottom.append(node(
      "span",
      `${t("remaining")}: ${remaining} ${t(listing.unit)}`,
      "quantity-label",
    ));

    const button = node("button", t("details"), "button secondary");
    button.type = "button";
    button.addEventListener("click", () => openDetails(listing));

    bottom.append(button);
    card.append(bottom);
    return card;
  }

  function renderListings() {
    $("listingGrid").replaceChildren(...listings.map(makeCard));
    $("emptyState").hidden =
      loading || listings.length > 0 || pageMessage?.kind === 'error';

    $("listingCount").textContent = loading
      ? t("loading")
      : `${listings.length} ${language === "ar" ? "إعلان" : "posts"}`;

    $("listingGrid").setAttribute("aria-busy", String(loading));
    $("refreshListings").disabled = loading;
    $("loadMore").hidden = !nextCursor;
    $("loadMore").disabled = loading;
  }

  function renderListingDetails(listing) {
    selectedListing = listing;
    $("listingDetailTitle").textContent = listing.title;

    const content = $("listingDetailContent");
    content.replaceChildren();

    content.append(node(
      "p",
      listing.description,
      "detail-description",
    ));

    const meta = node("div", undefined, "listing-meta");
    addMeta(meta, "kind", t(listing.kind));
    addMeta(meta, "category", t(listing.category));
    addMeta(meta, "country", listing.country);
    addMeta(meta, "city", listing.city);
    addMeta(meta, "area", listing.area);
    addMeta(meta, "owner", listing.ownerName);
    addMeta(meta, "audience", t(listing.audience));
    addMeta(meta, "handoff", t(listing.handoff));
    addMeta(meta, "availableFrom", dateLabel(listing.availableFrom));
    addMeta(meta, "availableUntil", dateLabel(listing.availableUntil));
    addMeta(
      meta,
      "remaining",
      `${listing.remainingQuantity ?? listing.quantity} ${t(listing.unit)}`,
    );

    content.append(meta);

    if (listing.category === "food" && listing.foodDetails) {
      content.append(
        node("h3", t("foodDetails")),
        node("p", listing.foodDetails, "detail-description"),
      );
    }

    $("listingDetailMessage").textContent = "";
    $("listingDetailActions").replaceChildren();

    if (!$("listingDialog").open) $("listingDialog").showModal();
  }
function fixTranslationKeys() {
  // Labels and buttons
  const labels = {
    searchInput: "search",
    filterCountry: "country",
    filterCity: "city",
    filterKind: "kind",
    filterCategory: "category",
    listingKind: "kind",
    listingTitle: "title",
    listingDescription: "description",
    listingCategory: "category",
    listingCountry: "country",
    listingCity: "city",
    listingArea: "area",
    listingQuantity: "quantity",
    listingUnit: "unit",
    listingAudience: "audience",
    availableFrom: "availableFrom",
    availableUntil: "availableUntil",
    listingHandoff: "handoff",
    foodDetails: "foodDetails",
  };

  for (const [id, key] of Object.entries(labels)) {
    const label = document.querySelector(`label[for="${id}"]`);
    if (label) label.dataset.i18n = key;
  }

  const buttons = {
    openPublish: "publish",
    refreshListings: "refresh",
    loadMore: "loadMore",
    accountLink: "account",
  };

  for (const [id, key] of Object.entries(buttons)) {
    if ($(id)) $(id).dataset.i18n = key;
  }

  // Translate choices without changing their stored values
  const choices = {
    filterKind: {
      "": "all",
      offer: "offer",
      request: "request",
    },
    filterCategory: {
      "": "all",
      food: "food",
      essentials: "essentials",
      volunteering: "volunteering",
      delivery: "delivery",
    },
    listingKind: {
      offer: "offer",
      request: "request",
    },
    listingCategory: {
      food: "food",
      essentials: "essentials",
      volunteering: "volunteering",
      delivery: "delivery",
    },
    listingUnit: {
      meals: "meals",
      baskets: "baskets",
      items: "items",
      volunteers: "volunteers",
      deliveries: "deliveries",
    },
    listingAudience: {
      anyone: "anyone",
      individual: "individual",
      charity: "charity",
    },
    listingHandoff: {
      pickup: "pickup",
      owner_delivery: "owner_delivery",
      volunteer_delivery: "volunteer_delivery",
      not_applicable: "not_applicable",
    },
  };

  for (const [id, values] of Object.entries(choices)) {
    const select = $(id);
    if (!select) continue;

    for (const option of select.options) {
      const key = values[option.value];
      if (key) option.dataset.i18n = key;
    }
  }

  // Match other existing English labels to their translation keys
  const aliases = {
    "Share what you can give, find support, or volunteer nearby. In Ramadan and throughout the year.": "intro",
    "Search": "search",
    "Listing type": "kind",
    "All types": "all",
    "All categories": "all",
    "Share an offer or a request": "publish",
    "Offer help, find support and volunteer nearby. In Ramadan and throughout the year.": "intro",
    "Charities": "charity",
    "Individuals": "individual",
    "The provider can deliver": "owner_delivery",
    "A volunteer courier is needed": "volunteer_delivery",
    "Not applicable": "not_applicable",
  };

  document.querySelectorAll("[data-i18n]").forEach((item) => {
    if (words.en[item.dataset.i18n] !== undefined) return;

    const originalText = item.textContent.replace(/\s+/g, ' ').trim();
    const matchingKey = aliases[originalText] ||
      Object.keys(words.en).find(
        (key) => words.en[key] === originalText,
      );

    if (matchingKey) item.dataset.i18n = matchingKey;
  });
}
  function applyLanguage() {
  fixTranslationKeys();

  document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.title = language === "ar"
      ? "المجتمع — قريب للخير"
      : "Community — Qarib";

    document.querySelectorAll("[data-i18n]").forEach((item) => {
      const key = item.dataset.i18n;
      if (words[language][key] !== undefined) item.textContent = t(key);
    });

    $("languageButton").textContent =
      language === "en" ? "العربية" : "English";

    $("closePublish").setAttribute("aria-label", t("close"));
    $("closeListing").setAttribute("aria-label", t("close"));
    $("publishSubmit").textContent =
      t(publishing ? "saving" : "publishSubmit");

    showMessage("pageMessage", pageMessage);
    showMessage("publishMessage", publishMessage);
    renderListings();

    if ($("listingDialog").open && selectedListing) {
      openDetails(selectedListing);
    }
  }

  function filters() {
    const values = new FormData($("filterForm"));
    const params = new URLSearchParams();

    for (const key of ["search", "country", "city", "kind", "category"]) {
      const value = String(values.get(key) || "").trim();
      if (value) params.set(key, value);
    }

    return params;
  }

  async function loadListings(append = false) {
    if (append && (loading || !nextCursor)) return;

    const version = ++loadVersion;
    const params = filters();
    if (append) params.set("cursor", nextCursor);

    loading = true;
    pageMessage = null;
    showMessage("pageMessage", null);
    renderListings();

    try {
      const result = await api(`/api/listings?${params}`);

      if (version !== loadVersion) return;
      if (!Array.isArray(result.listings)) throw new Error("INVALID_DATA");

      listings = append
        ? [...listings, ...result.listings]
        : result.listings;

      nextCursor = result.nextCursor || null;
    } catch (error) {
      if (version !== loadVersion) return;

      if (!append) listings = [];
      nextCursor = null;
      pageMessage = { key: errorKey(error), kind: "error" };
    } finally {
      if (version === loadVersion) {
        loading = false;
        showMessage("pageMessage", pageMessage);
        renderListings();
      }
    }
  }

  // Request translations
  Object.assign(words.en, {
    signIn: "Please sign in to publish or respond to a post.",
    unavailable: "This service could not be reached. Refresh and try again.",
    requestsTitle: "Requests and responses",
    noRequests: "No requests yet.",
    incoming: "Incoming request",
    outgoing: "My response",
    fromPerson: "From",
    pending: "Awaiting approval",
    accepted: "Accepted",
    declined: "Declined",
    cancelled: "Cancelled",
    completed: "Receipt confirmed",
    acceptRequest: "Accept",
    declineRequest: "Decline",
    cancelRequest: "Cancel my response",
    completeRequest: "Confirm I received the help",
    requestOffer: "Request this help",
    respondToNeed: "Offer to help",
    requestQuantity: "Quantity",
    requestMessage: "Message to the owner — optional",
    requestPrivacy: "Do not include passwords or an exact home address.",
    sendRequest: "Send response",
    requestSent: "Your response was sent. Wait for the owner's approval.",
    requestUpdated: "The response has been updated.",
    working: "Saving…",
    ownListing: "This is your post. Incoming responses appear below.",
    unavailableQuantity: "There is no remaining quantity available.",
    audienceBlocked: "This post is for a different account type.",
    requestExists: "You already have a pending or accepted response.",
    quantityChanged: "The available quantity has changed. Refresh and try again.",
    stateChanged: "This response has already changed. Refresh to see its status.",
    notAllowed: "Your account cannot perform this action.",
    rateLimited: "Too many attempts. Please wait before trying again.",
    invalidQuantity: "Enter a whole number within the available quantity.",
    requestMissing: "This post or response could not be found.",
    requestsFailed: "Responses could not be loaded. Please try again.",
    retry: "Try again",
    confirmReceipt: "Confirm only if you have actually received the help. Continue?",
  });

  Object.assign(words.ar, {
    signIn: "يرجى تسجيل الدخول لنشر إعلان أو الرد عليه.",
    unavailable: "تعذّر الاتصال بالخدمة. حدّث الصفحة وحاول مجددًا.",
    requestsTitle: "الطلبات والردود",
    noRequests: "لا توجد طلبات بعد.",
    incoming: "طلب وارد",
    outgoing: "ردّي على الإعلان",
    fromPerson: "من",
    pending: "بانتظار الموافقة",
    accepted: "مقبول",
    declined: "مرفوض",
    cancelled: "ملغى",
    completed: "تم تأكيد الاستلام",
    acceptRequest: "قبول",
    declineRequest: "رفض",
    cancelRequest: "إلغاء ردّي",
    completeRequest: "تأكيد استلامي للمساعدة",
    requestOffer: "طلب الاستفادة",
    respondToNeed: "عرض تقديم المساعدة",
    requestQuantity: "العدد",
    requestMessage: "رسالة لصاحب الإعلان — اختيارية",
    requestPrivacy: "لا تكتب كلمات المرور أو عنوان المنزل الدقيق.",
    sendRequest: "إرسال الرد",
    requestSent: "تم إرسال ردّك. انتظر موافقة صاحب الإعلان.",
    requestUpdated: "تم تحديث الرد.",
    working: "جارٍ الحفظ…",
    ownListing: "هذا إعلانك. تظهر الردود الواردة أدناه.",
    unavailableQuantity: "لم تعد هناك كمية متاحة.",
    audienceBlocked: "هذا الإعلان موجّه إلى نوع حساب مختلف.",
    requestExists: "لديك بالفعل ردّ قيد الانتظار أو مقبول.",
    quantityChanged: "تغيّر العدد المتاح. حدّث الصفحة وحاول مجددًا.",
    stateChanged: "تغيّرت حالة هذا الرد. حدّث البيانات لعرض حالته.",
    notAllowed: "لا يملك حسابك صلاحية تنفيذ هذا الإجراء.",
    rateLimited: "محاولات كثيرة. انتظر قليلًا قبل إعادة المحاولة.",
    invalidQuantity: "أدخل عددًا صحيحًا ضمن الكمية المتاحة.",
    requestMissing: "لم يتم العثور على الإعلان أو الرد.",
    requestsFailed: "تعذّر تحميل الردود. حاول مجددًا.",
    retry: "إعادة المحاولة",
    confirmReceipt: "أكّد فقط إذا كنت قد استلمت المساعدة فعليًا. هل تريد المتابعة؟",
  });


  Object.assign(words.en, {
    ownListing: 'This is your post. Manage it and its responses in My account.',
    goAccount: 'Manage my activity',
    titleTooShort: 'Write a title of 5 to 120 characters.',
    descriptionTooShort: 'Write a description of 15 to 2000 characters.',
    requiredLocation: 'Enter both the country and city.',
    publicConsentRequired: 'Confirm that you understand this post will be public.',
    invalidForm: 'Check the required fields before publishing.',
    INVALID_LISTING: 'Check the title (5–120 characters), description (15–2000), location and selected options.',
    INVALID_DATES: 'The end time must be after the start time and in the future.',
    INVALID_QUANTITY: 'Enter a whole number between 1 and 10000.',
    INVALID_MESSAGE: 'Your message must not exceed 1000 characters.',
    INVALID_FILTER: 'Check the search filters. Text fields must not exceed 100 characters.',
    LISTING_CLOSED: 'This post has been closed. Refresh to see available posts.',
    DELIVERY_NOT_DELIVERED: 'Wait for the courier to confirm arrival. Follow delivery in My account.',
    DELIVERY_ALREADY_STARTED: 'The courier already collected the help; this request cannot be cancelled.',
    TOO_MANY_ATTEMPTS: 'Too many attempts. Please wait 15 minutes before trying again.',
    ORIGIN_NOT_ALLOWED: 'Open the site using its official address, then try again.',
    ORIGIN_REQUIRED: 'The request could not be verified. Refresh the page and try again.',
    REQUEST_TOO_LARGE: 'The submitted information is too large. Shorten the text.',
    SERVER_ERROR: 'The server could not complete this request. Please try again.',
    closed: 'Closed', sessionFailed: 'Your session could not be checked. Refresh before continuing.',
  });
  Object.assign(words.ar, {
    ownListing: 'هذا إعلانك. يمكنك إدارته ومتابعة الردود من حسابك.',
    goAccount: 'إدارة نشاطي من حسابي',
    titleTooShort: 'اكتب عنوانًا من 5 إلى 120 حرفًا.',
    descriptionTooShort: 'اكتب وصفًا من 15 إلى 2000 حرف.',
    requiredLocation: 'أدخل الدولة والمدينة معًا.',
    publicConsentRequired: 'أكّد فهمك أن الإعلان سيكون ظاهرًا للعموم.',
    invalidForm: 'تحقق من الحقول المطلوبة قبل النشر.',
    INVALID_LISTING: 'تحقق من العنوان (5–120 حرفًا)، والوصف (15–2000)، والموقع والاختيارات.',
    INVALID_DATES: 'يجب أن يكون وقت النهاية بعد البداية وفي المستقبل.',
    INVALID_QUANTITY: 'أدخل عددًا صحيحًا بين 1 و10000.',
    INVALID_MESSAGE: 'يجب ألا تتجاوز الرسالة 1000 حرف.',
    INVALID_FILTER: 'تحقق من مرشحات البحث. يجب ألا تتجاوز الحقول النصية 100 حرف.',
    LISTING_CLOSED: 'أُغلق هذا الإعلان. حدّث الصفحة لعرض الإعلانات المتاحة.',
    DELIVERY_NOT_DELIVERED: 'انتظر تأكيد الموصّل الوصول. تابع التوصيل من حسابك.',
    DELIVERY_ALREADY_STARTED: 'أخذ الموصّل المساعدة بالفعل؛ لا يمكن إلغاء هذا الطلب.',
    TOO_MANY_ATTEMPTS: 'محاولات كثيرة. انتظر 15 دقيقة قبل إعادة المحاولة.',
    ORIGIN_NOT_ALLOWED: 'افتح الموقع باستعمال عنوانه الرسمي، ثم حاول مجددًا.',
    ORIGIN_REQUIRED: 'تعذّر التحقق من الطلب. حدّث الصفحة وحاول مجددًا.',
    REQUEST_TOO_LARGE: 'حجم المعلومات المرسلة كبير. اختصر النصوص.',
    SERVER_ERROR: 'تعذّر على السيرفر إتمام الطلب. حاول مجددًا.',
    closed: 'مغلق', sessionFailed: 'تعذّر التحقق من جلسة الدخول. حدّث الصفحة قبل المتابعة.',
  });

  let detailVersion = 0;
  let requestBusy = false;

  function requestErrorKey(error) {
    const codes = {
      REQUEST_ALREADY_EXISTS: "requestExists",
      NOT_ENOUGH_AVAILABLE: "quantityChanged",
      REQUEST_STATE_CHANGED: "stateChanged",
      OWN_LISTING: "ownListing",
      LISTING_EXPIRED: "expired",
      AUDIENCE_NOT_ALLOWED: "audienceBlocked",
      INVALID_QUANTITY: "invalidQuantity",
      NOT_ALLOWED: "notAllowed",
      TOO_MANY_ATTEMPTS: "rateLimited",
      LISTING_NOT_FOUND: "requestMissing",
      REQUEST_NOT_FOUND: "requestMissing",
    };

    return codes[error.message] || errorKey(error);
  }

  function requestCard(request) {
    const card = node("article", undefined, "activity-card");

    card.append(
      node("h3", request.listingTitle),
      node(
        "p",
        t(request.ownerId === user?.id ? "incoming" : "outgoing"),
      ),
      node("span", t(request.status), "badge"),
    );

    addMeta(card, "owner", request.ownerName);
    addMeta(card, "fromPerson", request.requesterName);
    addMeta(
      card,
      "quantity",
      `${request.quantity} ${t(request.unit)}`,
    );

    if (request.message) {
      card.append(node("p", request.message, "detail-description"));
    }

    const actions = node("div", undefined, "activity-actions");

    const choices = [
      ["accept", "acceptRequest", request.canReview],
      ["decline", "declineRequest", request.canReview],
      ["cancel", "cancelRequest", request.canCancel],
      ["complete", "completeRequest", request.canComplete],
    ];

    for (const [action, label, allowed] of choices) {
      if (!allowed) continue;

      const button = node("button", t(label), "button secondary");
      button.type = "button";
      button.dataset.requestAction = "true";
      button.disabled = requestBusy;

      button.addEventListener("click", () => {
        if (
          action === "complete" &&
          !window.confirm(t("confirmReceipt"))
        ) {
          return;
        }

        changeRequest(action, request, card);
      });

      actions.append(button);
    }

    card.append(actions);
    return card;
  }

  function setRequestBusy(value) {
    requestBusy = value;

    document.querySelectorAll("[data-request-action]").forEach(
      (button) => {
        button.disabled = value;
      },
    );
  }

  async function changeRequest(action, request, card) {
    if (requestBusy) return;

    const message = node("p", t("working"), "message");
    message.setAttribute("role", "status");
    card.append(message);
    setRequestBusy(true);

    try {
      await api("/api/requests", {
        action,
        requestId: request.id,
      });

      // Keep an open detail view's quantity consistent.
      if (selectedListing?.id === request.listingId) {
        const current = selectedListing.remainingQuantity ??
          selectedListing.quantity;

        if (action === "accept") {
          selectedListing.remainingQuantity =
            Math.max(0, current - request.quantity);
        } else if (
          action === "cancel" &&
          request.status === "accepted"
        ) {
          selectedListing.remainingQuantity =
            Math.min(selectedListing.quantity, current + request.quantity);
        }
      }

      setRequestBusy(false);
      await refreshRequestViews("requestUpdated");
    } catch (error) {
      message.textContent = t(requestErrorKey(error));
      message.dataset.kind = "error";
    } finally {
      setRequestBusy(false);
    }
  }

  async function refreshRequestViews(successKey) {
    await Promise.all([loadListings(), loadActivity()]);

    if ($("listingDialog").open && selectedListing) {
      const updated = listings.find(
        (item) => item.id === selectedListing.id,
      );

      await openDetails(updated || selectedListing);

      showMessage("listingDetailMessage", {
        key: successKey,
        kind: "success",
      });
    }
  }

  async function openDetails(listing) {
    const version = ++detailVersion;

    renderListingDetails(listing);
    const actions = $("listingDetailActions");

    if (!user) {
      actions.append(node("p", t("signIn")));

      const link = node("a", t("account"), "button secondary");
      link.href = "/auth.html";
      actions.append(link);
      return;
    }

    if (listing.ownerId === user.id) {
      actions.append(node('p', t('ownListing')));
      const link = node('a', t('goAccount'), 'button secondary');
      link.href = '/auth.html';
      actions.append(link);
      return;
    }

    actions.append(node("p", t("loading")));

    try {
      const result = await api(
        `/api/requests?listingId=${encodeURIComponent(listing.id)}`,
      );

      if (
        version !== detailVersion ||
        !$("listingDialog").open
      ) {
        return;
      }

      if (!Array.isArray(result.requests)) {
        throw new Error("INVALID_DATA");
      }

      actions.replaceChildren();
      const requests = result.requests;

      if (listing.ownerId === user.id) {
        actions.append(node("p", t("ownListing")));
      } else {
        const active = requests.some(
          (item) => ["pending", "accepted"].includes(item.status),
        );

        const remaining = listing.remainingQuantity ?? listing.quantity;
        const expired = Date.parse(listing.availableUntil) <= Date.now();
        const eligible = listing.audience === "anyone" ||
          listing.audience === user.accountType;

        if (active) {
          actions.append(node("p", t("requestExists")));
        } else if (listing.closed) {
          actions.append(node('p', t('closed')));
        } else if (expired) {
          actions.append(node("p", t("expired")));
        } else if (!eligible) {
          actions.append(node("p", t("audienceBlocked")));
        } else if (remaining < 1) {
          actions.append(node("p", t("unavailableQuantity")));
        } else {
          actions.append(makeResponseForm(listing, remaining));
        }
      }

      actions.append(node("h3", t("requestsTitle")));

      if (requests.length) {
        actions.append(...requests.map(requestCard));
      } else {
        actions.append(node("p", t("noRequests")));
      }
    } catch (error) {
      if (version !== detailVersion || !$("listingDialog").open) return;

      actions.replaceChildren(
        node("p", t(requestErrorKey(error))),
      );

      const retry = node("button", t("retry"), "button secondary");
      retry.type = "button";
      retry.addEventListener("click", () => openDetails(listing));
      actions.append(retry);
    }
  }

  function makeResponseForm(listing, remaining) {
    const form = node("form");
    form.append(node(
      "h3",
      t(listing.kind === "offer" ? "requestOffer" : "respondToNeed"),
    ));

    const quantityLabel = node("label", t("requestQuantity"));
    const quantity = node("input");
    quantity.type = "number";
    quantity.min = "1";
    quantity.max = String(remaining);
    quantity.step = "1";
    quantity.value = "1";
    quantity.required = true;
    quantityLabel.append(quantity);

    const messageLabel = node("label", t("requestMessage"));
    const message = node("textarea");
    message.maxLength = 1000;
    message.rows = 3;
    messageLabel.append(message);

    const submit = node("button", t("sendRequest"), "button primary");
    submit.type = "submit";
    submit.dataset.requestAction = "true";
    submit.disabled = requestBusy;

    const status = node("p", "", "message");
    status.setAttribute("role", "status");

    form.append(
      quantityLabel,
      messageLabel,
      node("p", t("requestPrivacy"), "field-help"),
      submit,
      status,
    );

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (requestBusy || !form.reportValidity()) return;

      const count = Number(quantity.value);

      if (!Number.isInteger(count) || count < 1 || count > remaining) {
        status.textContent = t("invalidQuantity");
        status.dataset.kind = "error";
        return;
      }

      setRequestBusy(true);
      quantity.disabled = true;
      message.disabled = true;
      submit.textContent = t("working");
      status.textContent = "";

      try {
        await api("/api/requests", {
          action: "create",
          listingId: listing.id,
          quantity: count,
          message: message.value.trim(),
        });

        setRequestBusy(false);
        await refreshRequestViews("requestSent");
      } catch (error) {
        status.textContent = t(requestErrorKey(error));
        status.dataset.kind = "error";
      } finally {
        setRequestBusy(false);
        quantity.disabled = false;
        message.disabled = false;
        submit.textContent = t("sendRequest");
      }
    });

    return form;
  }

  async function loadActivity() {
    const section = $('myActivity');
    if (section) section.hidden = true;
    $('activityList')?.replaceChildren();
  }

  function updateFoodFields() {
    $("foodFields").hidden = $("listingCategory").value !== "food";
  }

  $("languageButton").addEventListener("click", () => {
    language = language === "en" ? "ar" : "en";
    try {
      localStorage.setItem("qarib-language", language);
    } catch {}
    applyLanguage();
    loadActivity();
  });

  $("openPublish").addEventListener("click", async () => {
    try {
      const result = await api("/api/auth/me");
      user = result.user || null;

      if (!user) {
        pageMessage = { key: "signIn", kind: "error" };
        showMessage("pageMessage", pageMessage);
        $("accountLink")?.focus();
        return;
      }

      if (!$("listingCountry").value) {
        $("listingCountry").value = user.country || "";
      }

      if (!$("listingCity").value) {
        $("listingCity").value = user.city || "";
      }

      publishMessage = null;
      showMessage("publishMessage", null);
      updateFoodFields();
      $("publishDialog").showModal();
    } catch (error) {
      pageMessage = { key: errorKey(error), kind: "error" };
      showMessage("pageMessage", pageMessage);
    }
  });

  $("closePublish").addEventListener("click", () => {
    if (!publishing) $("publishDialog").close();
  });

  $("publishDialog").addEventListener("cancel", (event) => {
    if (publishing) event.preventDefault();
  });

  $("closeListing").addEventListener("click", () => {
    $("listingDialog").close();
  });

  $("listingCategory").addEventListener("change", updateFoodFields);

  $("filterForm").addEventListener("submit", (event) => {
    event.preventDefault();
    loadListings();
  });

  $("filterForm").addEventListener("reset", () => {
    setTimeout(() => loadListings(), 0);
  });

  $("refreshListings").addEventListener("click", () => loadListings());
  $("loadMore").addEventListener("click", () => loadListings(true));

  $("publishForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    if (publishing) return;

    const form = $('publishForm');
    const data = new FormData(form);
    const checks = [
      ['title', 'listingTitle', 5, 120, 'titleTooShort'],
      ['description', 'listingDescription', 15, 2000, 'descriptionTooShort'],
      ['country', 'listingCountry', 1, 100, 'requiredLocation'],
      ['city', 'listingCity', 1, 100, 'requiredLocation'],
    ];
    for (const [name, id, minimum, maximum, key] of checks) {
      const value = String(data.get(name) || '').trim();
      if (value.length < minimum || value.length > maximum) {
        publishMessage = { key, kind: 'error' };
        showMessage('publishMessage', publishMessage);
        $(id).focus();
        return;
      }
    }
    const quantity = Number(data.get('quantity'));
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10000) {
      publishMessage = { key: 'INVALID_QUANTITY', kind: 'error' };
      showMessage('publishMessage', publishMessage);
      $('listingQuantity').focus();
      return;
    }
    if (!$('publicConsent').checked) {
      publishMessage = { key: 'publicConsentRequired', kind: 'error' };
      showMessage('publishMessage', publishMessage);
      $('publicConsent').focus();
      return;
    }
    if (!form.checkValidity()) {
      publishMessage = { key: 'invalidForm', kind: 'error' };
      showMessage('publishMessage', publishMessage);
      form.querySelector(':invalid')?.focus();
      return;
    }
    const from = new Date(String(data.get("availableFrom") || ""));
    const until = new Date(String(data.get("availableUntil") || ""));

    if (
      !Number.isFinite(from.getTime()) ||
      !Number.isFinite(until.getTime()) ||
      until <= from ||
      until.getTime() <= Date.now()
    ) {
      publishMessage = { key: "invalidDates", kind: "error" };
      showMessage("publishMessage", publishMessage);
      return;
    }

    const payload = {};

    for (const key of [
      "kind", "title", "description", "category", "country",
      "city", "area", "unit", "audience", "handoff",
    ]) {
      payload[key] = String(data.get(key) || "").trim();
    }

    payload.quantity = Number(data.get("quantity"));
    payload.availableFrom = from.toISOString();
    payload.availableUntil = until.toISOString();
    payload.foodDetails = payload.category === "food"
      ? String(data.get("foodDetails") || "").trim()
      : "";

    publishing = true;
    publishMessage = null;
    showMessage("publishMessage", null);
    $("publishSubmit").disabled = true;
    $("closePublish").disabled = true;
    $("publishSubmit").textContent = t("saving");

    try {
      await api("/api/listings", payload);
      $("publishForm").reset();
      updateFoodFields();
      $("publishDialog").close();

      await loadListings();
      await loadActivity();

      if (!pageMessage) {
        pageMessage = { key: "published", kind: "success" };
        showMessage("pageMessage", pageMessage);
      }
    } catch (error) {
      publishMessage = { key: errorKey(error), kind: "error" };
      showMessage("publishMessage", publishMessage);
    } finally {
      publishing = false;
      $("publishSubmit").disabled = false;
      $("closePublish").disabled = false;
      $("publishSubmit").textContent = t("publishSubmit");
    }
  });

  async function initialize() {
    $('publishForm').noValidate = true;
    const entry = new URLSearchParams(window.location.search);
    const filterIds = { search: 'searchInput', country: 'filterCountry', city: 'filterCity',
      kind: 'filterKind', category: 'filterCategory' };
    for (const [key, id] of Object.entries(filterIds)) {
      const value = entry.get(key);
      if (value !== null) $(id).value = value;
    }
    applyLanguage();
    updateFoodFields();

    try {
      const result = await api("/api/auth/me");
      user = result.user || null;
    } catch {
      user = null;
    }

    const compose = entry.get('compose');
    if (compose === 'offer' || compose === 'request') {
      if (!user) {
        const next = '/community.html?compose=' + compose;
        window.location.assign('/auth.html?' + new URLSearchParams({ next }));
        return;
      }
      $('listingKind').value = compose;
      entry.delete('compose');
      window.history.replaceState(null, '', window.location.pathname +
        (entry.toString() ? '?' + entry : ''));
      $('openPublish').click();
    }
    await Promise.all([loadListings(), loadActivity()]);
  }

  initialize();
})();