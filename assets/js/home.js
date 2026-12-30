(() => {
  const root = document.documentElement;
  const langBtn = document.querySelector("#lang-toggle");
  const toast = document.querySelector("#toast");
  let toastTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2200);
  }

  function applyLang(lang) {
    const target = lang === "zh" ? "zh" : "en";
    root.setAttribute("data-lang", target);
    root.setAttribute("lang", target === "zh" ? "zh-CN" : "en");
    if (langBtn) {
      langBtn.textContent = target === "zh" ? "EN" : "中文";
      langBtn.setAttribute(
        "aria-label",
        target === "zh" ? "Switch to English" : "切换为中文"
      );
    }
    try {
      localStorage.setItem("ouweiting_lang", target);
    } catch (_) {}
  }

  let initialLang = "en";
  try {
    const saved = localStorage.getItem("ouweiting_lang");
    if (saved === "zh" || saved === "en") initialLang = saved;
  } catch (_) {}
  applyLang(initialLang);

  if (langBtn) {
    langBtn.addEventListener("click", () => {
      const current = root.getAttribute("data-lang") === "zh" ? "zh" : "en";
      applyLang(current === "zh" ? "en" : "zh");
    });
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.getAttribute("data-copy") || "";
      const isZh = root.getAttribute("data-lang") === "zh";
      const label = isZh
        ? btn.getAttribute("data-label-zh") || "内容"
        : btn.getAttribute("data-label-en") || "Copied";
      const okMsg = isZh ? `已复制${label}：${value}` : `${label} copied: ${value}`;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(value)
          .then(() => showToast(okMsg))
          .catch(() => showToast(`${label}: ${value}`));
      } else {
        const ta = document.createElement("textarea");
        ta.value = value;
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand("copy");
          showToast(okMsg);
        } catch (_) {
          showToast(`${label}: ${value}`);
        }
        document.body.removeChild(ta);
      }
    });
  });
})();
