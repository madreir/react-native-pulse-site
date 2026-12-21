try {
  const theme = localStorage.getItem("pulse.theme");
  if (["light", "dark"].includes(theme))
    document.documentElement.dataset.theme = theme;
  if (location.pathname === "/") {
    const preferred =
      localStorage.getItem("pulse.locale") ||
      navigator.languages
        .map((x) => x.split("-")[0])
        .find((x) => ["en", "ru", "de"].includes(x));
    if (preferred === "ru" || preferred === "de")
      location.replace("/" + preferred + "/" + location.search + location.hash);
  }
} catch {}
