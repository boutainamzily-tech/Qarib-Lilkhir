(() => {
  const get = id => document.getElementById(id);
  const arabic = () => document.documentElement.lang === "ar";
  const text = (en, ar) => arabic() ? ar : en;

  let hasPhoto = false;
  let uploading = false;
  let photoUrl = `/api/auth/avatar?v=${Date.now()}`;
  let requestNumber = 0;

  function message(en, ar) {
    const box = get("avatarMessage");
    if (box) box.textContent = text(en, ar);
  }

  function updateLabels() {
    const labels = {
      avatarEditorTitle: ["Profile picture", "الصورة الشخصية"],
      avatarFileLabel: [
        "Choose a photo or organization logo",
        "اختر صورتك أو شعار الجمعية أو المطعم"
      ],
      avatarHelp: [
        "JPG, PNG or WebP. Maximum original size: 5 MB.",
        "JPG أو PNG أو WebP. الحجم الأصلي الأقصى: 5 ميغابايت."
      ],
      removeAvatar: ["Remove picture", "حذف الصورة"]
    };

    for (const [id, values] of Object.entries(labels)) {
      if (get(id)) get(id).textContent = text(...values);
    }

    if (get("profilePhoto")) {
      get("profilePhoto").alt = text("Profile picture", "الصورة الشخصية");
    }
  }

  function paintPhotos() {
    const loggedIn =
      (get("accountArea") && !get("accountArea").hidden) ||
      (get("homeProfile") && !get("homeProfile").hidden);

    for (const id of ["headerAvatar", "homeAvatar"]) {
      const container = get(id);
      if (!container) continue;

      const oldImage = container.querySelector("img[data-profile-photo]");

         if (!hasPhoto || !loggedIn) {
        const initial = container.dataset.initial || "";

        if (oldImage) {
          container.replaceChildren(document.createTextNode(initial));
        } else if (initial && container.textContent !== initial) {
          container.textContent = initial;
        }

        continue;
      }

      if (oldImage?.getAttribute("src") === photoUrl) continue;

      const initial = container.textContent.trim();
      if (initial) container.dataset.initial = initial;

      const image = document.createElement("img");
      image.dataset.profilePhoto = "true";
      image.alt = "";
      image.src = photoUrl;
      image.style.cssText =
        "width:100%;height:100%;object-fit:cover;display:block;border-radius:50%";

      container.style.overflow = "hidden";
      container.replaceChildren(image);
    }

    const preview = get("profilePhoto");

    if (preview) {
      preview.hidden = !hasPhoto || !loggedIn;
      if (hasPhoto && loggedIn) {
        if (preview.getAttribute("src") !== photoUrl) {
          preview.src = photoUrl;
        }
      } else {
        preview.removeAttribute("src");
      }
    }

    if (get("removeAvatar")) {
      get("removeAvatar").hidden = !hasPhoto;
      get("removeAvatar").disabled = uploading;
    }

    if (get("avatarFile")) get("avatarFile").disabled = uploading;
  }

  async function refreshPhoto() {
    const number = ++requestNumber;

    try {
      const response = await fetch("/api/auth/me", {
        credentials: "same-origin",
        cache: "no-store"
      });

      if (!response.ok) throw new Error();
      const result = await response.json();
      if (number !== requestNumber) return;

      hasPhoto = Boolean(result.user?.hasAvatar);
      photoUrl = `/api/auth/avatar?v=${Date.now()}`;
      paintPhotos();
    } catch {
      // Leave the account controls usable if this check fails.
    }
  }

  async function prepareImage(file) {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      throw new Error("type");
    }

    if (file.size > 5 * 1024 * 1024) throw new Error("size");

    const url = URL.createObjectURL(file);

    try {
      const image = new Image();

      await new Promise((resolve, reject) => {
        image.onload = resolve;
        image.onerror = reject;
        image.src = url;
      });

      if (!image.naturalWidth || !image.naturalHeight) {
        throw new Error("image");
      }

      const canvas = document.createElement("canvas");
      canvas.width = 320;
      canvas.height = 320;

      const context = canvas.getContext("2d");
      if (!context) throw new Error("image");

      const side = Math.min(image.naturalWidth, image.naturalHeight);
      const x = (image.naturalWidth - side) / 2;
      const y = (image.naturalHeight - side) / 2;

      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, 320, 320);
      context.drawImage(image, x, y, side, side, 0, 0, 320, 320);

      const blob = await new Promise(resolve => {
        canvas.toBlob(resolve, "image/jpeg", 0.85);
      });

      if (!blob || blob.size > 512 * 1024) throw new Error("image");
      return blob;
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  get("avatarFile")?.addEventListener("change", async event => {
    const file = event.target.files[0];
    if (!file || uploading) return;

    uploading = true;
    paintPhotos();
    message("Uploading picture…", "جارٍ رفع الصورة…");

    try {
      const image = await prepareImage(file);

      const response = await fetch("/api/auth/avatar", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "image/jpeg" },
        body: image
      });

      if (!response.ok) {
        throw new Error(response.status === 429 ? "limit" : "upload");
      }

      await refreshPhoto();
      message("Picture saved.", "تم حفظ الصورة.");
    } catch (error) {
      if (error.message === "size") {
        message("Choose an image smaller than 5 MB.", "اختر صورة أصغر من 5 ميغابايت.");
      } else if (error.message === "type") {
        message("Choose a JPG, PNG or WebP image.", "اختر صورة JPG أو PNG أو WebP.");
      } else if (error.message === "limit") {
        message("Too many attempts. Try again later.", "محاولات كثيرة. حاول لاحقًا.");
      } else {
        message("Could not save this image. Try another image.", "تعذر حفظ الصورة. جرّب صورة أخرى.");
      }
    } finally {
      uploading = false;
      event.target.value = "";
      paintPhotos();
    }
  });

  get("removeAvatar")?.addEventListener("click", async () => {
    if (uploading) return;
    uploading = true;
    paintPhotos();

    try {
      const response = await fetch("/api/auth/avatar", {
        method: "DELETE",
        credentials: "same-origin"
      });

      if (!response.ok) throw new Error();

            requestNumber += 1;
      hasPhoto = false;
      paintPhotos();
      message("Picture removed.", "تم حذف الصورة.");
    } catch {
      message("Could not remove the picture.", "تعذر حذف الصورة.");
    } finally {
      uploading = false;
      paintPhotos();
    }
  });

  // Existing account scripts update the header after sign-in or language changes.
  for (const id of ["headerAvatar", "homeAvatar"]) {
    if (get(id)) {
      new MutationObserver(paintPhotos).observe(get(id), {
        childList: true
      });
    }
  }

  const accountArea = get("accountArea");
  if (accountArea) {
    new MutationObserver(() => {
      if (accountArea.hidden) {
        hasPhoto = false;
        paintPhotos();
      } else {
        refreshPhoto();
      }
    }).observe(accountArea, {
      attributes: true,
      attributeFilter: ["hidden"]
    });
  }

  new MutationObserver(updateLabels).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"]
  });

  window.addEventListener("pageshow", refreshPhoto);
  updateLabels();
})();