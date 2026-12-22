import { tr as t } from "./i18n.mjs";
const guide = (slug, group, title, lead, related, ...sections) => ({
  slug,
  group,
  title,
  lead,
  related,
  sections,
});
const section = (id, title, ...body) => ({ id, title, body });
const code = (syntax, source) => ({ syntax, source });
const shell = (source) => code("sh", source);
const js = (source) => code("ts", source);
export const guides = [
  guide(
    "",
    0,
    t("Quick start", "Быстрый старт", "Schnellstart"),
    t(
      "Install Pulse RN and connect an iOS or Android development build to record your first React Native session. The JavaScript agent has no runtime dependencies.",
      "Установите Pulse RN и подключите отладочную сборку React Native для iOS или Android. Запишите первую сессию с JS-агентом без внешних зависимостей.",
      "Installiere Pulse RN und verbinde einen React-Native-Entwicklungsbuild für iOS oder Android. Der JavaScript-Agent benötigt keine Laufzeitabhängigkeiten.",
    ),
    ["agent", "debugger", "overview", "storage"],
    section(
      "launch",
      t("1. Start Pulse RN", "1. Запустите Pulse RN", "1. Pulse RN starten"),
      t(
        "On macOS, quit the old menu bar app. Open the DMG for your chip, drag Pulse RN to Applications and launch it. If you use the Mac ZIP, open `Pulse RN.app`.",
        "На macOS завершите старую версию через значок в строке меню. Откройте DMG для своего процессора, перетащите Pulse RN в Программы и запустите. В ZIP для Mac откройте `Pulse RN.app`.",
        "Beende unter macOS die alte App in der Menüleiste. Öffne das passende DMG, ziehe Pulse RN in Programme und starte die App. Im Mac-ZIP öffnest du `Pulse RN.app`.",
      ),
      t(
        "On Windows, extract the ZIP and open `Pulse RN.exe`. Make sure the WebView2 Runtime is installed. On Linux, extract the archive and run `./pulse-rn-desktop`. Install WebKitGTK 4.1 if needed (`libwebkit2gtk-4.1-0` on Ubuntu).",
        "На Windows распакуйте ZIP и откройте `Pulse RN.exe`. Нужен WebView2 Runtime. На Linux распакуйте архив и выполните `./pulse-rn-desktop`. Если WebKitGTK 4.1 отсутствует, установите его. В Ubuntu пакет называется `libwebkit2gtk-4.1-0`.",
        "Entpacke unter Windows das ZIP und öffne `Pulse RN.exe`. Dafür brauchst du die WebView2 Runtime. Entpacke unter Linux das Archiv und starte `./pulse-rn-desktop`. Installiere bei Bedarf WebKitGTK 4.1 (unter Ubuntu `libwebkit2gtk-4.1-0`).",
      ),
      t(
        "When you see `No app connected`, choose Connect app. The top menu lists devices that have contacted this inspector. Select a simulator to follow its latest recording, including after an app reload. Connected means the agent is reachable.",
        "Если видите `No app connected`, нажмите Connect app. Верхнее меню показывает устройства, которые связались с запущенным инспектором. Выберите симулятор, чтобы видеть его текущую запись. При перезапуске приложения запись сменится автоматически. Зелёный Connected означает, что агент на связи.",
        "Bei `No app connected` klicke auf Connect app. Im oberen Menü erscheinen Geräte, die sich bei diesem Inspektor gemeldet haben. Wähle einen Simulator, um auch nach einem Neustart der App die neueste Aufnahme zu sehen. Connected zeigt an, dass der Agent erreichbar ist.",
      ),
      t(
        "Agent 0.5.5 sends a heartbeat when idle. After seven seconds without contact, Disconnected appears and the live view clears. Older agents have a 15-second timeout. A paused JS runtime may miss heartbeats. Saved recordings remain in Sessions.",
        "В простое агент 0.5.5 периодически подтверждает связь. Через 7 секунд без сигнала появится красный Disconnected, и экран текущей записи очистится. Со старым агентом ожидание длится 15 секунд. На точке останова JS может перестать отправлять сигнал. Сохранённые записи остаются в Sessions.",
        "Der Agent 0.5.5 sendet auch im Leerlauf ein Lebenszeichen. Nach sieben Sekunden ohne Signal erscheint Disconnected und die Live-Ansicht wird geleert. Bei älteren Agenten dauert es 15 Sekunden. Pausiertes JavaScript kann das Signal unterbrechen. Gespeicherte Aufnahmen bleiben in Sessions.",
      ),
      t(
        "The installed version appears below the Pulse RN logo. Use Inspector → Settings or the sliders next to the logo to hide screens or individual Keychain and Keystore tabs. Keep at least one screen visible. Pulse RN saves these preferences locally and continues recording. Show all restores the default layout.",
        "Версия запущенного приложения указана под логотипом Pulse RN. В Inspector → Settings или по кнопке с ползунками рядом с логотипом можно скрыть экраны и отдельно вкладки Keychain и Keystore. Оставьте видимым хотя бы один экран. Настройки сохраняются локально, запись продолжается. Show all возвращает все экраны.",
        "Unter dem Pulse RN-Logo steht die Version der laufenden App. Über Inspector → Settings oder die Schieberegler neben dem Logo kannst du Ansichten und die Tabs Keychain und Keystore einzeln ausblenden. Eine Ansicht bleibt immer sichtbar. Pulse RN speichert die Auswahl lokal und zeichnet weiter auf. Show all blendet alles wieder ein.",
      ),
      t(
        "Upgrading from a build released before the GitHub account rename? Install 0.5.5 or later manually once. Earlier builds trust a different workflow identity. Pulse RN verifies the Sigstore signature and archive checksum. It checks GitHub Releases on startup and daily. Choose `Install and restart` between recordings.",
        "Если вы установили Pulse RN до переименования аккаунта GitHub, один раз установите 0.5.5 или новее вручную. Прежняя версия ожидает подпись со старым именем. Pulse RN проверяет подпись Sigstore и контрольную сумму архива. Проверка обновлений идёт при запуске и раз в сутки. Между записями выберите `Install and restart`.",
        "Installiere nach der Umbenennung des GitHub-Kontos einmal manuell Version 0.5.5 oder neuer. Ältere Builds erwarten die alte Workflow-Identität. Pulse RN prüft die Sigstore-Signatur und die Prüfsumme des Archivs. Die Suche läuft beim Start und täglich. Wähle zwischen Aufnahmen `Install and restart`.",
      ),
      t(
        "Use Inspector → Check for updates to resume or check manually. Turn off Inspector → Automatic updates to stop background checks. The app needs a writable folder. Saved sessions and the agent in your project stay in place. On Windows and Linux, update the separate CLI and SDK manually.",
        "Вернуться к установке или проверить обновления можно в Inspector → Check for updates. Чтобы отключить фоновые проверки, снимите флажок Inspector → Automatic updates. Для установки нужна папка с правом записи. Сессии и агент в проекте сохраняются. На Windows и Linux отдельные CLI и SDK обновляйте вручную.",
        "Über Inspector → Check for updates kannst du die Installation fortsetzen oder manuell suchen. Deaktiviere Inspector → Automatic updates, um die Suche im Hintergrund abzuschalten. Der Installationsordner muss beschreibbar sein. Sitzungen und der Agent im Projekt bleiben erhalten. Unter Windows und Linux aktualisierst du die separate CLI und das SDK von Hand.",
      ),
      t(
        "Only for a source build, install stable Rust and the Tauri 2 prerequisites for your platform, then run this command from the repository root.",
        "Для запуска из исходников установите стабильный Rust и системные зависимости Tauri 2. Выполните команду в корне репозитория. Для готовой сборки этот шаг можно пропустить.",
        "Nur für den Start aus dem Quellcode brauchst du stabiles Rust und die Systemvoraussetzungen für Tauri 2. Führe diesen Befehl im Projektstamm aus.",
      ),
      shell("cargo run --release --locked --manifest-path desktop/Cargo.toml"),
    ),
    section(
      "install",
      t("2. Install the agent", "2. Установите агент", "2. Agent installieren"),
      t(
        "Run this command in your React Native project. No Podfile or Gradle changes are needed. To connect without npm, choose Connect app → Standalone in Pulse RN. If the agent is already running, keep your current setup.",
        "Выполните команду в корне проекта React Native. Podfile и Gradle менять не нужно. Для подключения без npm выберите Connect app → Standalone в Pulse RN. Если агент уже работает, оставьте текущую настройку.",
        "Führe den Befehl im Stammverzeichnis deines React-Native-Projekts aus. Podfile und Gradle bleiben unverändert. Für die Einrichtung ohne npm wähle in Pulse RN Connect app → Standalone. Wenn der Agent bereits läuft, kannst du deine Einrichtung beibehalten.",
      ),
      shell("npm install -D @madreir/react-native-pulse"),
    ),
    section(
      "device",
      t(
        "3. Connect a device",
        "3. Подключите устройство",
        "3. Gerät verbinden",
      ),
      t(
        "The iOS Simulator can use the default address. For Android, run the following command with ADB connected. A physical iPhone needs a separate tunnel to the computer’s loopback interface.",
        "Для iOS Simulator оставьте адрес по умолчанию. На Android с подключённым ADB выполните команду ниже. Для физического iPhone нужен отдельный туннель к локальному адресу компьютера.",
        "Der iOS-Simulator verwendet die Standardadresse. Führe für Android mit verbundenem ADB den folgenden Befehl aus. Ein echtes iPhone braucht einen eigenen Tunnel zur Loopback-Adresse des Rechners.",
      ),
      shell("adb reverse tcp:7391 tcp:7391"),
      t(
        "If two simulators have the same name, give each a different `device` label or a stable `deviceId` in `start`. Use a random alias saved locally on each device. Avoid hardware identifiers. For multiple Android devices, use `adb devices` and run `adb -s emulator-5554 reverse tcp:7391 tcp:7391` with each ID.",
        "Если имена симуляторов совпадают, укажите в `start` разные метки `device` или постоянный `deviceId` для каждого. Подойдёт случайная строка, сохранённая локально на устройстве. Не используйте аппаратные идентификаторы. Для нескольких Android-устройств возьмите ID из `adb devices` и выполните `adb -s emulator-5554 reverse tcp:7391 tcp:7391` для каждого ID.",
        "Bei gleichnamigen Simulatoren vergib in `start` jeweils einen eigenen Namen mit `device` oder eine stabile `deviceId`. Speichere dafür einen zufälligen Alias lokal auf jedem Gerät. Vermeide Hardware-IDs. Bei mehreren Android-Geräten nutze `adb devices` und führe `adb -s emulator-5554 reverse tcp:7391 tcp:7391` mit jeder ID aus.",
      ),
    ),
    section(
      "start",
      t("4. Record a session", "4. Запишите сессию", "4. Sitzung aufzeichnen"),
      t(
        "Create `inspector.ts` next to the entry file. The agent tries to detect the device name. You can set `device` yourself.",
        "Создайте `inspector.ts` рядом с точкой входа. Агент попробует определить имя устройства. При желании задайте его через `device`.",
        "Lege neben dem Einstiegspunkt `inspector.ts` an. Der Agent versucht, den Gerätenamen zu ermitteln. Du kannst ihn auch über `device` festlegen.",
      ),
      js(`export const pulse: import('@madreir/react-native-pulse').Agent | undefined = __DEV__
  ? require('@madreir/react-native-pulse').start({
      mode: 'light',
      build: 'v1',
    })
  : undefined`),
      t(
        "Place `import './inspector'` first in the entry file. Restart the app and choose the device at the top. Check for Connected. The first events appear in Overview. Use test data only.",
        "Добавьте `import './inspector'` первым импортом в точку входа. Перезапустите приложение, выберите устройство сверху и проверьте статус Connected. Первые данные появятся в Overview. Используйте тестовые данные.",
        "Setze `import './inspector'` an den Anfang der Einstiegsdatei. Starte die App neu, wähle oben das Gerät und prüfe den Status Connected. Die ersten Daten erscheinen in Overview. Verwende Testdaten.",
      ),
    ),
  ),
  guide(
    "agent",
    0,
    t("Agent settings", "Настройки агента", "Agent einrichten"),
    t(
      "Choose light, inspect or profile mode. Start the agent once before registering the root component and share the same pulse instance across modules.",
      "Выберите режим light, inspect или profile. Запустите агент один раз до регистрации корневого компонента и используйте один экземпляр pulse во всех модулях.",
      "Wähle light, inspect oder profile. Starte den Agenten einmal vor der Registrierung der Stammkomponente und nutze überall dieselbe pulse-Instanz.",
    ),
    ["", "renders", "privacy"],
    section(
      "modes",
      t("Recording modes", "Режимы записи", "Aufnahmemodi"),
      t(
        "`light` collects startup, available JS samples, request metadata and errors. It skips renders, bodies, state values and the JS delay timer. Turn on individual features as needed.",
        "`light` собирает старт, доступные метрики JS, метаданные запросов и ошибки. Рендеры, тела сообщений, значения состояния и таймер задержек JS выключены. Включайте их по одному.",
        "`light` zeichnet Start, verfügbare JS-Messwerte, Anfragemetadaten und Fehler auf. Renderings, Inhalte, Zustandswerte und der JS-Verzögerungstimer sind deaktiviert.",
      ),
      t(
        "`inspect` is the default when mode is omitted. It also collects renders and payloads. `profile` adds prop reference analysis and checkpoints when screens close.",
        "`inspect` используется при пропуске mode и включает рендеры и содержимое сообщений. `profile` дополнительно анализирует ссылки props и ставит контрольные точки при закрытии экранов.",
        "Ohne mode gilt `inspect` mit Renderings und Inhalten. `profile` ergänzt die Prüfung von Prop-Referenzen und Messpunkte beim Schließen von Ansichten.",
      ),
      js(`const options = {
  mode: 'light' as const,
  renders: true,
  include: (name: string) => name.startsWith('Cart'),
  ignoreURL: (url: string) => url.includes('/login'),
  interval: 1500,
}`),
    ),
    section(
      "language",
      t("Desktop language", "Язык приложения", "Sprache der App"),
      t(
        "Select Inspector → Settings → Language. Choose System, English, Russian or German. Pulse stores this choice locally and preserves payloads, logs and code.",
        "В Inspector → Settings → Language выберите язык системы, английский, русский или немецкий. Настройка сохраняется на компьютере. Содержимое запросов, логов и кода остаётся в оригинале.",
        "Wähle unter Inspector → Settings → Language die Systemsprache, Englisch, Russisch oder Deutsch. Die Auswahl wird lokal gespeichert. Anfragedaten, Logs und Code bleiben im Original.",
      ),
    ),
    section(
      "events",
      t("Limit collection", "Ограничение сбора", "Aufzeichnung begrenzen"),
      t(
        "Pass options into `start`. Disable `network`, `memory` or `errors` individually. `samples: false` skips startup, JS FPS and periodic heap samples. `filter(event)` can discard events. The queue holds 512 events. The first event schedules a batch after 75 ms by default. Set `interval` to adjust the delay (minimum 40 ms).",
        "Передайте настройки в `start`. По отдельности отключаются `network`, `memory` и `errors`. `samples: false` убирает старт, JS FPS и периодические замеры heap. `filter(event)` позволяет пропускать события. Очередь вмещает 512 событий, первое событие запускает отправку пакета через 75 мс. Параметр `interval` задаёт задержку от 40 мс.",
        "Übergib die Optionen an `start`. Schalte `network`, `memory` oder `errors` einzeln ab. `samples: false` überspringt Start, JS-FPS und periodische Heap-Messungen. `filter(event)` verwirft Ereignisse. Die Warteschlange fasst 512 Ereignisse und sendet standardmäßig 75 ms nach dem ersten Ereignis. Mit `interval` sind mindestens 40 ms möglich.",
      ),
    ),
    section(
      "stop",
      t(
        "Stop or change settings",
        "Остановка и смена настроек",
        "Anhalten und ändern",
      ),
      t(
        "`await pulse?.flush()` sends pending events. `await pulse?.stop()` also removes listeners. A second start reuses the active agent. Restart the app to change build labels or modes. Connect app in the inspector also offers a standalone JS file and types.",
        "`await pulse?.flush()` отправляет очередь. `await pulse?.stop()` также снимает подписки. Повторный start возвращает работающий агент. Для смены режима или сборки перезапустите приложение. В Connect app можно скачать отдельный JS-файл и типы.",
        "`await pulse?.flush()` sendet wartende Ereignisse. `await pulse?.stop()` entfernt auch Listener. Ein erneuter Start verwendet den aktiven Agent. Starte die App für andere Modi oder Builds neu. Connect app bietet auch eine einzelne JS-Datei mit Typen.",
      ),
    ),
  ),
  guide(
    "overview",
    0,
    t("Session overview", "Обзор сессии", "Sitzungsübersicht"),
    t(
      "Check startup time, memory and FPS in Overview. Find slow screens and frequent component updates, then export a session report as JSON.",
      "В Overview проверьте время запуска, память и FPS. Найдите медленные экраны и частые обновления компонентов, затем сохраните отчёт о сессии в JSON.",
      "Prüfe Startzeit, Speicher und FPS in Overview. Finde langsame Ansichten und häufige Komponentenupdates und exportiere den Sitzungsbericht als JSON.",
    ),
    ["memory", "renders", "timeline"],
    section(
      "recording",
      t("Inspect a recording", "Просмотр записи", "Aufzeichnung ansehen"),
      t(
        "Start your app and reproduce the issue. Check startup, memory and FPS in Overview. A dash means there are no samples for that metric. Open Screens for individual timings or Re-renders for component updates and likely triggers.",
        "Запустите приложение и воспроизведите проблему. Проверьте запуск, память и FPS в Overview. Прочерк означает, что замеров пока нет. В Screens видны времена открытия экранов, а в Re-renders — обновления компонентов и их вероятные причины.",
        "Starte die App und stelle das Problem nach. Prüfe Startzeit, Speicher und FPS in Overview. Ein Strich steht für fehlende Messwerte. Screens zeigt Ladezeiten, Re-renders die Aktualisierungen und ihre wahrscheinlichen Auslöser.",
      ),
    ),
    section(
      "screens",
      t("Time a screen", "Открытие экрана", "Ansicht messen"),
      t(
        "For React Navigation Stack, pass the listeners below. If you have listeners already, combine them. The agent measures transitionStart to transitionEnd when opening.",
        "Для Stack в React Navigation добавьте слушатели. Если свои уже есть, объедините обработчики. Агент измерит открытие от transitionStart до transitionEnd.",
        "Übergib für React Navigation Stack diese Listener. Führe vorhandene Handler zusammen. Der Agent misst das Öffnen von transitionStart bis transitionEnd.",
      ),
      code(
        "tsx",
        "<Stack.Navigator screenListeners={pulse?.screenListeners}>\n  {/* screens */}\n</Stack.Navigator>",
      ),
      t(
        "For data readiness, start the timer at navigation and call the returned function once content is visible.",
        "Для времени до данных запустите таймер при переходе и вызовите полученную функцию при появлении контента.",
        "Starte die Messung beim Navigieren und rufe die Funktion auf, sobald die Inhalte sichtbar sind.",
      ),
      js("const ready = pulse?.startScreen('Cart / data')\n// …\nready?.()"),
    ),
    section(
      "export",
      t("Save a report", "Сохранение отчёта", "Bericht speichern"),
      t(
        "Select a saved recording in Sessions. Export report saves its summary as JSON. Choose Follow live to return to the selected device.",
        "Откройте сохранённую запись в Sessions. Export report сохранит сводку в JSON. Нажмите Follow live, чтобы вернуться к выбранному устройству.",
        "Öffne eine gespeicherte Aufnahme in Sessions. Export report speichert die Zusammenfassung als JSON. Mit Follow live kehrst du zum gewählten Gerät zurück.",
      ),
    ),
  ),
  guide(
    "timeline",
    1,
    t("Timeline and insights", "Шкала и подсказки", "Zeitachse und Hinweise"),
    t(
      "Pick a slowdown in Insights. Use Timeline to see which network requests, errors, state changes and React commits occurred at the same time.",
      "Выберите замедление в Insights. В Timeline проверьте, какие запросы, ошибки, изменения состояния и коммиты React пришлись на тот же интервал.",
      "Wähle in Insights eine Verzögerung aus. Die Timeline zeigt Netzwerkanfragen, Fehler, Zustandsänderungen und React-Commits im selben Zeitraum.",
    ),
    ["renders", "state", "network"],
    section(
      "rules",
      t("Read the evidence", "Как читать подсказки", "Hinweise prüfen"),
      t(
        "Look for repeated GET or HEAD requests, screens taking at least 500 ms, JS stalls, repeated errors and render bursts. Results are based on retained events.",
        "Проверьте повторные GET или HEAD, открытие экранов от 500 мс, задержки JS, повторяющиеся ошибки и частые рендеры. Анализ использует сохранившиеся события.",
        "Prüfe wiederholte GET- oder HEAD-Anfragen, Ansichten ab 500 ms, JS-Pausen, wiederkehrende Fehler und häufige Renderings. Grundlage sind die noch gespeicherten Ereignisse.",
      ),
    ),
    section(
      "filter",
      t("Narrow the time range", "Фильтр по времени", "Zeitraum eingrenzen"),
      t(
        "Use the checkboxes above Timeline to combine Network, Errors, State, Storage and other events. The newest event appears first. For equal timestamps, the most recently recorded event comes first. Use All events to clear or select every type. Enter a time range in milliseconds below the list and choose Apply. Use Filter and Hide matching to search. Scrolling back freezes your position. Latest returns to live updates.",
        "В Timeline отметьте флажками Network, Errors, State, Storage и другие события. Новые события сверху. Если время совпадает, выше будет записанное позже. All events выбирает или снимает все флажки. Под лентой задайте диапазон в миллисекундах и нажмите Apply. Поле Filter оставляет совпадения, Hide matching скрывает их. При прокрутке позиция сохраняется. Кнопка Latest возвращает к новым событиям.",
        "Kombiniere Network, Errors, State, Storage und weitere Typen mit den Kontrollkästchen über der Timeline. Neuere Einträge stehen oben, bei gleicher Zeit zuerst der zuletzt erfasste. All events schaltet alle Typen um. Gib unter der Liste einen Zeitraum in Millisekunden ein und wähle Apply. Filter zeigt Treffer an, Hide matching blendet sie aus. Beim Zurückscrollen bleibt die Position erhalten. Latest zeigt neue Einträge.",
      ),
      js("pulse?.mark('Checkout / tap')"),
    ),
  ),
  guide(
    "debugger",
    1,
    t("Hermes debugger", "Отладчик Hermes", "Hermes-Debugger"),
    t(
      "Set breakpoints and inspect JavaScript variables in Pulse RN 0.5 or later. A Hermes development build and local Metro server are enough. No agent or native changes required.",
      "Ставьте точки останова и проверяйте переменные в Pulse RN 0.5 и новее. Достаточно отладочной сборки с Hermes и локального Metro. Агент и правки нативного кода не нужны.",
      "Setze ab Pulse RN 0.5 Haltepunkte und prüfe Variablen. Ein Hermes-Entwicklungsbuild und lokales Metro genügen. Du brauchst weder Agent noch native Änderungen.",
    ),
    ["renders", "network", "profile"],
    section(
      "attach",
      t(
        "1. Attach to a device",
        "1. Подключитесь к устройству",
        "1. Gerät verbinden",
      ),
      t(
        "Start Metro and open your app on a simulator, emulator or connected device. Choose Developer → Debugger in Pulse RN. Enter the Metro port (usually 8081) and refresh the list. Select the app on the right device and click Attach.",
        "Запустите Metro и откройте приложение на симуляторе, эмуляторе или подключённом устройстве. В Pulse RN откройте Developer → Debugger. Укажите порт Metro (обычно 8081) и обновите список. Выберите приложение на нужном устройстве и нажмите Attach.",
        "Starte Metro und öffne deine App im Simulator, im Emulator oder auf einem verbundenen Gerät. Öffne in Pulse RN Developer → Debugger. Gib den Metro-Port ein (meist 8081) und aktualisiere die Liste. Wähle die App auf dem richtigen Gerät und klicke auf Attach.",
      ),
      t(
        "Choose one target at a time. If the list is empty, confirm that the app is running a development build and Metro is available on this computer. Older targets may require closing another debugger first.",
        "Отладчик работает с одним приложением за раз. Если список пуст, проверьте, что запущена отладочная сборка и Metro доступен на этом компьютере. Для старых версий React Native может понадобиться закрыть другой отладчик.",
        "Wähle jeweils ein Ziel. Bleibt die Liste leer, prüfe, ob ein Entwicklungsbuild läuft und Metro auf diesem Rechner erreichbar ist. Bei älteren Versionen musst du eventuell zuerst einen anderen Debugger schließen.",
      ),
    ),
    section(
      "breakpoints",
      t(
        "2. Pause on a line",
        "2. Остановитесь на строке",
        "2. An einer Zeile anhalten",
      ),
      t(
        "Find a file with `Ctrl/⌘ P`. Use `Ctrl/⌘ G` to jump to a line. Click its number or press `F9` on the selected line, then trigger the action in your app. Click the number again to remove the breakpoint. Use Clear to remove them all.",
        "Найдите файл через `Ctrl/⌘ P`. Для перехода к строке нажмите `Ctrl/⌘ G`. Нажмите номер строки или `F9` на выбранной строке и повторите действие в приложении. Ещё одно нажатие убирает точку. Кнопка Clear удаляет все точки.",
        "Suche mit `Ctrl/⌘ P` nach einer Datei und springe mit `Ctrl/⌘ G` zur Zeile. Klicke auf die Zeilennummer oder drücke `F9` in der ausgewählten Zeile. Löse die Aktion in der App aus. Ein weiterer Klick entfernt den Haltepunkt. Clear entfernt alle Haltepunkte.",
      ),
      t(
        "Pulse RN uses Metro source maps for original JS, TS and TSX files. Pick an executable line. Hermes can move a breakpoint to the next statement. If the map or source text is missing, choose a file marked Generated.",
        "Pulse RN использует карты исходников Metro, чтобы показывать JS, TS и TSX. Выбирайте строку с исполняемым кодом. Hermes может перенести остановку к следующей инструкции. Если карта или исходный текст недоступны, откройте файл с пометкой Generated.",
        "Pulse RN nutzt die Source Maps von Metro für JS-, TS- und TSX-Dateien. Wähle eine ausführbare Zeile. Hermes kann den Haltepunkt zur nächsten Anweisung verschieben. Fehlen die Source Map oder der Quelltext, öffne eine Datei mit der Markierung Generated.",
      ),
    ),
    section(
      "steps",
      t(
        "3. Step and inspect",
        "3. Выполняйте код по шагам",
        "3. Code schrittweise prüfen",
      ),
      t(
        "`F8` pauses or resumes. `F10` steps over a call. `F11` enters it. `Shift F11` returns to the caller. On Mac you may need Fn. The toolbar also offers these controls and a pause-on-exception setting.",
        "`F8` ставит на паузу и продолжает. `F10` выполняет шаг без входа в функцию. `F11` входит в функцию. `Shift F11` возвращает в вызывающую функцию. На Mac может понадобиться Fn. На панели есть те же кнопки и настройка остановки на исключениях.",
        "`F8` pausiert oder setzt fort. `F10` führt einen Aufruf aus, `F11` springt hinein und `Shift F11` kehrt zum Aufrufer zurück. Auf dem Mac brauchst du eventuell Fn. In der Werkzeugleiste findest du dieselben Aktionen und die Option, bei Ausnahmen anzuhalten.",
      ),
      t(
        "Select a frame in Call stack. Expand an object in Variables or type an expression like `cart.count` into Evaluate in frame and press Enter. Expressions run in your app and can change its state. Source code and variable values are not stored in the session database.",
        "Выберите кадр в Call stack. Раскройте объект в Variables или введите выражение вроде `cart.count` в Evaluate in frame и нажмите Enter. Выражение выполняется в приложении и может изменить его состояние. Отладчик не записывает исходники и значения переменных в базу сессий.",
        "Wähle einen Eintrag in Call stack. Klappe ein Objekt in Variables auf oder gib in Evaluate in frame einen Ausdruck wie `cart.count` ein und drücke Enter. Ausdrücke laufen in deiner App und können deren Zustand ändern. Quellcode und Variablenwerte werden nicht in der Sitzungsdatenbank gespeichert.",
      ),
      t(
        "Click Detach or leave Debugger to disconnect and resume execution. Breakpoints belong to this connection. Detach before measuring performance so pauses do not skew results.",
        "Чтобы продолжить работу приложения и отключиться, нажмите Detach или перейдите в другой раздел. Точки останова действуют в рамках текущего подключения. Перед замерами производительности отключите отладчик, чтобы паузы не влияли на результаты.",
        "Klicke auf Detach oder verlasse den Debugger, um die Ausführung fortzusetzen und die Verbindung zu trennen. Haltepunkte gelten für die aktuelle Verbindung. Trenne sie vor Leistungsmessungen, damit Pausen die Ergebnisse nicht verfälschen.",
      ),
    ),
  ),
  guide(
    "renders",
    1,
    t("Component renders", "Рендеры компонентов", "Komponenten-Renderings"),
    t(
      "Find out why a React component re-rendered. Use inspect or enable renders in light mode to read React commits through the DevTools hook.",
      "Узнайте, почему компонент React отрисовался повторно. Выберите inspect или включите renders в light для анализа коммитов React через DevTools hook.",
      "Finde die Ursache für erneute Renderings. Nutze inspect oder aktiviere renders im Modus light, um React-Commits über den DevTools-Hook zu lesen.",
    ),
    ["agent", "state", "profile"],
    section(
      "commit",
      t("Find an update", "Поиск обновления", "Update finden"),
      t(
        "Open Re-renders and choose a component. Check mounts, updates, average, total and p95. Select a row to isolate an instance and commit. Check props, state, hooks, context, ref and parent.",
        "Откройте Re-renders и выберите компонент. Проверьте монтирования, обновления, среднее, сумму и p95. Нажмите строку для конкретного экземпляра и коммита. Проверьте props, state, хуки, контекст, ref и родителя.",
        "Wähle unter Re-renders eine Komponente. Prüfe Mounts, Updates, Mittelwert, Summe und p95. Eine Zeile zeigt Instanz und Commit. Prüfe Props, Zustand, Hooks, Kontext, Ref und Elternkomponente.",
      ),
      t(
        "Scroll through the component’s commits. Use All phases below the list to isolate `mount` or `update` and Hide matching to exclude a recurring trigger. Click a commit to see the preceding 500 ms.",
        "Прокручивайте историю рендеров компонента. В All phases под списком выберите `mount` или `update`. Чтобы скрыть повторяющуюся причину рендера, введите её в Hide matching. Нажмите на коммит, чтобы увидеть события за предшествующие 500 мс.",
        "Scrolle durch die Commits der Komponente. Wähle unter All phases die Phase `mount` oder `update`. Blende wiederkehrende Auslöser über Hide matching aus. Ein Klick auf einen Commit zeigt die vorherigen 500 ms.",
      ),
    ),
    section(
      "detail",
      t("Check references", "Проверка ссылок", "Referenzen prüfen"),
      js(
        "const options = {\n  mode: 'profile' as const,\n  profileComponent: (name: string) => name === 'CartItem',\n}",
      ),
      t(
        "Pass these options to start. A new reference with similar values can point to avoidable work. Duration includes children. Self time is estimated. Missing profiling fields or an unavailable hook limit the details. Nearby events suggest where to investigate.",
        "Передайте настройки в start. Новая ссылка с похожими значениями может объяснить лишнюю работу. Длительность включает дочерние элементы, собственное время оценочное. Детали зависят от хука и полей профилирования. Соседние события подсказывают, что проверить.",
        "Übergib diese Optionen an start. Neue Referenzen mit ähnlichen Werten können unnötige Arbeit auslösen. Die Dauer enthält Kindkomponenten. Die Eigenzeit ist geschätzt. Details hängen vom Hook und den Profildaten ab. Zeitlich nahe Ereignisse liefern Hinweise.",
      ),
    ),
  ),

  guide(
    "memory",
    1,
    t("Memory and FPS", "Память и FPS", "Speicher und FPS"),
    t(
      "Track JavaScript heap growth and frame rate in Pulse RN. Compare JS and UI callbacks with Reanimated 3 and check which source supplied each sample.",
      "Проверьте рост памяти в куче JavaScript и падение FPS. Сравните частоту вызовов JS и UI с Reanimated 3 и уточните источник каждого замера в Pulse RN.",
      "Verfolge JS-Heap und Bildrate in Pulse RN. Vergleiche mit Reanimated 3 die Aufrufraten von JS- und UI-Callbacks und prüfe die Messquellen.",
    ),
    ["overview", "profile", "timeline"],
    section(
      "js",
      t("JavaScript thread", "Поток JavaScript", "JavaScript-Thread"),
      t(
        "The agent samples requestAnimationFrame and JS heap when available. Startup uses rnStartupTiming or the time from agent start to the first JS frame. `thread: true` reports timer delays from 50 ms to under 5 s.",
        "Агент замеряет requestAnimationFrame и доступный JS heap. Для старта берёт rnStartupTiming или время от включения агента до первого JS-кадра. `thread: true` отмечает задержки таймера от 50 мс до 5 с.",
        "Der Agent misst requestAnimationFrame und, wenn verfügbar, den JS-Heap. Die Startzeit stammt aus rnStartupTiming oder reicht vom Agent-Start bis zum ersten JS-Frame. `thread: true` erfasst Timer-Verzögerungen ab 50 ms und unter 5 s.",
      ),
    ),
    section(
      "frames",
      t("JS and UI frame rates", "Частота кадров JS и UI", "JS- und UI-Bildrate"),
      t(
        "Memory & FPS shows the latest JS callback rate, the session mean and minimum, and the last 60 seconds. With Reanimated 3 and its Babel plugin, render PulseUIFrames once near the root for separate UI samples. Both measure callbacks over about a second. DevTools can use a different time window. Memory is shown only when the runtime reports it.",
        "В Memory & FPS видны последний замер JS FPS, среднее, минимум и график за 60 секунд. Если установлен Reanimated 3 с Babel-плагином, добавьте PulseUIFrames один раз в корень для отдельного UI FPS. Считаются вызовы за интервал около секунды. Окно замера в DevTools может отличаться. Память видна, если движок передаёт её размер.",
        "Memory & FPS zeigt die letzte JS-Bildrate, Mittelwert, Minimum und den Verlauf der letzten 60 Sekunden. Mit Reanimated 3 und dem Babel-Plugin genügt einmal PulseUIFrames an der Wurzel für UI-Werte. Beide zählen Aufrufe über etwa eine Sekunde. DevTools kann ein anderes Zeitfenster nutzen. Speicherwerte hängen von der Laufzeit ab.",
      ),
      js("const Frames = __DEV__ ? require('@madreir/react-native-pulse/reanimated').PulseUIFrames : null\n\n{Frames && pulse ? <Frames pulse={pulse} /> : null}"),
    ),
    section(
      "checkpoints",
      t("Investigate retention", "Поиск утечек", "Speicherwachstum prüfen"),
      t(
        "Call release after the real cleanup. Repeat the same flow at least four times. Compare checkpoints in Memory & FPS. Sustained growth warrants a heap investigation.",
        "Вызовите release после реальной отписки. Повторите один сценарий минимум четыре раза. В Memory & FPS сравните контрольные точки. При устойчивом росте стоит проверить heap.",
        "Rufe release nach dem Abmelden auf. Wiederhole denselben Ablauf mindestens viermal. Vergleiche die Messpunkte in Memory & FPS. Anhaltendes Wachstum ist ein Grund für eine Heap-Analyse.",
      ),
      js(
        "const release = pulse?.track('Cart subscription')\n// …\nrelease?.()\npulse?.checkpoint('After cart')",
      ),
    ),
    section(
      "android",
      t("Android without JS", "Android без JS", "Android ohne JS"),
      t(
        "From the extracted folder, use ADB with an installed app. This command force-stops the process and discards unsaved work. It records launch time, process PSS, HWUI frame estimates and available deadline misses for 60 seconds.",
        "В распакованной папке запустите команду для установленного приложения с ADB. Она принудительно остановит процесс. Несохранённые данные потеряются. За 60 секунд запишутся запуск, PSS процесса, оценка FPS по HWUI и доступные пропуски дедлайнов.",
        "Nutze im entpackten Ordner ADB mit einer installierten App. Der Befehl beendet den Prozess und verwirft ungespeicherte Daten. Er erfasst Startzeit, Prozess-PSS, geschätzte HWUI-FPS und verfügbare Fristüberschreitungen für 60 Sekunden.",
      ),
      shell("./pulse-rn android com.example.shop v1 60"),
    ),
  ),
  guide(
    "network",
    1,
    t("Network and errors", "Сеть и ошибки", "Netzwerk und Fehler"),
    t(
      "Inspect fetch and XHR requests, WebSocket messages and errors. Select Network and Errors in Timeline or open Top endpoints to find slow API calls.",
      "Проверьте запросы fetch и XHR, сообщения WebSocket и ошибки. В Timeline включите Network и Errors, а в Top endpoints найдите медленные запросы API.",
      "Prüfe fetch- und XHR-Anfragen, WebSocket-Nachrichten und Fehler. Wähle Network und Errors in der Timeline oder suche in Top endpoints nach langsamen API-Aufrufen.",
    ),
    ["privacy", "profile", "timeline"],
    section(
      "request",
      t("Inspect a response", "Анализ ответа", "Antwort untersuchen"),
      t(
        "Fetch and XHR expose method, URL, status, duration and available headers. `bodies: true` adds supported request and response bodies. GraphQL operation names help sort calls. Review copied cURL before running it.",
        "Для fetch и XHR видны метод, URL, статус, время и доступные заголовки. `bodies: true` добавит поддерживаемые тела запросов и ответов. Для GraphQL доступны имена операций. Проверяйте cURL перед исполнением.",
        "Fetch und XHR liefern Methode, URL, Status, Dauer und verfügbare Header. `bodies: true` ergänzt unterstützte Anfrage- und Antwortinhalte. GraphQL-Operationsnamen helfen beim Zuordnen. Prüfe cURL vor der Ausführung.",
      ),
      t(
        "Search up to 5,000 requests per session, including captured bodies. Rust returns short previews as you scroll. Open a row for headers and bodies. Top endpoints groups calls by method and URL. HAR exports all retained requests, including those hidden by filters.",
        "Поиск работает по последним 5 000 запросов сессии, включая записанные тела. При прокрутке Rust отдаёт краткие строки. Откройте строку для просмотра заголовков и тел. Top endpoints группирует вызовы по методу и URL. В HAR попадут все сохранённые запросы, включая скрытые фильтрами.",
        "Durchsuche bis zu 5.000 Anfragen pro Sitzung einschließlich erfasster Inhalte. Rust liefert beim Scrollen kurze Vorschauen. Öffne eine Zeile für Header und Inhalte. Top endpoints gruppiert nach Methode und URL. Der HAR-Export enthält alle gespeicherten Anfragen, auch die ausgefilterten.",
      ),
      t(
        "Below Timeline, select an HTTP method or `failed` to see transport failures and HTTP status codes from 400. Type a host in Hide matching to remove its traffic from the view. In WebSocket, filter by direction.",
        "Под лентой Timeline выберите метод HTTP или `failed`, чтобы оставить сбои соединения и ответы с кодом от 400. Введите домен в Hide matching, чтобы скрыть запросы к нему. В WebSocket можно отобрать сообщения по направлению.",
        "Wähle unter der Timeline eine HTTP-Methode oder `failed` für Verbindungsfehler und HTTP-Statuscodes ab 400. Gib in Hide matching einen Host ein, um seine Anfragen auszublenden. In WebSocket kannst du nach Richtung filtern.",
      ),
      t(
        "In light mode, pass `bodies: true` and repeat the request with test data. Older recordings only contain the fields that reached Pulse RN. A GET request can have no body. A 204 response has no content. Status 0 means no HTTP response was available.",
        "В режиме light включите `bodies: true` и повторите запрос на тестовых данных. В старых записях есть только те поля, которые получил Pulse RN. У GET-запроса может не быть тела, у ответа 204 его нет. Статус 0 означает, что HTTP-ответ не получен.",
        "Aktiviere im Light-Modus `bodies: true` und wiederhole die Anfrage mit Testdaten. Ältere Aufzeichnungen enthalten nur die übermittelten Felder. GET-Anfragen können ohne Inhalt auskommen. Eine 204-Antwort hat keinen Inhalt. Status 0 bedeutet, dass keine HTTP-Antwort vorlag.",
      ),
      t(
        "Native-only traffic, binary and large payloads may be missing. Enable `sockets: true` before opening a WebSocket to see sent and received messages.",
        "Трафик из нативного кода, бинарные и большие тела могут отсутствовать. Для отправленных и полученных сообщений включите `sockets: true` до открытия WebSocket.",
        "Rein nativer Verkehr, Binärdaten und große Inhalte können fehlen. Aktiviere `sockets: true` vor dem Öffnen eines WebSockets, um gesendete und empfangene Nachrichten zu sehen.",
      ),
    ),
    section(
      "mock",
      t("Simulate an outage", "Имитация сбоя", "Ausfall simulieren"),
      t(
        "Pass `allowMocks: true` to start in a test build. Set one exact fetch method and URL in Timeline. Use status 0 for offline or add up to 30 seconds of latency. Changes and Remove mock take effect on the next successful batch.",
        "В тестовой сборке передайте `allowMocks: true` в start. В Timeline задайте одну пару метода и точного URL для fetch. Статус 0 имитирует отсутствие сети, задержка до 30 секунд. Изменение и Remove mock применятся со следующей успешной отправкой событий.",
        "Übergib `allowMocks: true` in einem Testbuild. Wähle in der Timeline eine exakte Kombination aus fetch-Methode und URL. Status 0 simuliert fehlendes Netz, die Verzögerung beträgt bis zu 30 Sekunden. Änderungen und Remove mock greifen mit der nächsten erfolgreichen Übertragung.",
      ),
    ),
    section(
      "errors",
      t("Catch exceptions", "Обработка исключений", "Ausnahmen erfassen"),
      t(
        "Use the checkboxes under Timeline to show or hide Network, Local JS, Redux, Console, Promise and Native. They also filter the groups of repeated messages. Native covers imported crash reports. Use `captureError` in a catch block or Error Boundary for handled failures. A crash can interrupt delivery.",
        "Под лентой Timeline отключите ненужные источники — Network, Local JS, Redux, Console, Promise или Native. Выбор действует и на группы повторяющихся сообщений. В Native попадают импортированные отчёты о сбоях. В catch или Error Boundary вызовите `captureError` для обработанной ошибки. При аварийном выходе отправка может прерваться.",
        "Blende unter der Timeline die Quellen Network, Local JS, Redux, Console, Promise und Native einzeln ein oder aus. Die Auswahl filtert auch Gruppen wiederholter Meldungen. Native enthält importierte Absturzberichte. Melde behandelte Fehler mit `captureError` in catch oder einer Error Boundary. Ein Absturz kann die Übertragung unterbrechen.",
      ),
      t(
        "Select a row in Timeline → Errors to read the message and available stack trace. For a failed HTTP request, Related request shows the recorded response headers and body alongside the request. This requires the matching network event to still be in the session.",
        "Выберите строку в Timeline → Errors, чтобы прочитать сообщение и доступный стек вызовов. У ошибок HTTP раздел Related request показывает записанные заголовки и тело ответа вместе с запросом, если он ещё хранится в сессии.",
        "Öffne in Timeline → Errors einen Eintrag, um die Meldung und den verfügbaren Stacktrace zu lesen. Bei HTTP-Fehlern zeigt Related request die Anfrage sowie die erfassten Header und den Inhalt der Antwort, solange die Anfrage in der Sitzung gespeichert ist.",
      ),
      js("pulse?.captureError(error, 'Checkout')"),
    ),
  ),
  guide(
    "state",
    1,
    t("State managers", "Менеджеры состояния", "Zustandsverwaltung"),
    t(
      "Inspect live Redux, Zustand and other stores in State. Select State in Timeline to trace the actions that changed your React Native app.",
      "Откройте State, чтобы проверить текущее состояние Redux, Zustand и других сторов. Отметьте State в Timeline для просмотра истории действий.",
      "Prüfe Redux, Zustand und weitere Stores live unter State. Aktiviere State in der Timeline, um die Aktionen in deiner React-Native-App nachzuvollziehen.",
    ),
    ["renders", "storage", "plugins"],
    section(
      "tree",
      t("Current state", "Текущее состояние", "Aktueller Zustand"),
      t(
        "Live trees require the desktop app, `__DEV__` and a loopback connection. Expand a key to fetch its children. The agent skips getters and masks sensitive fields. Live preview works in light mode. Explicit `stateValues: false` also disables preview unless `liveState: true` is set. Use `allowStatePath` to restrict branches. Live snapshots stay out of recordings.",
        "Для дерева нужны десктопное приложение, `__DEV__` и локальное подключение. Раскройте ключ, чтобы запросить дочерние ветви. Агент пропускает геттеры и маскирует чувствительные поля. Дерево работает в light. Явное `stateValues: false` отключает и просмотр, вернуть только его можно через `liveState: true`. Ограничивайте ветви через `allowStatePath`. Живые снимки не попадают в историю.",
        "Live-Daten erfordern die Desktop-App, `__DEV__` und eine Loopback-Verbindung. Öffne einen Schlüssel, um Unterzweige anzufordern. Getter werden übersprungen und sensible Felder maskiert. Die Ansicht funktioniert im Light-Modus. Bei `stateValues: false` ist sie nur mit `liveState: true` aktiv. Begrenze Zweige mit `allowStatePath`. Live-Aufnahmen bleiben außerhalb der Datenbank.",
      ),
      js("const unsubscribe = pulse?.inspectState('Cart', () => cart.getState())\npulse?.mobx(spy, () => toJS(store))"),
    ),
    section(
      "instances",
      t("Separate stores", "Разделение сторов", "Stores unterscheiden"),
      js(
        "const off = pulse?.scope('Checkout').zustand(useCheckout)\npulse?.scope('Catalog').query(queryClient)",
      ),
      t(
        "Even two Zustand stores can have separate scopes. Light mode keeps field names. Enable stateValues only on test data. Call `off?.()` to unsubscribe.",
        "Даже двум сторам Zustand можно дать разные имена через scope. В light сохраняются названия полей. Включайте stateValues только на тестовых данных. Для отписки вызовите `off?.()`.",
        "Auch zwei Zustand-Stores erhalten eigene Namen per scope. Light zeichnet Feldnamen auf. Nutze stateValues nur mit Testdaten. `off?.()` beendet das Abonnement.",
      ),
    ),
    section(
      "adapters",
      t("Available adapters", "Доступные адаптеры", "Verfügbare Adapter"),
      t(
        "Add Redux middleware in configureStore. Pick the other subscriptions you need after creating their store, query, actor or form.",
        "Добавьте middleware Redux в configureStore. Из остальных подписок выберите нужные после создания стора, запроса, актора или формы.",
        "Ergänze die Redux-Middleware in configureStore. Wähle die übrigen Abonnements nach dem Erstellen von Store, Abfrage, Actor oder Formular.",
      ),
      t(
        "With `pulse.redux` and errors enabled, the agent reports exceptions thrown by reducers or downstream middleware, rejected Redux Toolkit actions and actions with `error: true` or an Error object. The Redux entry includes the action type and available error message and stack. It omits the action payload.",
        "При подключённом `pulse.redux` агент фиксирует исключения в редьюсерах и следующих middleware, отклонённые действия Redux Toolkit и действия с `error: true` или объектом Error. В Timeline → Errors → Redux видны тип действия, а при наличии и сообщение со стеком вызовов. Содержимое payload в запись ошибки не копируется. Отключить сбор ошибок можно через `errors: false`.",
        "Wenn `pulse.redux` und die Fehlererfassung aktiv sind, meldet der Agent Ausnahmen aus Reducern und nachfolgender Middleware, abgelehnte Redux-Toolkit-Aktionen und Aktionen mit `error: true` oder einem Error-Objekt. Der Redux-Eintrag enthält den Aktionstyp und, falls verfügbar, Meldung und Stacktrace. Die Payload wird nicht in den Fehlereintrag kopiert.",
      ),
      js(`middleware: getDefault => pulse
  ? getDefault().concat(pulse.redux)
  : getDefault()`),
      js(`pulse?.zustand(useCart, 'Cart')
pulse?.query(queryClient) // TanStack Query
pulse?.mobx(spy) // MobX
pulse?.jotai(store, cartAtom, 'Cart')
pulse?.apollo(client, PRODUCTS_QUERY, variables)
pulse?.xstate(actor)
pulse?.form(form) // React Hook Form`),
      t(
        "Timeline → Session summary pairs a render with the nearest preceding action within 150 ms. Reproduce the change to verify causality.",
        "Timeline → Session summary связывает обновление с ближайшим действием за предыдущие 150 мс. Для проверки причины воспроизведите изменение отдельно.",
        "Timeline → Session summary ordnet ein Update der letzten Aktion innerhalb von 150 ms zu. Wiederhole die Änderung, um die Ursache zu prüfen.",
      ),
    ),
  ),
  guide(
    "storage",
    1,
    t("Storage history", "История хранилищ", "Speicherverlauf"),
    t(
      "Trace AsyncStorage and MMKV reads and writes in one session. Name each library in your shared storage service and call it through the returned wrapper.",
      "Отслеживайте чтение и запись в AsyncStorage и MMKV в одной сессии. Задайте библиотекам имена в общем сервисе хранилищ и вызывайте их через полученные обёртки.",
      "Verfolge Lese- und Schreibzugriffe auf AsyncStorage und MMKV in einer Sitzung. Benenne jede Bibliothek im Speicherdienst und nutze die zurückgegebenen Wrapper.",
    ),
    ["secure", "state", "privacy"],
    section(
      "two",
      t("Two libraries", "Две библиотеки", "Zwei Bibliotheken"),
      t(
        "If both packages are already installed, put this module next to inspector.ts. Import auth and settings in the app. No additional native module is required for history.",
        "Если обе библиотеки уже установлены, положите модуль рядом с inspector.ts. Импортируйте auth и settings в приложении. Для истории дополнительный нативный модуль не нужен.",
        "Sind beide Pakete installiert, lege dieses Modul neben inspector.ts ab. Importiere auth und settings in der App. Für den Verlauf ist kein weiteres natives Modul erforderlich.",
      ),
      js(`import { Platform } from 'react-native'
import * as Keychain from 'react-native-keychain'
import * as SecureStore from 'expo-secure-store'
import { pulse } from './inspector'

const area = Platform.OS === 'ios' ? 'keychain' : 'keystore'
export const auth = pulse?.observeStorage(Keychain, {
  area, name: 'Auth · Keychain',
}) ?? Keychain

export const settings = pulse?.observeStorage(SecureStore, {
  area, name: 'App · SecureStore',
}) ?? SecureStore`),
      js(
        "await auth.hasGenericPassword()\nawait settings.getItemAsync('theme')",
      ),
    ),
    section(
      "history",
      t("Read the history", "Как читать историю", "Verlauf lesen"),
      t(
        "Check Storage in Timeline and search by library name. Each row shows the completion time, method, result and duration. OK includes normal false or null returns. The last 500 operations are shared across libraries.",
        "Отметьте Storage в Timeline и введите имя библиотеки в поиске. В строке видны время завершения, метод, результат и длительность. OK включает штатный возврат false или null. Лимит в 500 последних операций общий для библиотек.",
        "Aktiviere Storage in der Timeline und suche nach der Bibliothek. Jede Zeile zeigt Zeitpunkt, Methode, Ergebnis und Dauer. OK umfasst reguläre Rückgaben von false oder null. Alle Bibliotheken teilen sich die letzten 500 Vorgänge.",
      ),
      t(
        "Direct imports elsewhere and native calls bypass the wrapper. The area selects the tab. A snapshot cannot identify the original writer of an existing item.",
        "Прямые импорты в других файлах и нативные вызовы обойдут обёртку. Поле area задаёт вкладку. По снимку уже существующей записи определить её автора нельзя.",
        "Direkte Importe und native Aufrufe umgehen den Wrapper. area wählt den Reiter. Aus einer Momentaufnahme lässt sich der ursprüngliche Verfasser eines Eintrags nicht ableiten.",
      ),
    ),
    section(
      "observed",
      t("Storage tree", "Дерево хранилища", "Speicherbaum"),
      t(
        "Storage keeps up to 256 recently observed keys per ordinary library. `values: true` also stores ordinary values in history. For a current snapshot, provide `previewEntries`. Give each library a distinct name.",
        "В Storage видно до 256 недавно замеченных ключей обычной библиотеки. Опция `values: true` запишет обычные значения и в историю. Для актуального снимка передайте `previewEntries`. Задайте каждой библиотеке своё имя.",
        "Storage zeigt bis zu 256 zuletzt beobachtete Schlüssel je Bibliothek. `values: true` speichert ungeschützte Werte auch im Verlauf. Für aktuelle Daten nutze `previewEntries` und einen eigenen Namen pro Bibliothek.",
      ),
    ),
    section(
      "plain",
      t(
        "AsyncStorage and MMKV",
        "AsyncStorage и MMKV",
        "AsyncStorage und MMKV",
      ),
      js(
        "const undo = pulse?.storage(mmkv, { name: 'Preferences' })\npulse?.storage(AsyncStorage, { name: 'Cache' })",
      ),
      t(
        "This wraps writable methods in place. Pass `methods` for custom names. Ordinary values are off by default. For sensitive storage always set the secure area.",
        "Это оборачивает изменяемые методы на месте. Для нестандартных имён укажите `methods`. Значения по умолчанию выключены. Для защищённого хранилища всегда задавайте соответствующую область.",
        "Dies umschließt beschreibbare Methoden direkt. Eigene Namen gehören in `methods`. Werte bleiben standardmäßig aus. Gib für sensible Speicher immer den geschützten Bereich an.",
      ),
    ),
  ),
  guide(
    "secure",
    1,
    t("Keychain and Keystore", "Keychain и Keystore", "Keychain und Keystore"),
    t(
      "Inspect metadata available to this app. Passwords, tokens and key bytes are excluded.",
      "Просматривайте доступные приложению метаданные. Пароли, токены и байты ключей исключены.",
      "Sieh Metadaten ein, auf die die App zugreifen kann. Passwörter, Tokens und Schlüsselmaterial bleiben ausgeschlossen.",
    ),
    ["storage", "privacy"],
    section(
      "preview",
      t("Test entries", "Тестовые записи", "Testeinträge"),
      t(
        "Enable `dangerAccess: true` in start only in local development. Supply a separate `previewEntries` reader for each library. In Storage → Keychain or Keystore, select Show development values. Values hide after 60 seconds, on navigation or loss of focus. Only return non-secret test data. Pulse does not enumerate system credentials or export private keys.",
        "Включите `dangerAccess: true` в start только для локальной разработки. Передайте каждой библиотеке свою функцию `previewEntries`. В Storage → Keychain или Keystore нажмите «Показать тестовые значения». Данные скроются через 60 секунд, при уходе с экрана или потере фокуса. Возвращайте только несекретные тестовые данные. Pulse не перебирает системные пароли и не извлекает закрытые ключи.",
        "Aktiviere `dangerAccess: true` in start nur für lokale Entwicklung. Gib jeder Bibliothek eine eigene Funktion `previewEntries`. Öffne Storage → Keychain oder Keystore und blende die Testwerte ein. Nach 60 Sekunden, bei Navigation oder Fokusverlust werden sie ausgeblendet. Nutze nur unkritische Testdaten. Pulse liest keine Systempasswörter oder privaten Schlüssel aus.",
      ),
      js("pulse?.storage(testLibrary, {\n  name: 'Test preferences', area: 'keychain',\n  previewEntries: async () => ({theme: await testLibrary.getItem('theme')}),\n})"),
    ),
    section(
      "ios",
      t("iOS services", "Сервисы iOS", "iOS-Dienste"),
      t(
        "Call this from a debug button with a Keychain provider supporting getAllGenericPasswordServices. It lists generic password services.",
        "Вызовите из отладочной кнопки с провайдером Keychain, который поддерживает getAllGenericPasswordServices. Получите список сервисов generic password.",
        "Nutze eine Debug-Schaltfläche und einen Keychain-Anbieter mit getAllGenericPasswordServices. So erhältst du eine Liste der Dienste für generische Passwörter.",
      ),
      js("await pulse?.keychain(Keychain, { name: 'Auth · Keychain' })"),
    ),
    section(
      "native",
      t(
        "Optional native snapshot",
        "Нативный снимок по запросу",
        "Optionale native Momentaufnahme",
      ),
      t(
        "Install the module from the extracted archive and rebuild the debug app. Run the second command only for iOS.",
        "Установите модуль из архива и пересоберите отладочное приложение. Вторая команда нужна только на iOS.",
        "Installiere das Modul aus dem Archiv und erstelle den Debug-Build neu. Der zweite Befehl gilt nur für iOS.",
      ),
      shell(
        'npm install --install-links "/path/to/Pulse RN/native/secure"\n(cd ios && pod install)',
      ),
      js(`if (pulse) {
  await require('pulse-rn-secure-metadata')
    .snapshot(pulse, { name: 'System' })
}`),
      t(
        "iOS returns visible item attributes. Android shows metadata for app keys. A key may protect multiple records. The latest snapshot shows up to 100 rows per provider. Labels like #1 apply within one snapshot. `showNames: true` reveals available names. Use only with test data.",
        "iOS возвращает доступные атрибуты записей. Android показывает метаданные ключей приложения. Один ключ может защищать несколько записей. В последнем снимке до 100 строк на источник. Метки вида #1 действуют в пределах снимка. `showNames: true` раскрывает доступные имена. Используйте только тестовые данные.",
        "iOS liefert sichtbare Attribute. Android zeigt Metadaten der App-Schlüssel. Ein Schlüssel kann mehrere Einträge schützen. Der letzte Stand enthält bis zu 100 Zeilen je Quelle. Nummern wie #1 gelten für eine Momentaufnahme. `showNames: true` zeigt verfügbare Namen. Nutze nur Testdaten.",
      ),
    ),
  ),

  guide(
    "profile",
    1,
    t("Hermes and crashes", "Hermes и сбои", "Hermes und Abstürze"),
    t(
      "Import a Hermes or CDP CPU profile and explore the flamegraph. Open Profiler in a real session to load a profile or native crash report up to 16 MiB.",
      "Изучите профиль CPU из Hermes или CDP на диаграмме Flamegraph. Откройте Profiler в реальной сессии и загрузите профиль или отчёт о сбое до 16 МиБ.",
      "Untersuche ein CPU-Profil aus Hermes oder CDP im Flamegraph. Importiere im Profiler einer echten Sitzung ein Profil oder einen Absturzbericht bis 16 MiB.",
    ),
    ["network", "memory"],
    section(
      "cpu",
      t("Read a flamegraph", "Чтение flamegraph", "Flamegraph lesen"),
      t(
        "Import a CDP CPU profile or a Hermes profile with stackFrames and samples. Width reflects sample count. Click a block to zoom. For a Metro target exposing Profiler, list targets first and replace TARGET_ID below. Use Node.js 22+ in the extracted folder.",
        "Загрузите профиль CPU в формате CDP или Hermes со stackFrames и samples. Ширина блока отражает число сэмплов. Нажмите блок для увеличения. Если цель Metro поддерживает Profiler, выведите список и подставьте TARGET_ID. Запускайте из папки архива с Node.js 22+.",
        "Importiere ein CDP-CPU-Profil oder ein Hermes-Profil mit stackFrames und samples. Die Breite zeigt die Anzahl der Samples. Klicke zum Vergrößern. Unterstützt das Metro-Ziel Profiler, liste zuerst die Ziele auf und ersetze TARGET_ID. Nutze Node.js 22+ im entpackten Ordner.",
      ),
      shell(
        "node scripts/capture.mjs\nnode scripts/capture.mjs TARGET_ID 10 cpu.cpuprofile\n./pulse-rn import SESSION_ID cpu cpu.cpuprofile",
      ),
    ),
    section(
      "crash",
      t(
        "Native crash reports",
        "Нативные отчёты о сбоях",
        "Native Absturzberichte",
      ),
      t(
        "Import an iOS .ips report or an Android crash or ANR log. Check Timeline → Errors. Collect and symbolicate system logs separately. Remove private data first.",
        "Импортируйте iOS .ips или журнал Android со сбоем или ANR. Проверьте Timeline → Errors. Системные журналы собираются и символицируются отдельно. Удалите личные данные до загрузки.",
        "Importiere einen iOS-Bericht im .ips-Format oder ein Android-Absturz- oder ANR-Protokoll. Prüfe Timeline → Errors. Sammle und symbolisiere Systemberichte separat. Entferne vorher private Daten.",
      ),
      shell("./pulse-rn import SESSION_ID crash crash.ips"),
    ),
  ),
  guide(
    "automation",
    2,
    t("Scenarios and CI", "Сценарии и CI", "Szenarien und CI"),
    t(
      "Use the standalone CLI to repeat flows and check performance budgets in CI.",
      "Отдельный CLI повторяет сценарии и проверяет пороги в CI.",
      "Mit der separaten CLI wiederholst du Abläufe und prüfst Grenzwerte in der CI.",
    ),
    ["overview", "mcp", "plugins"],
    section(
      "cli",
      t("Choose a database", "Выберите базу", "Datenbank auswählen"),
      t(
        "Run `./pulse-rn` in the extracted folder (`pulse-rn.exe` on Windows). The Mac DMG installs the CLI inside `/Applications/Pulse RN.app/Contents/MacOS/`. To build just the CLI, run `cargo build --release --locked` at the repository root.",
        "Запускайте `./pulse-rn` из распакованной папки, на Windows используйте `pulse-rn.exe`. После установки из DMG на Mac CLI лежит в `/Applications/Pulse RN.app/Contents/MacOS/`. Собрать только CLI можно командой `cargo build --release --locked` из корня репозитория.",
        "Starte `./pulse-rn` im entpackten Ordner, unter Windows `pulse-rn.exe`. Nach der Installation per DMG liegt die CLI unter `/Applications/Pulse RN.app/Contents/MacOS/`. Nur die CLI baust du mit `cargo build --release --locked` im Projektstamm.",
      ),
      t(
        "For desktop sessions, select Inspector → Show data folder and set `PULSE_DB` to the full path of `pulse.sqlite`. The CLI defaults to the current folder. For headless recording, run `./pulse-rn serve` in another terminal with the same database. Only one collector can use port 7391.",
        "Для работы с записями приложения выберите Inspector → Show data folder и укажите полный путь к `pulse.sqlite` в `PULSE_DB`. По умолчанию CLI использует текущую папку. Для записи без окна выполните `./pulse-rn serve` в отдельном терминале с тем же путём к базе. Порт 7391 может занять только один коллектор.",
        "Öffne für Sitzungen der App Inspector → Show data folder und setze `PULSE_DB` auf den vollständigen Pfad von `pulse.sqlite`. Standardmäßig nutzt die CLI den aktuellen Ordner. Für Aufnahmen ohne Fenster starte `./pulse-rn serve` in einem zweiten Terminal mit derselben Datenbank. Nur ein Prozess kann Port 7391 belegen.",
      ),
    ),
    section(
      "scenario",
      t("Repeat a flow", "Повторение сценария", "Ablauf wiederholen"),
      t(
        "Adapt examples/scenario.json and its flow file. Use an installed maestro, detox or node driver. Each of the 1–100 runs must create exactly one fresh session with matching build and device. Run trusted files only.",
        "Измените examples/scenario.json и файл сценария. Нужен установленный драйвер maestro, detox или node. Каждый из 1–100 повторов должен создать одну новую сессию с указанными build и device. Запускайте только доверенные файлы.",
        "Passe examples/scenario.json und die Ablaufdatei an. Installiere maestro, detox oder node. Jeder der 1–100 Läufe muss genau eine neue Sitzung mit passendem Build und Gerät erzeugen. Nutze nur vertrauenswürdige Dateien.",
      ),
      code(
        "json",
        `{
  "driver": "maestro", "file": "product-flow.yaml",
  "build": "v1", "device": "Pixel 8",
  "repeat": 5, "timeout_s": 120
}`,
      ),
      shell("./pulse-rn run examples/scenario.json > runs.json"),
    ),
    section(
      "ci",
      t("Enforce performance budgets", "Проверка порогов", "Grenzwerte prüfen"),
      t(
        "Use runs.json from the scenario or export existing sessions as shown below. The example in ci/budgets.json requires three runs and checks absolute limits such as a minimum median of 55 FPS.",
        "Используйте runs.json из сценария или выгрузите имеющиеся сессии по примеру ниже. Для примера в ci/budgets.json нужны три прогона. Пороги абсолютные, например медиана FPS должна быть не ниже 55.",
        "Nutze runs.json aus dem Szenario oder exportiere vorhandene Sitzungen wie unten gezeigt. Das Beispiel in ci/budgets.json verlangt drei Läufe und prüft feste Grenzwerte wie einen Median von mindestens 55 FPS.",
      ),
      shell(
        "./pulse-rn runs run1,run2,run3 > runs.json\n./pulse-rn check runs.json ci/budgets.json",
      ),
      t(
        "Exit codes are 0 for pass, 2 for budget failure and 1 for invalid input or execution errors. Source templates are in .github/workflows/performance.yml and ci/gitlab.yml.",
        "Код 0 означает успех, 2 — нарушение бюджета, 1 — неверные данные или ошибку запуска. Шаблоны в исходниках лежат в .github/workflows/performance.yml и ci/gitlab.yml.",
        "Exitcode 0 bedeutet Erfolg, 2 eine Grenzwertverletzung und 1 ungültige Daten oder Ausführungsfehler. Vorlagen findest du in .github/workflows/performance.yml und ci/gitlab.yml.",
      ),
    ),
  ),
  guide(
    "plugins",
    2,
    t("Plugins and HTTP API", "Плагины и HTTP API", "Plugins und HTTP-API"),
    t(
      "Open Plugins for built-in adapters. Use the SDK to report a custom metric.",
      "Откройте Plugins для просмотра готовых адаптеров. Для собственной метрики используйте SDK.",
      "Öffne Plugins für vorhandene Adapter. Melde eigene Messwerte mit dem SDK.",
    ),
    ["state", "mcp", "privacy"],
    section(
      "sdk",
      t("Register a plugin", "Регистрация плагина", "Plugin registrieren"),
      js(`const remove = pulse?.install({
  api: 1,
  id: 'cache',
  setup({ metric }) {
    metric('Items', cache.size, 'items')
  },
})`),
      t(
        "Use a unique ID. setup can return a cleanup function. Plugins execute inside the application. In the inspector, Plugins also runs a local WASM analyzer up to 64 KiB with no imports. See plugins/frame-ms.wat.",
        "Укажите уникальный ID. Из setup можно вернуть функцию очистки. Код плагина работает внутри приложения. В инспекторе Plugins также запускает локальный WASM-анализатор до 64 КиБ без импортов. Пример в plugins/frame-ms.wat.",
        "Vergib eine eindeutige ID. setup kann eine Aufräumfunktion zurückgeben. Plugins laufen in der App. Plugins führt im Inspektor auch lokale WASM-Analysen bis 64 KiB ohne Importe aus. Siehe plugins/frame-ms.wat.",
      ),
    ),
    section(
      "api",
      t("Local HTTP v1", "Локальный HTTP v1", "Lokales HTTP v1"),
      shell(
        "curl -fsS http://127.0.0.1:7391/api/v1/sessions\ncurl -fsS http://127.0.0.1:7391/api/v1/summary/SESSION_ID",
      ),
      t(
        "Replace SESSION_ID with an id from the first response. Read /analysis/{id}, /timeline/{id} and /events/{id}/{type} under the same prefix. For POST /events send application/json with a unique session ID, 1–512 events and at most 512 KiB. See docs/api.md in the archive for the full contract.",
        "Вместо SESSION_ID укажите id из первого ответа. По тому же префиксу доступны /analysis/{id}, /timeline/{id} и /events/{id}/{type}. Для POST /events передайте application/json с уникальным ID сессии, 1–512 событиями и размером до 512 КиБ. Полная спецификация в docs/api.md внутри архива.",
        "Ersetze SESSION_ID durch eine id aus der ersten Antwort. Unter demselben Präfix liegen /analysis/{id}, /timeline/{id} und /events/{id}/{type}. Sende für POST /events application/json mit eindeutiger Sitzungs-ID, 1–512 Ereignissen und höchstens 512 KiB. Der vollständige Vertrag steht in docs/api.md im Archiv.",
      ),
      t(
        "Use `/devices` to check current connections. Under `/rows/{id}`, use `timeline?kind=network,state,error` to combine types or `error?hide=Network,Redux` to exclude two sources. Use `q` to find text and `exclude` to hide matches. Reuse the returned `anchor` with `offset` to scroll through up to 96 previews at a time.",
        "Проверяйте подключения через `/devices`. Запрос `/rows/{id}/timeline?kind=network,state,error` объединит три типа, а `/rows/{id}/error?hide=Network,Redux` скроет два источника ошибок. Поиск задаёт `q`, исключения — `exclude`. Передавайте полученный `anchor` вместе с `offset`, чтобы получать до 96 кратких строк за раз.",
        "Prüfe Verbindungen mit `/devices`. Unter `/rows/{id}` zeigt `timeline?kind=network,state,error` drei Ereignistypen. Mit `error?hide=Network,Redux` blendest du zwei Fehlerquellen aus. Nutze `q` für die Suche und `exclude` zum Ausblenden. Übergib den erhaltenen `anchor` mit `offset` für bis zu 96 Kurzansichten pro Abruf.",
      ),
      code(
        "json",
        `{
  "session": {"id":"test-1","build":"v1","device":"Lab","source":"custom"},
  "events": [{"type":"metric","at":100,"plugin":"Cache",
              "name":"Items","value":12,"unit":"items"}]
}`,
      ),
    ),
  ),
  guide(
    "mcp",
    2,
    t("MCP for editors", "MCP для редактора", "MCP für Editoren"),
    t(
      "Connect your editor to the local Pulse RN MCP server over stdio. Query React Native recordings for slow renders, network requests and memory usage.",
      "Подключите редактор к локальному MCP-серверу Pulse RN по stdio. Найдите медленные рендеры, сетевые запросы и замеры памяти в записях React Native.",
      "Verbinde deinen Editor über stdio mit dem lokalen MCP-Server von Pulse RN. Untersuche Renderzeiten, Netzwerkanfragen und Speicher in React-Native-Aufnahmen.",
    ),
    ["automation", "privacy"],
    section(
      "setup",
      t("Client configuration", "Настройка клиента", "Client einrichten"),
      t(
        "Replace both paths and adapt the configuration to your editor. Use the same database as the inspector. A connected client may send data to a model.",
        "Замените оба пути и адаптируйте формат под свой редактор. Используйте базу запущенного инспектора. Подключённый клиент может отправлять данные модели.",
        "Ersetze beide Pfade und passe das Format an deinen Editor an. Nutze dieselbe Datenbank wie der Inspektor. Der Client kann Daten an ein Modell senden.",
      ),
      code(
        "json",
        `{
  "mcpServers": {
    "pulse": {
      "command": "/path/to/Pulse RN/pulse-rn",
      "args": ["mcp"],
      "env": { "PULSE_DB": "/path/to/Pulse RN/pulse.sqlite" }
    }
  }
}`,
      ),
    ),
    section(
      "tools",
      t("First query", "Первый запрос", "Erste Abfrage"),
      t(
        "Ask the client to list sessions with pulse_list_sessions and summarize one with pulse_get_insights. The tools also cover renders, requests, errors, memory and timeline. Recording tools mark a range in the MCP process. Only pass a trusted scenario path after mcp to enable scenario execution.",
        "Попросите вызвать pulse_list_sessions и разобрать одну сессию через pulse_get_insights. Также доступны рендеры, запросы, ошибки, память и события. Команды записи ставят границы внутри процесса MCP. Для разрешения запуска сценария передайте путь к доверенному файлу после mcp.",
        "Lasse mit pulse_list_sessions die Sitzungen auflisten und mit pulse_get_insights eine auswerten. Weitere Werkzeuge liefern Renderings, Anfragen, Fehler, Speicher und Zeitachse. Aufnahmen markieren einen Bereich im MCP-Prozess. Übergib nur für gewünschte Ausführung einen vertrauenswürdigen Szenariopfad nach mcp.",
      ),
    ),
  ),
  guide(
    "privacy",
    2,
    t(
      "Privacy and cleanup",
      "Приватность и очистка",
      "Datenschutz und Bereinigung",
    ),
    t(
      "Use test data in development builds. Keep the inspector on loopback.",
      "Работайте на тестовых данных в отладочной сборке. Оставляйте инспектор на локальном адресе.",
      "Nutze Testdaten in Entwicklungsbuilds. Belasse den Inspektor auf der Loopback-Adresse.",
    ),
    ["agent", "secure", "network"],
    section(
      "data",
      t("What gets stored", "Что сохраняется", "Gespeicherte Daten"),
      t(
        "Local processes can access the API without a password. SQLite is unencrypted. Headers, URLs, errors, payloads and store values can contain personal data even after masking. Review files before sharing. Enable only the collectors you need.",
        "API доступен локальным процессам без пароля. SQLite хранит данные без шифрования. Даже после маскирования в заголовках, URL, ошибках, телах и состоянии могут остаться личные данные. Проверяйте файлы перед отправкой. Включайте только нужные сборщики.",
        "Lokale Prozesse erreichen die API ohne Passwort. SQLite ist unverschlüsselt. Header, URLs, Fehler, Inhalte und Zustandswerte können trotz Maskierung persönliche Daten enthalten. Prüfe Exporte vor der Weitergabe. Aktiviere nur benötigte Funktionen.",
      ),
    ),
    section(
      "cleanup",
      t("End a session", "Завершение сессии", "Sitzung beenden"),
      t(
        "Stop the agent before deleting the session in Sessions. Otherwise the next batch can recreate it. Remove exported HAR, reports and profiles separately. Close the Pulse RN window or stop the CLI server with Ctrl+C.",
        "Перед удалением в Sessions остановите агент. Иначе следующая отправка может создать сессию заново. Удалите экспортированные HAR, отчёты и профили отдельно. Закройте окно Pulse RN или остановите CLI-сервер через Ctrl+C.",
        "Stoppe den Agent vor dem Löschen in Sessions. Sonst kann die nächste Übertragung die Sitzung erneut anlegen. Entferne HAR-Dateien, Berichte und Profile separat. Schließe das Fenster von Pulse RN oder beende den CLI-Server mit Strg+C.",
      ),
      js("await pulse?.stop()"),
    ),
  ),
];
