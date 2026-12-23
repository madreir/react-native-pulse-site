const $ = (s) => document.querySelector(s);
const strings = document.body.dataset;
const remember = (k, v) => {
  try {
    localStorage.setItem("pulse." + k, v);
  } catch {}
};
document.querySelectorAll("[data-locale]").forEach((a) =>
  a.addEventListener("click", () => {
    remember("locale", a.dataset.locale);
    if (location.hash) a.hash = location.hash;
  }),
);
const locale = $(".locale");
document.addEventListener("click", (e) => {
  if (!locale.contains(e.target)) locale.open = false;
});
const storageTree = $("#tree-storage");
if (storageTree) {
  const { reveal, conceal } = storageTree.closest(".trees").dataset;
  const fields = Array.from(storageTree.querySelectorAll("[data-value]"));
  const format = storageTree.querySelector("[data-format]");
  const branches = storageTree.querySelectorAll("details");
  const originals = storageTree.querySelectorAll("[data-original]");
  const hidden = (field) => field.getAttribute("aria-pressed") === "false";
  const current = () =>
    fields.filter(
      (field) =>
        field.hasAttribute("data-original") === (format.value === "string"),
    );
  function display(field, shown) {
    field.setAttribute("aria-pressed", String(shown));
    field.title = shown ? conceal : reveal;
    field.querySelector("code").textContent = shown
      ? field.dataset.value
      : "********";
  }
  const mask = storageTree.querySelector("[data-mask]");
  const update = () => {
    const masked = current().every(hidden);
    mask.setAttribute("aria-pressed", String(masked));
    mask.textContent = masked ? mask.dataset.show : mask.dataset.hide;
  };
  format.addEventListener("change", () => {
    const raw = format.value === "string";
    const masked = fields.some(hidden);
    for (const branch of branches) branch.hidden = raw;
    for (const row of originals) row.hidden = !raw;
    fields.forEach((field) => display(field, !masked));
    update();
  });
  mask.addEventListener("click", () => {
    const show = mask.getAttribute("aria-pressed") === "true";
    fields.forEach((field) => display(field, show));
    update();
  });
  for (const field of fields) {
    field.addEventListener("click", () => {
      display(field, field.getAttribute("aria-pressed") !== "true");
      update();
    });
  }
}
for (const group of document.querySelectorAll(".switch")) {
  const tabs = group.querySelectorAll("button");
  tabs.forEach((b) =>
    b.addEventListener("click", () => {
      for (const item of tabs) {
        item.setAttribute("aria-pressed", String(item === b));
        document.getElementById(item.getAttribute("aria-controls")).hidden =
          item !== b;
      }
    }),
  );
}
const menu = $("#menu");
function show(open) {
  menu?.setAttribute("aria-expanded", String(open));
  $("#chapters")?.classList.toggle("open", open);
}
menu?.addEventListener("click", () =>
  show(menu.getAttribute("aria-expanded") !== "true"),
);
const theme = $("#theme");
if (theme) {
  theme.value = document.documentElement.dataset.theme || "auto";
  theme.onchange = () => {
    document.documentElement.dataset.theme = theme.value;
    remember("theme", theme.value);
  };
}
document.querySelectorAll("[data-copy]").forEach((btn) => {
  if (btn.tagName !== "BUTTON") return;
  btn.onclick = async () => {
    const code = btn.closest(".code").querySelector("code");
    try {
      await navigator.clipboard.writeText(code.textContent);
      btn.textContent = strings.done;
    } catch {
      const r = document.createRange();
      r.selectNodeContents(code);
      getSelection().removeAllRanges();
      getSelection().addRange(r);
      btn.textContent = strings.manual;
    }
    setTimeout(() => (btn.textContent = strings.copy), 1700);
  };
});
const modal = $("#find");
const input = $("#find input");
let index;
function results() {
  if (!index) return;
  const q = input.value.toLowerCase().trim().split(/\s+/);
  const list = $("#results");
  list.replaceChildren();
  const score = (item) =>
    q.reduce(
      (n, w) =>
        n +
        (item.title.toLowerCase().includes(w)
          ? 3
          : item.section.toLowerCase().includes(w)
            ? 2
            : 0),
      0,
    );
  const found = index
    .filter((s) =>
      q.every((word) =>
        (s.title + " " + s.section + " " + s.text).toLowerCase().includes(word),
      ),
    )
    .sort((a, b) => score(b) - score(a))
    .slice(0, 14);
  for (const s of found) {
    const a = document.createElement("a"),
      strong = document.createElement("strong");
    strong.textContent = s.title;
    a.append(strong, document.createTextNode(s.section));
    a.href = s.href;
    a.onclick = () => modal.close();
    list.append(a);
  }
  if (!found.length) list.textContent = strings.empty;
}
async function search() {
  show(false);
  modal.showModal();
  input.focus();
  input.select();
  try {
    index ??= await (await fetch(strings.index)).json();
    results();
  } catch {
    $("#results").textContent = strings.empty;
  }
}
$(".search")?.addEventListener("click", search);
input?.addEventListener("input", results);
modal?.addEventListener("click", (e) => {
  if (e.target === modal) modal.close();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    show(false);
    locale.open = false;
  }
  if (modal && (e.metaKey || e.ctrlKey) && e.code === "KeyK") {
    e.preventDefault();
    search();
  }
  if (modal?.open) {
    const anchors = [...document.querySelectorAll("#results a")];
    if (e.key === "Enter" && e.target === input) {
      e.preventDefault();
      anchors[0]?.click();
    }
    const i = anchors.indexOf(document.activeElement);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const next = e.key === "ArrowDown" ? i + 1 : i - 1;
      (anchors[next] || input).focus();
    }
  }
});
