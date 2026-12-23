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
    "Connect a React Native development build with one call. Trace a slow screen from the first request to the next render, inspect state and step through Hermes on your computer.",
    "Подключите отладочную сборку React Native одним вызовом. Проследите путь от первого запроса до рендера медленного экрана, проверьте состояние и отладьте код в Hermes на компьютере.",
    "Verbinde deinen React-Native-Entwicklungsbuild mit einem Aufruf. Verfolge eine langsame Ansicht von der ersten Anfrage bis zum Rendern, prüfe den Zustand und debugge Hermes am Rechner.",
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
  preview: tr(
    "Source preview",
    "Сборка из исходников",
    "Vorschau aus dem Quellcode",
  ),
  recordingTitle: tr(
    "Change what you record without reloading",
    "Меняйте запись без перезагрузки",
    "Aufnahme ohne Neuladen anpassen",
  ),
  recordingIntro: tr(
    "Choose your entry file in Pulse to install the agent. On Android, forward the port from the same window with ADB. Reload once. When you see Events received, open the session or change modes.",
    "Выберите точку входа в Pulse для установки агента. На Android пробросьте порт через ADB в том же окне. Перезагрузите приложение. Когда появится «События получены», откройте сессию или смените режим.",
    "Wähle die Einstiegsdatei in Pulse, um den Agenten zu installieren. Für Android kannst du den Port im selben Fenster per ADB weiterleiten. Lade einmal neu. Wenn „Ereignisse empfangen“ erscheint, öffne die Sitzung oder wechsle den Modus.",
  ),
  projectLink: tr(
    "Install from Pulse",
    "Установить из Pulse",
    "Über Pulse installieren",
  ),
  manualCode: tr("Manual", "Вручную", "Manuell"),
  recordingLink: tr(
    "Set up recording",
    "Настроить запись",
    "Aufnahme einrichten",
  ),
  treeTitle: tr("State and Storage", "State и Storage", "State und Storage"),
  treeIntro: tr(
    "Compare live Redux values with saved data. In the source build, connect MMKV or a Redux Persist config with one call and choose a store in Pulse.",
    "Сравните данные Redux с тем, что сохранилось на устройстве. В сборке из исходников подключите MMKV или конфигурацию Redux Persist одной строкой и выберите хранилище в Pulse.",
    "Vergleiche aktuelle Redux-Werte mit gespeicherten Daten. Im Quellstand bindest du MMKV oder eine Redux-Persist-Konfiguration mit einem Aufruf ein und wählst den Speicher in Pulse.",
  ),
  showValues: tr("Show values", "Показать значения", "Werte anzeigen"),
  hideValues: tr("Hide values", "Скрыть значения", "Werte ausblenden"),
  readAs: tr(
    "Read matching keys as",
    "Прочитать найденные ключи как",
    "Gefundene Schlüssel lesen als",
  ),
  autoRead: tr("Auto", "Авто", "Auto"),
  storedText: tr("Stored text", "Исходный текст", "Gespeicherter Text"),
  sliceLabel: tr("Slices", "Слайсы", "Slices"),
  restrictedSlice: tr(
    "Values hidden by the app",
    "Значения скрыты приложением",
    "Werte durch die App ausgeblendet",
  ),
  treeHint: tr(
    "The saved cart contains two items. Choose Stored text to see the JSON, then switch to State. The live cart has three items.",
    "В сохранённой корзине два товара. Выберите «Исходный текст», чтобы увидеть JSON, затем откройте State. В текущей корзине уже три товара.",
    "Im gespeicherten Warenkorb liegen zwei Artikel. Wähle „Gespeicherter Text“, um das JSON zu sehen, und öffne dann State. Im aktuellen Warenkorb liegen drei Artikel.",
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
export const previewStart = `if (__DEV__) {
  require('@madreir/react-native-pulse').start()
}`;
export const recordingModes = [
  {
    name: "Light",
    text: tr(
      "See startup time even if you open Pulse later. Check JS FPS, heap, HTTP requests, errors and store actions without state values.",
      "Время запуска видно, даже если открыть Pulse позже. Проверьте FPS и память JS, HTTP-запросы, ошибки и действия сторов без значений состояния.",
      "Die Startzeit bleibt sichtbar, auch wenn du Pulse später öffnest. Prüfe JS-FPS, Heap, HTTP-Anfragen, Fehler und Store-Aktionen ohne Zustandswerte.",
    ),
  },
  {
    name: "Inspect",
    text: tr(
      "Reproduce a problem. Add component renders, JS delays, request and response bodies and state change values.",
      "Повторите проблему. Добавьте рендеры компонентов, задержки JS, тела запросов и ответов и значения изменений состояния.",
      "Stelle den Fehler nach. Erfasse zusätzlich Renderings, JS-Verzögerungen, Anfrage- und Antwortinhalte sowie geänderte Zustandswerte.",
    ),
  },
  {
    name: "Profile",
    text: tr(
      "Find costly updates. Add render details and check which props change reference between commits.",
      "Найдите дорогие обновления. Изучите детали рендера и проверьте, у каких props меняются ссылки между коммитами React.",
      "Finde aufwendige Aktualisierungen. Prüfe Renderdetails und welche Props zwischen React-Commits die Referenz wechseln.",
    ),
  },
];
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
      `For the published version shown here, run \`${installAgent}\` in your React Native project. Start the agent once inside \`if (__DEV__)\` before registering your root component. For setup without npm, choose Connect app → Standalone in Pulse RN.`,
      `Для опубликованной версии с сайта выполните в проекте React Native \`${installAgent}\`. Запустите агент один раз внутри блока \`if (__DEV__)\` до регистрации корневого компонента. Для подключения без npm выберите Connect app → Standalone в Pulse RN.`,
      `Für die hier angegebene Version führe \`${installAgent}\` in deinem React-Native-Projekt aus. Starte den Agenten einmal im Block \`if (__DEV__)\` vor der Registrierung der Stammkomponente. Ohne npm wählst du in Pulse RN Connect app → Standalone.`,
    ),
  },
  {
    slug: "recording",
    question: tr(
      "Can I reuse my recording filters on another device?",
      "Как повторить замер с теми же фильтрами на другом устройстве?",
      "Kann ich meine Aufnahmefilter auf einem anderen Gerät verwenden?",
    ),
    answer: tr(
      "In the source build, connect both devices to the same project. Open Recording for the second device, select Copy from another device and review the draft. Click Apply to start using it. For devices that are never online together, export and import the settings as JSON.",
      "В сборке из исходников подключите оба устройства к одному проекту. Откройте «Запись» для второго устройства, нажмите «Скопировать с другого устройства», выберите источник и проверьте черновик. Нажмите «Применить». Если устройства подключаются по очереди, перенесите настройки через JSON.",
      "Verbinde im Quellstand beide Geräte mit demselben Projekt. Öffne „Aufnahme“ für das zweite Gerät, wähle „Von einem anderen Gerät kopieren“ und prüfe den Entwurf. Klicke dann auf Anwenden. Wenn die Geräte nie gleichzeitig online sind, übertrage die Einstellungen per JSON.",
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
      "Yes. Update the desktop app and agent together. Connect a `__DEV__` build over local HTTP and select the live device. You can open the same trees in every mode. Use test data only. The desktop receives the original values even when Storage hides them on screen.",
      "Да. Обновите десктопное приложение и агент, подключите сборку `__DEV__` по локальному HTTP и выберите активное устройство. Содержимое деревьев доступно во всех режимах. Используйте только тестовые данные. Компьютер получает исходные значения, даже когда Storage скрывает их на экране.",
      "Ja. Aktualisiere Desktop-App und Agent gemeinsam. Verbinde einen `__DEV__`-Build über lokales HTTP und wähle das aktive Gerät. Die Inhalte sind in jedem Modus verfügbar. Nutze nur Testdaten. Die Desktop-App erhält die Originalwerte, auch wenn Storage sie auf dem Bildschirm verbirgt.",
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
      "With `browse: true` in the source build, check access in the app and refresh the keys. Otherwise, read or write a test value through the object returned by `observeStorage` in this session. Check the `area` option and open the matching tab. A call to `hasGenericPassword()` only checks whether an entry exists.",
      "В сборке из исходников с `browse: true` проверьте доступ в приложении и обновите список ключей. Для обычной обёртки прочитайте или запишите тестовое значение через объект, который вернул `observeStorage` в текущей сессии. Проверьте `area` и откройте соответствующую вкладку. Вызов `hasGenericPassword()` проверяет только наличие записи.",
      "Prüfe im Quellstand mit `browse: true` den Zugriff der App und lade die Schlüssel neu. Lies oder schreibe sonst in dieser Sitzung einen Testwert über das von `observeStorage` zurückgegebene Objekt. Prüfe `area` und öffne den passenden Tab. `hasGenericPassword()` prüft nur, ob ein Eintrag existiert.",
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
      "In a source build, choose Inspect in Recording and apply. With older agents, start in `inspect`. Repeat the action and select a component and commit in Re-renders to see changed props, state or hooks and the previous 500 ms.",
      "В сборке из исходников выберите Inspect в «Записи» и примените настройки. Старый агент запустите в `inspect`. Повторите действие, выберите компонент и commit в Re-renders. Проверьте изменения props, состояния или хуков и события за предыдущие 500 мс.",
      "Wähle im Quellstand unter Aufnahme den Modus Inspect und klicke auf Anwenden. Starte ältere Agenten mit `inspect`. Wiederhole die Aktion und wähle unter Re-renders Komponente und Commit, um geänderte Props, Zustände oder Hooks und die letzten 500 ms zu sehen.",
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
      "In Timeline, select Network and Errors and filter by failed. Open a request for status and timing. For body content, turn on bodies in Recording or set `bodies: true` on older agents, then repeat with test data.",
      "В Timeline выберите Network и Errors, затем фильтр failed. Откройте запрос и проверьте статус и длительность. Чтобы увидеть содержимое, включите тела сообщений в «Записи» или задайте `bodies: true` в старом агенте. Повторите запрос с тестовыми данными.",
      "Wähle in Timeline Network und Errors und filtere nach failed. Öffne eine Anfrage für Status und Dauer. Aktiviere Inhalte unter Aufnahme oder verwende bei älteren Agenten `bodies: true` und wiederhole die Anfrage mit Testdaten.",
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
      "Follow a Redux or Zustand action and inspect the fields your app exposes.",
      "Проследите за действием Redux или Zustand и проверьте доступные поля.",
      "Verfolge eine Redux- oder Zustand-Aktion und prüfe freigegebene Felder.",
    ),
  ],
  [
    "storage",
    "M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0",
    tr("Storage", "Storage", "Storage"),
    tr(
      "Connect MMKV or Redux Persist. Search saved keys and expand JSON.",
      "Подключите MMKV или Redux Persist. Найдите ключ и раскройте вложенный JSON.",
      "MMKV oder Redux Persist einbinden, gespeicherte Schlüssel suchen und JSON aufklappen.",
    ),
  ],
  [
    "secure",
    "M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3m-4 4v3",
    tr("Keychain and Keystore", "Keychain и Keystore", "Keychain und Keystore"),
    tr(
      "Select a saved app key and read its test value. Inspect metadata separately.",
      "Выберите ключ приложения и откройте тестовое значение. Отдельно доступны системные метаданные.",
      "Gespeicherten App-Schlüssel wählen, Testwert öffnen und Systemmetadaten separat prüfen.",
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
    tr("Integrations and API", "Интеграции и API", "Integrationen und API"),
    tr(
      "Connect a library or send your own metrics via JavaScript and HTTP.",
      "Подключите библиотеку или передайте свои метрики через JavaScript и HTTP.",
      "Binde Bibliotheken ein oder übermittle eigene Messwerte per JavaScript und HTTP.",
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
