export const languages = { en: "English", ru: "Русский", de: "Deutsch" };
export const tr = (en, ru, de) => ({ en, ru, de });
export const labels = {
  skip: tr("Skip to content", "К содержанию", "Zum Inhalt"),
  docs: tr("Docs", "Документация", "Dokumentation"),
  about: tr("Overview", "О продукте", "Überblick"),
  features: tr("Features", "Возможности", "Funktionen"),
  privacy: tr("Privacy", "Приватность", "Datenschutz"),
  theme: tr("Theme", "Тема", "Design"),
  language: tr("Language", "Язык", "Sprache"),
  auto: tr("System", "Авто", "System"),
  dark: tr("Dark", "Тёмная", "Dunkel"),
  light: tr("Light", "Светлая", "Hell"),
  top: tr(
    "Desktop inspector for React Native",
    "Десктопный инспектор React Native",
    "Desktop-Inspektor für React Native",
  ),
  headline: tr(
    "Debug React Native in one place",
    "Отладка React Native в одном окне",
    "React Native in einem Fenster debuggen",
  ),
  intro: tr(
    "Pause Hermes, inspect requests and see why components re-render. Rust processes traces locally so you can follow what happens as you use your app.",
    "Ставьте точки останова в Hermes, изучайте запросы и находите причины ререндеров. Rust обрабатывает события локально, пока вы работаете с приложением.",
    "Setze Haltepunkte in Hermes, prüfe Anfragen und finde die Ursachen für neue Renderings. Rust verarbeitet die Ereignisse lokal, während du die App nutzt.",
  ),
  cta: tr("Quick start", "Быстрый старт", "Schnellstart"),
  download: tr("Download Pulse RN", "Скачать Pulse RN", "Pulse RN laden"),
  connect: tr("Connect an app", "Подключить приложение", "App verbinden"),
  note: tr(
    "Dedicated window. Standalone CLI. Data stays on your computer.",
    "Своё окно и отдельный CLI. Данные остаются на компьютере.",
    "Eigenes Fenster und separate CLI. Die Daten bleiben auf deinem Rechner.",
  ),
  demo: tr("Example session", "Пример сессии", "Beispielsitzung"),
  average: tr("Average", "Среднее", "Mittelwert"),
  result: tr("Read a session", "Обзор сессии", "Sitzung auswerten"),
  memory: tr("Memory", "Память", "Speicher"),
  screens: tr("Screens", "Экраны", "Ansichten"),
  start: tr("Startup", "Запуск", "Startzeit"),
  ms: tr("ms", "мс", "ms"),
  next: tr("Next", "Далее", "Weiter"),
  prev: tr("Previous", "Назад", "Zurück"),
  copy: tr("Copy", "Копировать", "Kopieren"),
  copied: tr("Copied", "Скопировано", "Kopiert"),
  manually: tr(
    "Select and copy",
    "Выделите и скопируйте",
    "Markieren und kopieren",
  ),
  search: tr(
    "Search the docs",
    "Поиск по документации",
    "Dokumentation durchsuchen",
  ),
  empty: tr(
    "No results. Try a method name.",
    "Ничего не найдено. Попробуйте имя метода.",
    "Keine Treffer. Versuche einen Methodennamen.",
  ),
  close: tr("Close", "Закрыть", "Schließen"),
  menu: tr("Menu", "Разделы", "Menü"),
  toc: tr("On this page", "На этой странице", "Auf dieser Seite"),
  more: tr("See also", "По теме", "Siehe auch"),
  g0: tr("Getting started", "Начало работы", "Erste Schritte"),
  g1: tr("Inspect your app", "Диагностика", "Diagnose"),
  g2: tr("Developer tools", "Разработчикам", "Entwicklerwerkzeuge"),
  ai: tr("For AI assistants", "Для ИИ-агентов", "Für KI-Assistenten"),
  full: tr(
    "All guides in one file",
    "Все статьи одним файлом",
    "Alle Anleitungen in einer Datei",
  ),
  title2: tr(
    "Two libraries, one history",
    "Две библиотеки в одной истории",
    "Zwei Bibliotheken, ein Verlauf",
  ),
  text2: tr(
    "Give each store a name. Filter reads and writes by library and jump to the exact moment in the timeline.",
    "Задайте имя каждому хранилищу. Отфильтруйте чтения и записи по библиотеке и откройте нужный момент на шкале событий.",
    "Benenne jeden Speicher. Filtere Lese- und Schreibvorgänge nach Bibliothek und öffne den passenden Moment in der Zeitleiste.",
  ),
  example: tr("Show example", "Смотреть пример", "Beispiel ansehen"),
  bundled: tr(
    "Tauri 2 desktop app and CLI. Requires macOS 12+, WebView2 on Windows or WebKitGTK 4.1 on Linux. Mac builds are not notarized. Checksums are on GitHub.",
    "Приложение на Tauri 2 и CLI. Нужны macOS 12+, WebView2 на Windows или WebKitGTK 4.1 на Linux. Сборки для Mac без нотариализации. Контрольные суммы на GitHub.",
    "Desktop-App mit Tauri 2 und CLI. Benötigt macOS 12+, WebView2 unter Windows oder WebKitGTK 4.1 unter Linux. Mac-Builds sind nicht notarisiert. Prüfsummen auf GitHub.",
  ),
  noPage: tr("Page not found", "Страница не найдена", "Seite nicht gefunden"),
  groups: tr("Chapters", "Разделы", "Kapitel"),
  all: tr("All topics", "Все разделы", "Alle Themen"),
};
export function localize(lang) {
  return Object.fromEntries(
    Object.entries(labels).map(([k, v]) => [k, v[lang]]),
  );
}
export const features = [
  [
    "overview",
    "M3 19V5m0 14h18M7 15l4-4 3 2 6-7m-4 0h4v4",
    tr("Session overview", "Обзор сессии", "Sitzungsübersicht"),
    tr(
      "Track startup, memory, FPS and screen timings.",
      "Следите за запуском, памятью, FPS и временем открытия экранов.",
      "Startzeit, Speicher, FPS und Ladezeiten prüfen.",
    ),
  ],
  [
    "timeline",
    "M2 12h5l3-9 4 18 3-9h5",
    tr("Timeline and insights", "Шкала событий", "Zeitachse und Hinweise"),
    tr(
      "Filter the live timeline by type or time.",
      "Выберите тип события и интервал времени.",
      "Ereignisse nach Typ oder Zeit filtern.",
    ),
  ],
  [
    "debugger",
    "M8 7h8a2 2 0 0 1 2 2v6a6 6 0 0 1-12 0V9a2 2 0 0 1 2-2M9 7V5a3 3 0 0 1 6 0v2M3 6l3 3m15-3-3 3M2 13h4m12 0h4M3 20l4-3m14 3-4-3m-5-5v9",
    tr("Hermes debugger", "Отладчик Hermes", "Hermes-Debugger"),
    tr(
      "Set breakpoints, step and inspect variables.",
      "Остановите код и проверьте переменные.",
      "Haltepunkte setzen und Variablen prüfen.",
    ),
  ],
  [
    "renders",
    "M21 11a9 9 0 0 0-16-5l-2 2m0-5v5h5m-5 5a9 9 0 0 0 16 5l2-2m0 5v-5h-5",
    tr("React renders", "Рендеры React", "React-Renderings"),
    tr(
      "Inspect commits, props and hooks.",
      "Изучите коммиты, props и хуки.",
      "Commits, Props und Hooks untersuchen.",
    ),
  ],
  [
    "memory",
    "M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3",
    tr("Memory and FPS", "Память и FPS", "Speicher und FPS"),
    tr(
      "Spot heap growth and JS stalls.",
      "Найдите рост памяти и паузы JS.",
      "Speicherwachstum und JS-Pausen finden.",
    ),
  ],
  [
    "network",
    "M3 7h17l-4-4m4 4-4 4M21 17H4l4 4m-4-4 4-4",
    tr("Network and errors", "Сеть и ошибки", "Netzwerk und Fehler"),
    tr(
      "Search 5,000 requests and filter errors by source.",
      "Поиск по 5 000 запросов и фильтр ошибок по источнику.",
      "5.000 Anfragen durchsuchen und Fehler nach Quelle filtern.",
    ),
  ],
  [
    "state",
    "M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
    tr("State managers", "Менеджеры состояния", "Zustandsverwaltung"),
    tr(
      "Expand current store trees from eight adapters.",
      "Раскройте дерево стора в одном из восьми адаптеров.",
      "Live-Bäume für acht Adapter durchsuchen.",
    ),
  ],
  [
    "storage",
    "M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0",
    tr("Storage", "Хранилища", "Datenspeicher"),
    tr(
      "Filter operations by library.",
      "Отберите операции одной библиотеки.",
      "Vorgänge nach Bibliothek filtern.",
    ),
  ],
  [
    "secure",
    "M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3m-4 4v3",
    tr("Keychain and Keystore", "Keychain и Keystore", "Keychain und Keystore"),
    tr(
      "Read metadata on demand.",
      "Посмотрите метаданные по запросу.",
      "Metadaten bei Bedarf anzeigen.",
    ),
  ],
  [
    "profile",
    "M4 20v-6h5v6m0 0V4h6v16m0 0v-9h5v9M2 20h20",
    tr("Crashes and CPU", "Сбои и CPU", "Abstürze und CPU"),
    tr(
      "Explore Hermes profiles and crash logs.",
      "Откройте профиль Hermes и отчёт о сбое.",
      "Hermes-Profile und Absturzberichte öffnen.",
    ),
  ],
  [
    "automation",
    "M3 4h18v16H3zM7 9l3 3-3 3m6 0h4",
    tr("Scenarios and CI", "Сценарии и CI", "Szenarien und CI"),
    tr(
      "Check performance limits in CI.",
      "Проверьте пороги производительности в CI.",
      "Grenzwerte in der CI prüfen.",
    ),
  ],
  [
    "plugins",
    "M8 3v6m8-6v6M5 9h14v3a7 7 0 1 1-14 0zM12 19v3",
    tr("Plugins and API", "Плагины и API", "Plugins und API"),
    tr(
      "Add metrics with JS, HTTP or WASM.",
      "Добавьте метрики через JS, HTTP и WASM.",
      "Mit JS, HTTP oder WASM erweitern.",
    ),
  ],
  [
    "mcp",
    "M8 5H5v14h3m8-14h3v14h-3M8 12h8m-4-4v8",
    tr("Local MCP", "Локальный MCP", "Lokales MCP"),
    tr(
      "Query recordings from your editor.",
      "Изучайте записи прямо в редакторе.",
      "Messungen im Editor abrufen.",
    ),
  ],
];
