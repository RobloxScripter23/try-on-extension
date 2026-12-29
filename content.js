// Shows a subtle "Try On" pill when hovering over product-sized images.
(function () {
  const FITTING_ROOM_URL = "https://robloxscripter23.github.io/try-on-extension/";
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = "Try On";
  Object.assign(btn.style, {
    position: "fixed",
    zIndex: "2147483647",
    display: "none",
    padding: "6px 12px",
    borderRadius: "999px",
    border: "1px solid rgba(255,255,255,0.25)",
    background: "linear-gradient(135deg, #7c3aed, #ec4899)",
    color: "#fff",
    fontFamily: "system-ui, sans-serif",
    fontWeight: "700",
    fontSize: "12px",
    cursor: "pointer",
    boxShadow: "0 4px 14px rgba(0,0,0,0.4)"
  });
  document.documentElement.appendChild(btn);

  let currentImgUrl = "";
  let hideTimer = null;

  function scheduleHide() {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => { btn.style.display = "none"; }, 220);
  }

  btn.addEventListener("mouseenter", () => clearTimeout(hideTimer));
  btn.addEventListener("mouseleave", scheduleHide);
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    e.preventDefault();
    if (!currentImgUrl) return;
    window.open(`${FITTING_ROOM_URL}?item=${encodeURIComponent(currentImgUrl)}`, "_blank", "noopener");
  });

  document.addEventListener("mouseover", (e) => {
    const el = e.target;
    if (el === btn) {
      clearTimeout(hideTimer);
      return;
    }
    if (el && el.tagName === "IMG" && el.naturalWidth >= 180 && el.naturalHeight >= 180) {
      const src = el.currentSrc || el.src || "";
      if (!/^https?:\/\//i.test(src)) return;
      clearTimeout(hideTimer);
      const rect = el.getBoundingClientRect();
      currentImgUrl = src;
      btn.style.top = Math.max(8, rect.top + 10) + "px";
      btn.style.left = Math.max(8, rect.left + 10) + "px";
      btn.style.display = "block";
    }
  });

  document.addEventListener("mouseout", (e) => {
    if (e.target && e.target.tagName === "IMG") scheduleHide();
  });

  window.addEventListener("scroll", () => { btn.style.display = "none"; }, { passive: true });
})();
