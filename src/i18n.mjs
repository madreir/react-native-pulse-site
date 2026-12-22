import { version } from "./config.mjs";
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
    "React Native debugger and performance profiler",
    "Отладчик и профилировщик React Native",
    "Debugger und Performance-Profiler für React Native",
  ),
  guideBrand: tr(
    "Pulse RN for React Native",
    "Pulse RN для React Native",
    "Pulse RN für React Native",
  ),
  headline: tr(
    "Debug React Native in one place",
    "Отладка React Native в одном окне",
    "React Native in einem Fenster debuggen",
  ),
  intro: tr(
    "Step through Hermes, trace re-renders and inspect live State and Storage trees. Follow HTTP requests, memory and FPS in the same React Native session.",
    "Отлаживайте код в Hermes, находите причины ререндеров и смотрите деревья State и Storage. В той же сессии видны HTTP-запросы, расход памяти и FPS.",
    "Debugge mit Hermes, finde die Ursachen für Re-Renderings und prüfe State und Storage live. Verfolge HTTP-Anfragen, Speicherverbrauch und FPS in derselben Sitzung.",
  ),
  cta: tr("Quick start", "Быстрый старт", "Schnellstart"),
  download: tr("Download Pulse RN", "Скачать Pulse RN", "Pulse RN laden"),
  connect: tr("Connect an app", "Подключить приложение", "App verbinden"),
  note: tr(
    "Desktop app and CLI. Rust processes recordings on your computer.",
    "Приложение и CLI. Rust обрабатывает записи на вашем компьютере.",
    "Desktop-App und CLI. Rust verarbeitet Aufnahmen lokal auf deinem Rechner.",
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
  sitemap: tr("Sitemap", "Карта сайта", "Sitemap"),
  resources: tr("Project links", "Ссылки на проект", "Projektlinks"),
  timelineAlt: tr(
    "Pulse RN timeline showing an HTTP 409 response and a rejected Redux action",
    "Шкала событий Pulse RN с ответом HTTP 409 и отклонённым действием Redux",
    "Zeitachse von Pulse RN mit HTTP-409-Antwort und abgelehnter Redux-Aktion",
  ),
  agent: tr("Agent on npm", "Агент в npm", "Agent auf npm"),
  questions: tr("Common questions", "Частые вопросы", "Häufige Fragen"),
  full: tr(
    "All guides in one file",
    "Все статьи одним файлом",
    "Alle Anleitungen in einer Datei",
  ),
  treeTitle: tr("State and Storage", "State и Storage", "State und Storage"),
  treeIntro: tr(
    "State shows every field as soon as you open the tree. Storage expands JSON objects and arrays and hides the values behind stars.",
    "В State все поля видны сразу. В Storage JSON-объекты и массивы раскрываются в дерево, а значения скрыты за звёздочками.",
    "In State siehst du alle Felder sofort. Storage klappt JSON-Objekte und Arrays auf und verbirgt die Werte hinter Sternchen.",
  ),
  treeHint: tr(
    "In Storage, click the stars next to `name`. Click the value to hide it again.",
    "В Storage нажмите на звёздочки рядом с `name`. Чтобы скрыть значение, нажмите на него ещё раз.",
    "Klicke in Storage auf die Sternchen neben `name`. Klicke erneut auf den Wert, um ihn auszublenden.",
  ),
  sample: tr("Test data", "Тестовые данные", "Testdaten"),
  reveal: tr("Show value", "Показать значение", "Wert anzeigen"),
  conceal: tr("Hide value", "Скрыть значение", "Wert ausblenden"),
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
export const installAgent = `npm install -D @madreir/react-native-pulse@${version}`;
export const questions = [
  {
    slug: "debugger",
    question: tr(
      "Can I debug Hermes without installing an npm package?",
      "Как отлаживать Hermes без установки пакета из npm?",
      "Kann ich Hermes ohne npm-Paket debuggen?",
    ),
    answer: tr(
      "Start Metro and a React Native development build with Hermes. In Pulse RN, open Debugger and attach to the Metro target. Breakpoints and stepping work without the agent.",
      "Запустите Metro и отладочную сборку React Native с Hermes. В Pulse RN откройте Debugger и подключитесь к приложению через Metro. Точки останова и пошаговая отладка работают без агента.",
      "Starte Metro und einen React-Native-Entwicklungsbuild mit Hermes. Öffne den Debugger in Pulse RN und verbinde dich mit dem Metro-Ziel. Haltepunkte und Einzelschritte funktionieren ohne Agent.",
    ),
  },
  {
    slug: "",
    question: tr(
      "Which npm package connects my app to Pulse RN?",
      "Какой npm-пакет нужен для подключения к Pulse RN?",
      "Welches npm-Paket verbindet meine App mit Pulse RN?",
    ),
    answer: tr(
      `Run \`${installAgent}\` in your React Native project. Start the agent once inside \`if (__DEV__)\` before registering your root component. For setup without npm, choose Connect app → Standalone in Pulse RN.`,
      `В корне проекта React Native выполните \`${installAgent}\`. Запустите агент один раз внутри блока \`if (__DEV__)\` до регистрации корневого компонента. Для подключения без npm выберите Connect app → Standalone в Pulse RN.`,
      `Führe \`${installAgent}\` in deinem React-Native-Projekt aus. Starte den Agenten einmal im Block \`if (__DEV__)\` vor der Registrierung der Stammkomponente. Ohne npm wählst du in Pulse RN Connect app → Standalone.`,
    ),
  },
  {
    slug: "state",
    question: tr(
      "Can I inspect State and Storage in light mode?",
      "Доступны ли State и Storage в режиме light?",
      "Kann ich State und Storage im Modus light prüfen?",
    ),
    answer: tr(
      "Yes. Update the desktop app and agent together. Connect a `__DEV__` build over local HTTP and select the live device. All branches start expanded in every recording mode. Use test data only. The desktop receives the original values even when Storage hides them on screen.",
      "Да. Обновите десктопное приложение и агент, подключите сборку `__DEV__` по локальному HTTP и выберите активное устройство. Во всех режимах записи дерево раскрыто целиком. Используйте только тестовые данные. Компьютер получает исходные значения, даже когда Storage скрывает их на экране.",
      "Ja. Aktualisiere Desktop-App und Agent gemeinsam. Verbinde einen `__DEV__`-Build über lokales HTTP und wähle das aktive Gerät. In allen Aufnahmemodi sind alle Zweige aufgeklappt. Nutze nur Testdaten. Die Desktop-App erhält die Originalwerte, auch wenn Storage sie auf dem Bildschirm verbirgt.",
    ),
  },
  {
    slug: "secure",
    question: tr(
      "Why is Keychain or Keystore empty?",
      "Почему в Keychain или Keystore пусто?",
      "Warum ist Keychain oder Keystore leer?",
    ),
    answer: tr(
      "Read or write a test value through the object returned by `observeStorage` in this session. Check the `area` option and open the matching tab. A call to `hasGenericPassword()` only checks whether an entry exists.",
      "Прочитайте или запишите тестовое значение через объект, который вернул `observeStorage` в текущей сессии. Проверьте `area` и откройте соответствующую вкладку. Вызов `hasGenericPassword()` проверяет только наличие записи.",
      "Lies oder schreibe in dieser Sitzung einen Testwert über das von `observeStorage` zurückgegebene Objekt. Prüfe `area` und öffne den passenden Tab. `hasGenericPassword()` prüft nur, ob ein Eintrag existiert.",
    ),
  },
  {
    slug: "renders",
    question: tr(
      "Why did my React Native component re-render?",
      "Почему компонент React Native отрисовался повторно?",
      "Warum wurde meine React-Native-Komponente erneut gerendert?",
    ),
    answer: tr(
      "Run the agent in inspect mode and repeat the interaction. In Re-renders, select the component and a commit to see which props, state or hooks changed and what happened in the previous 500 ms.",
      "Запустите агент в режиме inspect и повторите действие. В Re-renders выберите компонент и коммит. Проверьте, какие props, состояние или хуки изменились и что происходило за 500 мс до рендера.",
      "Starte den Agenten im Modus inspect und wiederhole die Aktion. Wähle unter Re-renders die Komponente und einen Commit. Prüfe, welche Props, Zustände oder Hooks sich geändert haben und was in den 500 ms davor passiert ist.",
    ),
  },
  {
    slug: "network",
    question: tr(
      "How do I trace a failed API request?",
      "Как найти причину ошибки API?",
      "Wie untersuche ich eine fehlgeschlagene API-Anfrage?",
    ),
    answer: tr(
      "In Timeline, enable Network and Errors and filter by failed. Open the request to check its HTTP status and timing. To inspect supported response bodies, enable bodies in the agent and repeat the request with test data.",
      "В Timeline включите Network и Errors, затем выберите фильтр failed. Откройте запрос и проверьте HTTP-статус и время ответа. Чтобы увидеть тело ответа поддерживаемого типа, включите bodies в агенте и повторите запрос на тестовых данных.",
      "Aktiviere in der Timeline Network und Errors und wähle den Filter failed. Öffne die Anfrage und prüfe HTTP-Status und Dauer. Aktiviere bodies im Agenten und wiederhole die Anfrage mit Testdaten, um unterstützte Antwortinhalte zu sehen.",
    ),
  },
];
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
      "Trace re-renders to changes in props, state and hooks.",
      "Найдите причину ререндера в изменениях props, состояния и хуков.",
      "Re-Renderings auf Änderungen an Props, State und Hooks zurückführen.",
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
      "Inspect fetch, XHR and WebSocket traffic. Export HTTP requests to HAR.",
      "Проверьте трафик fetch, XHR и WebSocket. Экспортируйте запросы в HAR.",
      "Datenverkehr von fetch, XHR und WebSocket prüfen. HTTP-Anfragen als HAR exportieren.",
    ),
  ],
  [
    "state",
    "M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
    tr("State", "State", "State"),
    tr(
      "Inspect the full Redux or Zustand tree and trace actions in Timeline.",
      "Посмотрите всё дерево Redux или Zustand и найдите действия в Timeline.",
      "Den gesamten Redux- oder Zustand-Baum prüfen und Aktionen in der Timeline verfolgen.",
    ),
  ],
  [
    "storage",
    "M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0",
    tr("Storage", "Storage", "Storage"),
    tr(
      "Explore nested JSON in AsyncStorage and MMKV. Reveal individual values.",
      "Откройте вложенный JSON в AsyncStorage и MMKV. Покажите отдельные значения.",
      "Verschachteltes JSON in AsyncStorage und MMKV prüfen und einzelne Werte einblenden.",
    ),
  ],
  [
    "secure",
    "M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3m-4 4v3",
    tr("Keychain and Keystore", "Keychain и Keystore", "Keychain und Keystore"),
    tr(
      "Check test entries your app reads or writes. Request system metadata separately.",
      "Проверьте тестовые записи, с которыми работает приложение. Запросите системные метаданные отдельно.",
      "Gelesene und geschriebene Testeinträge prüfen. Systemdaten separat abrufen.",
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
