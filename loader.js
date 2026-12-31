(function () {
  const loader = document.getElementById("siteLoader");
  if (!loader) return;

  function hideLoader() {
    loader.classList.add("loader-hidden");

    window.setTimeout(function () {
      loader.remove();
    }, 650);
  }

  if (document.readyState === "complete") {
    window.setTimeout(hideLoader, 1500);
  } else {
    window.addEventListener("load", function () {
      window.setTimeout(hideLoader, 1500);
    }, { once: true });
  }

  // مهلة احتياطية حتى لا تبقى شاشة التحميل عالقة
  window.setTimeout(hideLoader, 8000);
})();
