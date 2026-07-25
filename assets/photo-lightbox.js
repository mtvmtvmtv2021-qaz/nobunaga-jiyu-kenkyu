/*
  写真ライトボックス
  class="photo-zoom" が付いた img をクリックすると拡大表示
*/
(function () {
  const overlay = document.createElement("div");
  overlay.className = "photo-lightbox-overlay";
  overlay.innerHTML =
    "<button type=\"button\" class=\"photo-lightbox-close\" aria-label=\"閉じる\">×</button>" +
    "<img class=\"photo-lightbox-img\" alt=\"\">" +
    "<p class=\"photo-lightbox-caption\"></p>";
  document.body.appendChild(overlay);

  const lightboxImg = overlay.querySelector(".photo-lightbox-img");
  const lightboxCaption = overlay.querySelector(".photo-lightbox-caption");
  const closeBtn = overlay.querySelector(".photo-lightbox-close");

  function openLightbox(img) {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt || "";
    lightboxCaption.textContent = img.getAttribute("data-caption") || img.alt || "";
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    overlay.classList.remove("open");
    document.body.style.overflow = "";
    lightboxImg.src = "";
  }

  /* 後から追加される画像にも対応（イベント委譲） */
  document.addEventListener("click", function (event) {
    if (event.target.classList && event.target.classList.contains("photo-zoom")) {
      openLightbox(event.target);
    }
  });

  closeBtn.addEventListener("click", closeLightbox);

  overlay.addEventListener("click", function (event) {
    if (event.target === overlay) closeLightbox();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && overlay.classList.contains("open")) {
      closeLightbox();
    }
  });
})();
