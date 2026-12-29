// Adds a subtle "Try On" badge on hover over large product images.
(function () {
  const btn = document.createElement("button");
  btn.textContent = "Try On";
  Object.assign(btn.style, {
    position: "fixed",
    zIndex: "2147483647",
    display: "none",
    padding: "6px 12px",
    borderRadius: "999px",
    border: "none",
    background: "#7c3aed",
    color: "#fff",
    fontWeight: "700",
    fontSize: "12px",
    cursor: "pointer",
    boxShadow: "0 4px 12px rgba(0,0,0,0.35)"
  });
  document.body.appendChild(btn);

  let currentImgUrl = "";

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    e.preventDefault();
    if (!currentImgUrl) return;
    const url = "https://robloxscripter23.github.io/try-on-extension/?item=" + encodeURIComponent(currentImgUrl);
    window.open(url, "_blank", "noopener");
  });

  document.addEventListener("mouseover", (e) => {
    const el = e.target;
    if (el && el.tagName === "IMG" && el.naturalWidth >= 180 && el.naturalHeight >= 180) {
      const rect = el.getBoundingClientRect();
      currentImgUrl = el.currentSrc || el.src;
      btn.style.top = Math.max(8, rect.top + 8) + "px";
      btn.style.left = Math.max(8, rect.left + 8) + "px";
      btn.style.display = "block";
    }
  });
})();
