import { installAgent, recordingModes, tr as t } from "./i18n.mjs";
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
      "Connect your React Native development build on iOS or Android. Choose the project installer in Pulse or add the npm agent manually. Then change what you record from the desktop.",
      "Подключите отладочную сборку React Native на iOS или Android. Установите агент из Pulse или вручную через npm. Дальше управляйте записью с компьютера.",
      "Verbinde deinen React-Native-Entwicklungsbuild auf iOS oder Android. Installiere den Agenten über Pulse oder manuell mit npm. Steuere die Aufnahme anschließend am Rechner.",
    ),
    ["recording", "agent", "debugger", "overview", "state", "storage"],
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
        "Upgrading to 0.7.0? Update the agent in your project too. Use the same installation method as before and reload the development build once. Use only test data. Pulse now records headers, URLs and errors without automatic masking.",
        "Переходите на 0.7.0? Обновите и агент в проекте тем же способом, которым его установили. Затем один раз перезагрузите отладочную сборку. Используйте только тестовые данные. Pulse теперь записывает заголовки, адреса и ошибки без автоматической маскировки.",
        "Steigst du auf 0.7.0 um? Aktualisiere auch den Agenten im Projekt auf dem bisherigen Installationsweg. Lade den Entwicklungsbuild einmal neu. Verwende nur Testdaten. Pulse zeichnet Header, URLs und Fehler jetzt ohne automatische Maskierung auf.",
      ),
    ),
    section(
      "project",
      t(
        "2A. Install from Pulse",
        "2А. Установите из Pulse",
        "2A. Über Pulse installieren",
      ),
      t(
        "Choose Connect app → Project → Choose entry file. Select the JS or TS file loaded by Metro, usually `index.js` or `index.ts`. Keep any existing Pulse integration. Use the manual path for custom startup order, access restrictions or an entry inside `node_modules`.",
        "Откройте «Подключить → Проект → Выбрать точку входа». Укажите файл JS или TS, который загружает Metro, обычно `index.js` или `index.ts`. Сохраните имеющуюся интеграцию Pulse. Для собственного порядка запуска, ограничений доступа или точки входа внутри `node_modules` выберите ручную установку.",
        "Öffne „App verbinden → Projekt → Einstiegsdatei wählen“. Wähle die von Metro geladene JS- oder TS-Datei, meist `index.js` oder `index.ts`. Behalte eine bestehende Pulse-Integration bei. Bei eigener Startreihenfolge, Zugriffsregeln oder einer Einstiegsdatei in `node_modules` nutze die manuelle Einrichtung.",
      ),
      t(
        "Review the file and port. Install agent appends one line guarded by `__DEV__` and creates a `pulse-rn/` folder next to the file. The folder contains `index.js`, `agent.js` and their types. The package name and version label the build. Pulse generates a separate project ID. It leaves `package.json` and the lockfile unchanged.",
        "Сверьте файл и порт. Кнопка «Установить агент» добавит в конец файла одну строку с проверкой `__DEV__`, а рядом создаст папку `pulse-rn/` с `index.js`, `agent.js` и типами. Имя пакета и версия станут меткой сборки. Pulse создаст отдельный идентификатор проекта. Содержимое `package.json` и файла фиксации версий сохранится.",
        "Prüfe Datei und Port. „Agent installieren“ hängt eine durch `__DEV__` geschützte Zeile an und erstellt daneben den Ordner `pulse-rn/` mit `index.js`, `agent.js` und ihren Typen. Paketname und Version kennzeichnen den Build. Pulse erzeugt eine eigene Projekt-ID. `package.json` und die Sperrdatei bleiben unverändert.",
      ),
      t(
        "Connect the device in step 3 and reload once. The project panel shows your device when the app connects. Skip step 2B and the manual startup code in step 4. To add integrations, import the existing instance with `import { pulse } from './pulse-rn/index'` next to the entry file.",
        "Подключите устройство по шагу 3 и перезагрузите приложение один раз. Устройство появится на вкладке «Проект». Пропустите шаг 2Б и ручную инициализацию на шаге 4. Для интеграций импортируйте готовый экземпляр из файла рядом с точкой входа через `import { pulse } from './pulse-rn/index'`.",
        "Verbinde das Gerät in Schritt 3 und lade einmal neu. Das Gerät erscheint unter „Projekt“. Überspringe Schritt 2B und den manuellen Startcode in Schritt 4. Für Integrationen importiere die vorhandene Instanz neben der Einstiegsdatei mit `import { pulse } from './pulse-rn/index'`.",
      ),
      t(
        "Choose the same entry again to update the SDK or port, or select Remove agent and confirm. Check other imports first. Pulse refuses to replace modified generated files. To disconnect manually, remove the marked line and check `pulse-rn/` for your own changes before deleting it. Reload the development build.",
        "Снова выберите тот же файл, чтобы обновить SDK или порт. Для отключения проверьте остальные импорты, нажмите «Удалить агент» и подтвердите действие. Pulse не заменяет изменённые файлы агента. Для ручного отключения уберите отмеченную строку и перед удалением `pulse-rn/` проверьте свои правки. Перезагрузите отладочную сборку.",
        "Wähle dieselbe Einstiegsdatei erneut, um SDK oder Port zu aktualisieren. Prüfe vor dem Entfernen andere Importe, wähle „Agent entfernen“ und bestätige. Pulse überschreibt keine geänderten Agentendateien. Entferne bei Bedarf die markierte Zeile manuell und prüfe `pulse-rn/` vor dem Löschen auf eigene Änderungen. Lade den Entwicklungsbuild neu.",
      ),
    ),
    section(
      "install",
      t(
        "2B. Install manually",
        "2Б. Установите вручную",
        "2B. Manuell installieren",
      ),
      t(
        "Run this command in your React Native project. The JS agent has no runtime dependencies and needs no changes to Gradle or CocoaPods.",
        "Выполните команду в проекте React Native. JS-агент работает без дополнительных библиотек и изменений в Gradle или CocoaPods.",
        "Führe diesen Befehl im React-Native-Projekt aus. Der JS-Agent benötigt keine Laufzeitabhängigkeiten und keine Änderungen an Gradle oder CocoaPods.",
      ),
      shell(installAgent),
      t(
        "For a manual setup without npm, save both `pulse-rn.js` and `pulse-rn.d.ts` from Connect app → Standalone. Use `./pulse-rn` in both `import type` and `require` below.",
        "Для ручной настройки без npm сохраните `pulse-rn.js` и `pulse-rn.d.ts` из Connect app → Standalone. Укажите `./pulse-rn` в `import type` и `require` ниже.",
        "Für die manuelle Einrichtung ohne npm speicherst du `pulse-rn.js` und `pulse-rn.d.ts` aus Connect app → Standalone. Verwende unten `./pulse-rn` in `import type` und `require`.",
      ),
      t(
        "When upgrading, keep your data access rules. Check the installed agent before using real stores. Updating the desktop app leaves your project files unchanged. Use test data throughout.",
        "При обновлении сохраните правила доступа к данным. Проверьте установленный агент до подключения хранилищ. Обновление Pulse не меняет файлы проекта. Работайте с тестовыми данными.",
        "Behalte beim Upgrade deine Zugriffsregeln bei. Prüfe den installierten Agenten, bevor du Speicher einbindest. Desktop-Updates lassen die Projektdateien unverändert. Verwende Testdaten.",
      ),
    ),
    section(
      "device",
      t(
        "3. Connect a device",
        "3. Подключите устройство",
        "3. Gerät verbinden",
      ),
      t(
        "The iOS Simulator connects directly. A physical iPhone needs a tunnel to the computer’s loopback interface. For Android, install Android SDK Platform-Tools. Start an emulator or enable USB debugging on your phone.",
        "Симулятор iOS подключается напрямую. Для физического iPhone нужен туннель к локальному адресу компьютера. Для Android установите Android SDK Platform-Tools. Запустите эмулятор или разрешите отладку по USB на телефоне.",
        "Der iOS-Simulator verbindet sich direkt. Ein echtes iPhone braucht einen Tunnel zur Loopback-Adresse des Rechners. Installiere für Android die Android SDK Platform-Tools. Starte einen Emulator oder aktiviere USB-Debugging auf dem Telefon.",
      ),
      t(
        "Choose Connect app → Check Android devices. Find the model and transport number, then click Forward port. Pulse checks the result and leaves existing routes in place. If the device is offline, reconnect it and refresh. Once the port is ready, start the development build. Wait for Connected to confirm that the agent is online.",
        "Откройте «Подключить → Проверить Android». Найдите устройство по модели и номеру транспорта, нажмите «Пробросить порт». Pulse проверит результат и сохранит существующие маршруты. Если устройство недоступно, подключите его ещё раз и обновите список. Когда порт готов, запустите отладочную сборку. Дождитесь статуса «Подключено», который подтверждает связь с агентом.",
        "Wähle „App verbinden → Android-Geräte prüfen“. Suche das Gerät anhand von Modell und Transportnummer und klicke auf „Port weiterleiten“. Pulse prüft das Ergebnis und behält bestehende Weiterleitungen bei. Verbinde ein Gerät im Offline-Modus erneut und aktualisiere die Liste. Sobald der Port bereit ist, starte den Entwicklungsbuild. Warte auf „Verbunden“, um die Verbindung mit dem Agenten zu bestätigen.",
      ),
      t(
        "For manual setup, check `adb reverse --list`. If the port is free, run this command. Replace both numbers if Pulse shows a different port.",
        "Для ручной настройки проверьте `adb reverse --list`. Если порт свободен, выполните команду. Замените оба числа, если в Pulse указан другой порт.",
        "Prüfe für die manuelle Einrichtung `adb reverse --list`. Führe diesen Befehl aus, wenn der Port frei ist. Ersetze beide Zahlen, falls Pulse einen anderen Port anzeigt.",
      ),
      shell("adb reverse --no-rebind tcp:7391 tcp:7391"),
      t(
        "If two simulators have the same name, give each a different `device` label or a stable `deviceId` in `start`. Use a random alias saved locally on each device. Avoid hardware identifiers. For multiple Android devices, use `adb devices` and run `adb -s emulator-5554 reverse --no-rebind tcp:7391 tcp:7391` with each ID.",
        "Если имена симуляторов совпадают, укажите в `start` разные метки `device` или постоянный `deviceId` для каждого. Подойдёт случайная строка, сохранённая локально на устройстве. Не используйте аппаратные идентификаторы. Для нескольких Android-устройств возьмите ID из `adb devices` и выполните `adb -s emulator-5554 reverse --no-rebind tcp:7391 tcp:7391` для каждого ID.",
        "Bei gleichnamigen Simulatoren vergib in `start` jeweils einen eigenen Namen mit `device` oder eine stabile `deviceId`. Speichere dafür einen zufälligen Alias lokal auf jedem Gerät. Vermeide Hardware-IDs. Bei mehreren Android-Geräten nutze `adb devices` und führe `adb -s emulator-5554 reverse --no-rebind tcp:7391 tcp:7391` mit jeder ID aus.",
      ),
    ),
    section(
      "start",
      t("4. Record a session", "4. Запишите сессию", "4. Sitzung aufzeichnen"),
      t(
        "For a manual integration, create `inspector.ts` next to the entry file. The agent starts in Light by default. With an agent older than 0.7.0, use `start({ mode: 'light' })` to select it.",
        "При ручной установке создайте `inspector.ts` рядом с точкой входа. По умолчанию агент запускается в Light. Для версий до 0.7.0 выберите этот режим через `start({ mode: 'light' })`.",
        "Erstelle bei manueller Einrichtung `inspector.ts` neben der Einstiegsdatei. Der Agent startet standardmäßig mit Light. Bei Agenten vor 0.7.0 wählst du diesen Modus mit `start({ mode: 'light' })`.",
      ),
      js(`import type { Agent } from '@madreir/react-native-pulse'

export const pulse: Agent | undefined = __DEV__
  ? require('@madreir/react-native-pulse').start()
  : undefined`),
      t(
        "Place `import './inspector'` first in the entry file. Reload once, select the device and check for Connected. Make a test request and open Network. Click Light to change recording for the same session.",
        "Поставьте `import './inspector'` первым в точке входа. Перезагрузите приложение один раз, выберите устройство и проверьте статус Connected. Выполните тестовый запрос и откройте Network. Нажмите Light, чтобы изменить запись в этой же сессии.",
        "Setze `import './inspector'` an den Anfang der Einstiegsdatei. Lade die App einmal neu, wähle das Gerät und prüfe den Status Connected. Sende eine Testanfrage und öffne Network. Klicke auf Light, um die laufende Aufnahme zu ändern.",
      ),
    ),
    section(
      "connection",
      t("Device status", "Статус устройства", "Gerätestatus"),
      t(
        "When you see `No app connected`, choose Connect app. The top menu lists devices that have contacted this inspector. Select a simulator to follow its latest recording, including after an app reload. Connected means the agent is reachable.",
        "Если видите `No app connected`, нажмите Connect app. Верхнее меню показывает устройства, которые связались с запущенным инспектором. Выберите симулятор, чтобы видеть его текущую запись. При перезапуске приложения запись сменится автоматически. Зелёный Connected означает, что агент на связи.",
        "Bei `No app connected` klicke auf Connect app. Im oberen Menü erscheinen Geräte, die sich bei diesem Inspektor gemeldet haben. Wähle einen Simulator, um auch nach einem Neustart der App die neueste Aufnahme zu sehen. Connected zeigt an, dass der Agent erreichbar ist.",
      ),
      t(
        "Connect app shows active apps with their devices and builds. After installation, the Project panel lists only this project’s devices. Waiting for the first event means Pulse has heard from the agent. Perform an action in the app or click Recording next to the device to enable a source. Once you see Events received, select Open session. Check Timeline for a specific request.",
        "Откройте «Подключить». Рядом с приложениями указаны устройства и сборки. После установки на вкладке «Проект» видны только устройства этого проекта. Статус «Ожидание первого события» означает, что агент уже ответил. Выполните действие в приложении или нажмите «Запись» рядом с устройством и включите источник. Когда появится «События получены», нажмите «Открыть сессию». Конкретный запрос ищите на шкале событий.",
        "„App verbinden“ zeigt aktive Apps mit Gerät und Build. Nach der Installation erscheinen unter „Projekt“ nur die Geräte dieses Projekts. Bei „Warten auf das erste Ereignis“ hat sich der Agent bereits gemeldet. Führe eine Aktion in der App aus oder aktiviere unter „Aufnahme“ neben dem Gerät eine Quelle. Sobald „Ereignisse empfangen“ erscheint, wähle „Sitzung öffnen“. Einzelne Anfragen findest du in der Zeitleiste.",
      ),
      t(
        "Only skipped events reported means Pulse received a count of delivery gaps. Repeat the action to capture a measurement. You can already use Open State in the desktop app if live state is enabled and State is visible. Viewing the tree alone does not create a recording.",
        "При статусе «Только отчёт о пропусках» Pulse получил лишь число пропущенных событий. Чтобы записать событие, повторите действие в приложении. Ещё до первого события можно нажать «Открыть состояние», если в десктопном приложении виден этот раздел и включён просмотр состояния. Просмотр дерева сам по себе не создаёт запись.",
        "„Nur ausgelassene Ereignisse gemeldet“ bedeutet, dass Pulse bisher nur einen Zähler erhalten hat. Wiederhole die Aktion für die Aufnahme. Mit „Zustand öffnen“ kannst du den Baum schon vorher ansehen, wenn die Live-Ansicht aktiviert und der Bereich sichtbar ist. Die Ansicht allein erzeugt keine Aufnahme.",
      ),
      t(
        "If the device is missing, expand Still waiting? Check the entry file loaded by Metro, `__DEV__` and the port. If you already have an agent, keep it. Recording controls require a compatible agent on localhost with desktop changes allowed.",
        "Если устройства нет в списке, откройте «Приложение не появилось?». Проверьте точку входа Metro, `__DEV__` и порт. Сохраните имеющийся агент. Для настройки записи нужен совместимый агент с локальным подключением и разрешением на управление с компьютера.",
        "Fehlt das Gerät, öffne „Die App fehlt noch?“. Prüfe die von Metro geladene Einstiegsdatei, `__DEV__` und den Port. Behalte einen vorhandenen Agenten bei. Für die Aufnahmesteuerung ist ein kompatibler lokaler Agent mit erlaubten Desktop-Änderungen erforderlich.",
      ),
      t(
        "Opened Pulse after the app? The local agent reconnects automatically. With sampling on, it keeps the first startup measurement. Look for `dropped` in Timeline to see skipped or unconfirmed events. To see request bodies, wait for the connection, enable capture and repeat the action.",
        "Открыли Pulse позже приложения? Локальный агент подключится сам. При включённых замерах он сохранит первый результат запуска. В Timeline найдите `dropped`, чтобы увидеть число пропущенных или неподтверждённых событий. Чтобы увидеть тела запросов, дождитесь подключения, включите их запись и повторите действие.",
        "Hast du Pulse erst nach der App geöffnet? Der lokale Agent verbindet sich automatisch. Bei aktivierter Messung behält er die erste Startzeit. Der Eintrag `dropped` in der Timeline zählt übersprungene oder unbestätigte Ereignisse. Für Anfrageinhalte warte auf die Verbindung, aktiviere die Aufzeichnung und wiederhole die Aktion.",
      ),
      t(
        "The agent sends a heartbeat when idle. After seven seconds without contact, Disconnected appears and the live view clears. Older agents have a 15-second timeout. A paused JS runtime may miss heartbeats. Saved recordings remain in Sessions.",
        "В простое агент периодически подтверждает связь. Через 7 секунд без сигнала появится красный Disconnected, и экран текущей записи очистится. Со старым агентом ожидание длится 15 секунд. На точке останова JS может перестать отправлять сигнал. Сохранённые записи остаются в Sessions.",
        "Der Agent sendet auch im Leerlauf ein Lebenszeichen. Nach sieben Sekunden ohne Signal erscheint Disconnected und die Live-Ansicht wird geleert. Bei älteren Agenten dauert es 15 Sekunden. Pausiertes JavaScript kann das Signal unterbrechen. Gespeicherte Aufnahmen bleiben in Sessions.",
      ),
    ),
    section(
      "updates",
      t(
        "Settings and updates",
        "Настройки и обновления",
        "Einstellungen und Updates",
      ),
      t(
        "The installed version appears below the Pulse RN logo. Use Inspector → Settings or the sliders next to the logo to hide screens or individual Keychain and Keystore tabs. Keep at least one screen visible. Pulse RN saves these preferences locally and continues recording. Show all restores the default layout.",
        "Версия запущенного приложения указана под логотипом Pulse RN. В Inspector → Settings или по кнопке с ползунками рядом с логотипом можно скрыть экраны и отдельно вкладки Keychain и Keystore. Оставьте видимым хотя бы один экран. Настройки сохраняются локально, запись продолжается. Show all возвращает все экраны.",
        "Unter dem Pulse RN-Logo steht die Version der laufenden App. Über Inspector → Settings oder die Schieberegler neben dem Logo kannst du Ansichten und die Tabs Keychain und Keystore einzeln ausblenden. Eine Ansicht bleibt immer sichtbar. Pulse RN speichert die Auswahl lokal und zeichnet weiter auf. Show all blendet alles wieder ein.",
      ),
      t(
        "Upgrading from a build released before the GitHub account rename? Install the current desktop release manually once. Earlier builds trust a different workflow identity. Pulse RN verifies the Sigstore signature and archive checksum. It checks GitHub Releases on startup and daily. Choose `Install and restart` between recordings.",
        "Если вы установили Pulse RN до переименования аккаунта GitHub, один раз установите актуальную версию вручную. Прежняя версия ожидает подпись со старым именем. Pulse RN проверяет подпись Sigstore и контрольную сумму архива. Проверка обновлений идёт при запуске и раз в сутки. Между записями выберите `Install and restart`.",
        "Wenn dein Build aus der Zeit vor der Umbenennung des GitHub-Kontos stammt, installiere die aktuelle Version einmal manuell. Ältere Builds erwarten die alte Workflow-Identität. Pulse RN prüft die Sigstore-Signatur und die Prüfsumme des Archivs. Die Suche läuft beim Start und täglich. Wähle zwischen Aufnahmen `Install and restart`.",
      ),
      t(
        "Use Inspector → Check for updates to resume or check manually. Turn off Inspector → Automatic updates to stop background checks. The app needs a writable folder. Saved sessions and the agent in your project stay in place. On Windows and Linux, update the separate CLI and SDK manually.",
        "Вернуться к установке или проверить обновления можно в Inspector → Check for updates. Чтобы отключить фоновые проверки, снимите флажок Inspector → Automatic updates. Для установки нужна папка с правом записи. Сессии и агент в проекте сохраняются. На Windows и Linux отдельные CLI и SDK обновляйте вручную.",
        "Über Inspector → Check for updates kannst du die Installation fortsetzen oder manuell suchen. Deaktiviere Inspector → Automatic updates, um die Suche im Hintergrund abzuschalten. Der Installationsordner muss beschreibbar sein. Sitzungen und der Agent im Projekt bleiben erhalten. Unter Windows und Linux aktualisierst du die separate CLI und das SDK von Hand.",
      ),
    ),
  ),
  guide(
    "recording",
    0,
    t("Recording controls", "Управление записью", "Aufnahme steuern"),
    t(
      "Start in Light and collect more detail on a single device without editing the app or reloading it. Recording requires Pulse RN and agent 0.7.0 or later.",
      "Начните с Light и добавляйте детали для одного устройства без правки кода и перезагрузки приложения. Для управления записью нужны Pulse RN и агент версии 0.7.0 или новее.",
      "Starte mit Light und erfasse auf einem Gerät mehr Details, ohne die App zu ändern oder neu zu laden. Für die Aufnahmesteuerung brauchst du Pulse RN und den Agenten ab Version 0.7.0.",
    ),
    ["", "agent", "renders", "network", "privacy"],
    section(
      "apply",
      t(
        "Trace one slow screen",
        "Проверьте медленный экран",
        "Eine langsame Ansicht untersuchen",
      ),
      t(
        "Follow the Quick start guide. Project starts the agent for you. For a manual integration, call `start()` once in `__DEV__`. Select a connected device, then click Recording · Light. In Sessions, use Follow live to leave a saved recording.",
        "Подключите приложение по инструкции в «Быстром старте». На вкладке «Проект» запуск уже настроен. При ручном подключении вызовите `start()` один раз в `__DEV__`. Выберите активное устройство и откройте «Запись · Light». Если открыта сохранённая сессия, вернитесь к текущей через Sessions → Follow live.",
        "Folge dem Schnellstart. „Projekt“ richtet den Start automatisch ein. Rufe bei manueller Einrichtung `start()` einmal in `__DEV__` auf. Wähle ein verbundenes Gerät und öffne „Aufnahme · Light“. Verlasse gespeicherte Aufnahmen mit Sessions → Follow live.",
      ),
      ...recordingModes.map(({ name, text }) =>
        t(...["en", "ru", "de"].map((lang) => name + " · " + text[lang])),
      ),
      t(
        "Choose Inspect, enter `Cart*` under Component names and click Apply. Wait for Active · Inspect. Open Cart again, then inspect Re-renders. Only new events reflect the settings. Hiding a screen or filtering Timeline changes what you see, while Recording changes what the agent sends.",
        "Выберите Inspect, введите `Cart*` в поле имён компонентов и нажмите «Применить». Дождитесь «Действует · Inspect». Снова откройте корзину и посмотрите рендеры. Параметры действуют на новые события. Видимость экранов и фильтры ленты меняют отображение, а «Запись» управляет сбором.",
        "Wähle Inspect, gib `Cart*` bei den Komponentennamen ein und klicke auf Anwenden. Warte auf „Aktiv · Inspect“. Öffne den Warenkorb erneut und prüfe Re-renders. Die Auswahl gilt für neue Ereignisse. Ansichtsfilter ändern die Anzeige, die Aufnahme steuert die Erfassung.",
      ),
      t(
        "Enable only what you need. WebSocket is off in all presets. Turn it on before opening a new connection. Use test data, since headers, bodies and state values can be stored in plain text.",
        "Включайте только нужные источники. WebSocket выключен во всех режимах. Включите его до открытия нового соединения. Используйте тестовые данные, поскольку заголовки, тела и значения состояния могут сохраняться открытым текстом.",
        "Aktiviere nur benötigte Quellen. WebSocket ist in allen Vorgaben aus. Schalte es vor dem Aufbau einer neuen Verbindung ein. Nutze Testdaten, da Header, Inhalte und Zustandswerte im Klartext gespeichert werden können.",
      ),
    ),
    section(
      "filters",
      t(
        "Narrow the recording",
        "Ограничьте сбор данных",
        "Aufnahme eingrenzen",
      ),
      t(
        "In Recording filters, separate entries with commas. `App, *Screen, Cart*` selects components by name, suffix or prefix. `*List*` matches part of a name. To skip health checks, enter `/health, /ping` under Skip URLs containing. URL fragments ignore case.",
        "В фильтрах записи разделяйте элементы запятыми. `App, *Screen, Cart*` выберет компоненты по имени, концу или началу строки. `*List*` ищет часть имени. Чтобы пропустить проверки доступности, добавьте `/health, /ping` в исключения URL. Регистр в URL не важен.",
        "Trenne die Einträge im Aufnahmefilter mit Kommas. `App, *Screen, Cart*` wählt Komponenten nach Name, Endung oder Anfang aus. `*List*` sucht einen Namensteil. Gib `/health, /ping` als ausgeschlossene URL-Teile ein. Groß- und Kleinschreibung spielen bei URLs keine Rolle.",
      ),
      t(
        "Use `Redux.cart.**` to see an entire branch. To select individual fields, enter `Redux.ui.theme, Cart.items.#.name`. Use `*` for one segment and `#` for a numeric index. A path filter also turns off state values in Timeline. Empty desktop fields keep the app’s limits.",
        "Для просмотра целой ветки введите `Redux.cart.**`. Чтобы выбрать конкретные поля, укажите `Redux.ui.theme, Cart.items.#.name`. `*` совпадает с одним сегментом, `#` с числовым индексом. Фильтр путей отключает запись значений состояния в Timeline. Пустые поля сохраняют ограничения приложения.",
        "Mit `Redux.cart.**` lässt sich ein ganzer Zweig anzeigen. Für einzelne Felder nutze `Redux.ui.theme, Cart.items.#.name`. `*` steht für ein Segment und `#` für einen numerischen Index. Ein Pfadfilter deaktiviert auch Zustandswerte in der Timeline. Leere Felder behalten die Grenzen der App bei.",
      ),
    ),
    section(
      "remember",
      t(
        "Remember or reset",
        "Сохраните или сбросьте выбор",
        "Merken oder zurücksetzen",
      ),
      t(
        "Remember stores the profile on this computer for the app and device when you click Apply. The installer assigns a project ID. For manual setups, the agent can read an existing RNDeviceInfo bundle ID. Otherwise set a non-secret `appId` or keep the settings for this session. Use a distinct local `deviceId` for each simulator that shares a name.",
        "Включите «Запомнить» и нажмите «Применить». Pulse сохранит профиль на компьютере для этого приложения и устройства. Мастер создаёт ID проекта. При ручном подключении агент берёт ID приложения из подключённого RNDeviceInfo. Иначе укажите несекретный `appId` или ограничьтесь одной сессией. Для одноимённых симуляторов используйте разные локальные `deviceId`.",
        "Aktiviere Speichern und klicke auf Anwenden. Pulse merkt sich das Profil auf dem Rechner für App und Gerät. Der Assistent vergibt eine Projekt-ID. Bei manueller Einrichtung liest der Agent die Bundle-ID aus einem vorhandenen RNDeviceInfo-Modul. Gib andernfalls eine nicht vertrauliche `appId` an oder behalte die Auswahl für diese Sitzung. Verwende bei gleichnamigen Simulatoren eigene lokale `deviceId`-Werte.",
      ),
      t(
        "Apps with different bundle IDs or `appId` values appear separately on the same device. Reloading one app keeps the other connected. If Pulse cannot identify an app, choose a unique `deviceId` or device name for each project.",
        "Приложения с разными идентификаторами пакета или `appId` видны на одном устройстве отдельно. Перезагрузка одного сохраняет подключение второго. Если Pulse не распознаёт приложение, задайте каждому проекту свой `deviceId` или имя устройства.",
        "Apps mit verschiedenen Bundle-IDs oder `appId`-Werten erscheinen auf demselben Gerät getrennt. Beim Neuladen einer App bleibt die andere verbunden. Erkennt Pulse eine App nicht, verwende für jedes Projekt eine eigene `deviceId` oder einen eigenen Gerätenamen.",
      ),
      t(
        "Even when the app is offline, open Settings → Saved recording profiles. Check the app, device and mode. Choose Reset and confirm to remove that profile and restore app defaults. Recorded sessions stay in place.",
        "Даже если приложение закрыто, откройте «Настройки → Сохранённые профили записи». Проверьте приложение, устройство и режим. Нажмите «Сбросить» и подтвердите удаление профиля. Pulse вернёт настройки приложения и сохранит записанные сессии.",
        "Öffne auch bei geschlossener App „Einstellungen → Gespeicherte Aufnahmeprofile“. Prüfe App, Gerät und Modus. Wähle Zurücksetzen und bestätige, um dieses Profil zu löschen und die App-Vorgaben wiederherzustellen. Aufgezeichnete Sitzungen bleiben erhalten.",
      ),
      t(
        "In a live session, choose Use app defaults to remove the saved choice. After a reload, app defaults apply until the first contact with Pulse. After seven seconds without a response, the next heartbeat check restores those defaults until Pulse reconnects.",
        "«Сбросить до настроек приложения» удаляет сохранённый выбор. После перезагрузки до первой связи с Pulse действуют настройки приложения. Через семь секунд без ответа следующая проверка связи вернёт их до восстановления подключения.",
        "„App-Vorgaben wiederherstellen“ löscht die gespeicherte Auswahl. Nach einem Neustart gelten bis zum ersten Kontakt die App-Vorgaben. Bleibt die Antwort sieben Sekunden aus, stellt die nächste Verbindungsprüfung diese Vorgaben bis zur Wiederverbindung wieder her.",
      ),
      t(
        "To repeat a test on two devices, connect both with the same app ID. On the receiving device, open Recording → Copy from another device and choose the source. Wait for any pending changes on the source to finish. Review the mode, confirmed switches and desktop filters in the draft and click Apply. The receiving app keeps its own access rules and Remember setting. The source keeps recording unchanged.",
        "Для повторного замера подключите оба устройства с одним ID приложения. На принимающем устройстве откройте «Запись → Скопировать с другого устройства» и выберите источник. Дождитесь подтверждения изменений на источнике. Проверьте в черновике режим, переключатели и фильтры Pulse и нажмите «Применить». Сохранятся ограничения принимающего приложения и выбор «Запомнить». Запись на первом устройстве продолжится без изменений.",
        "Verbinde für einen zweiten Test beide Geräte mit derselben App-ID. Öffne beim Zielgerät „Aufnahme → Von einem anderen Gerät kopieren“ und wähle die Quelle. Warte, bis das Quellgerät alle Änderungen bestätigt hat. Prüfe Modus, Schalter und Pulse-Filter im Entwurf und klicke auf Anwenden. Die Zugriffsregeln der Ziel-App und die Speicherwahl bleiben erhalten. Die Aufnahme auf dem Quellgerät läuft unverändert weiter.",
      ),
      t(
        "Export JSON saves the draft as `pulse-recording/v1`. Import JSON lets you review it on another device before applying. It contains switches and filter text, which may include private URLs. Event data, identifiers, permissions and the Remember choice stay local.",
        "«Экспорт JSON» сохраняет черновик в формате `pulse-recording/v1`. На другом устройстве выберите «Импорт JSON», проверьте параметры и примените их. В файл попадают переключатели и текст фильтров, который может содержать частные URL. Данные событий, идентификаторы, права и выбор «Запомнить» остаются на месте.",
        "„JSON exportieren“ speichert den Entwurf als `pulse-recording/v1`. Mit „JSON importieren“ kannst du ihn auf einem anderen Gerät vor dem Anwenden prüfen. Die Datei enthält Schalter und Filtertexte, darunter eventuell interne URLs. Ereignisse, Kennungen, Berechtigungen und die Speicherwahl bleiben lokal.",
      ),
    ),
    section(
      "permissions",
      t(
        "Missing or locked controls",
        "Если настройка недоступна",
        "Fehlende oder gesperrte Optionen",
      ),
      t(
        "If the mode button is missing, check the selected live device, the desktop and agent versions, `__DEV__` and HTTP on `127.0.0.1` or `localhost`. With an older agent, pass `mode: 'light'` to `start` and reload after changes.",
        "Если кнопки режима нет, проверьте активное устройство, версии Pulse и агента, `__DEV__` и HTTP на `127.0.0.1` или `localhost`. Для старого агента передайте `mode: 'light'` в `start` и перезагрузите приложение после изменений.",
        "Fehlt die Modusauswahl, prüfe das aktive Gerät, die Versionen der Desktop-App und des Agenten, `__DEV__` und HTTP über `127.0.0.1` oder `localhost`. Übergib bei älteren Agenten `mode: 'light'` an `start` und lade nach Änderungen neu.",
      ),
      t(
        "The app can set `desktop: false` to disable control. Keep hard limits in the app, such as `bodies: false`, `liveState: false`, `httpOnly: true` or `dangerAccess: false` for secure previews. App filters such as `allowStatePath` still apply. Only the app can allow fetch mocks with `allowMocks: true`.",
        "Приложение может запретить управление через `desktop: false`. Оставьте в коде обязательные ограничения, например `bodies: false`, `liveState: false`, `httpOnly: true` или `dangerAccess: false` для запрета просмотра защищённых значений. Фильтры приложения, включая `allowStatePath`, продолжают действовать. Только приложение может разрешить подмену fetch через `allowMocks: true`.",
        "Mit `desktop: false` sperrt die App die Steuerung. Lege feste Grenzen in der App fest, etwa `bodies: false`, `liveState: false`, `httpOnly: true` oder `dangerAccess: false` für geschützte Vorschauen. App-Filter wie `allowStatePath` gelten weiter. Nur die App kann Fetch-Mocks über `allowMocks: true` erlauben.",
      ),
    ),
  ),
  guide(
    "agent",
    0,
    t("Agent settings", "Настройки агента", "Agent einrichten"),
    t(
      "Start the agent once and share the instance across modules. Leave recording choices to Pulse where supported. Keep app-specific access rules in the development build.",
      "Запустите агент один раз и используйте один экземпляр во всех модулях. Выбирайте параметры записи в Pulse, если версия это поддерживает. Правила доступа задайте в отладочной сборке.",
      "Starte den Agenten einmal und nutze dieselbe Instanz in allen Modulen. Steuere die Aufnahme in Pulse, sofern unterstützt. Die App legt die Zugriffsregeln fest.",
    ),
    ["", "recording", "renders", "privacy"],
    section(
      "modes",
      t("Recording modes", "Режимы записи", "Aufnahmemodi"),
      t(
        "`light` collects startup, available JS samples, request metadata and errors. It skips renders, bodies, state values and the JS delay timer. Turn on individual features as needed.",
        "`light` собирает старт, доступные метрики JS, метаданные запросов и ошибки. Рендеры, тела сообщений, значения состояния и таймер задержек JS выключены. Включайте их по одному.",
        "`light` zeichnet Start, verfügbare JS-Messwerte, Anfragemetadaten und Fehler auf. Renderings, Inhalte, Zustandswerte und der JS-Verzögerungstimer sind deaktiviert.",
      ),
      t(
        "`inspect` also collects renders, bodies, JS delays and state changes with values. `profile` adds reference analysis and screen checkpoints. The agent starts in `light` when the mode is omitted. Enable WebSocket separately before opening a connection.",
        "`inspect` добавляет рендеры, тела запросов и ответов, задержки JS и значения изменений состояния. В `profile` появляются анализ ссылок и контрольные точки экранов. Режим по умолчанию — `light`. Включайте WebSocket отдельно до открытия соединения.",
        "`inspect` erfasst zusätzlich Renderings, Nachrichteninhalte, JS-Verzögerungen und Zustandsänderungen mit Werten. `profile` bietet Referenzanalyse und Prüfpunkte für Screens. Der Agent startet standardmäßig in `light`. Aktiviere WebSocket vor dem Verbindungsaufbau separat.",
      ),
      t(
        "`stateValues: false` and `filter(event)` affect recorded events. Live trees use separate permissions. Add only the limits you need to the existing `start` call. This example blocks secure previews and exposes one state field.",
        "`stateValues: false` и `filter(event)` относятся к истории. У деревьев свои права доступа. Добавьте нужные ограничения в существующий вызов `start`. Пример запрещает просмотр защищённых значений и открывает одно поле состояния.",
        "`stateValues: false` und `filter(event)` wirken auf Ereignisse. Live-Ansichten haben eigene Zugriffsrechte. Ergänze die nötigen Grenzen beim vorhandenen Aufruf von `start`. Dieses Beispiel sperrt geschützte Werte und gibt ein Zustandsfeld frei.",
      ),
      js(`const options = {
  dangerAccess: false,
  statePaths: { 'Preferences.theme': ['name'] },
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
        "`await pulse?.flush()` sends pending events. `await pulse?.stop()` also removes listeners. A second start reuses the active agent. Reload after editing app code. If your device shows Recording, change the mode there without reloading.",
        "`await pulse?.flush()` отправляет очередь. `await pulse?.stop()` также снимает подписки. Повторный запуск вернёт действующий агент. Перезагружайте приложение после правки кода. Если на панели устройства есть «Запись», режим можно сменить там без перезагрузки.",
        "`await pulse?.flush()` sendet ausstehende Ereignisse. `await pulse?.stop()` entfernt auch Listener. Ein erneuter Start verwendet den aktiven Agenten. Lade nach Codeänderungen neu. Über Aufnahme am Gerät kannst du den Modus direkt wechseln.",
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
      "Trace a React commit to a change in props, state or hooks. Choose Recording → Re-renders → Apply and repeat the action. With older agents, start in `inspect`.",
      "Найдите изменение props, состояния или хуков, вызвавшее обновление компонента. Откройте «Запись», включите рендеры, нажмите «Применить» и повторите действие. Для старого агента используйте `inspect`.",
      "Ordne einen React-Commit geänderten Props, Zuständen oder Hooks zu. Aktiviere Re-renders unter Aufnahme, klicke auf Anwenden und wiederhole die Aktion. Starte ältere Agenten mit `inspect`.",
    ),
    ["recording", "agent", "state", "profile"],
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
      t(
        "In Recording, choose Profile and enter `CartItem` under Component names. Click Apply. On older versions set `mode: 'profile'` and `profileComponent` in the app.",
        "В панели «Запись» выберите Profile, укажите `CartItem` в фильтре компонентов и нажмите «Применить». Для старой версии задайте `mode: 'profile'` и `profileComponent` в приложении.",
        "Wähle unter Aufnahme das Profil Profile und gib `CartItem` als Komponentennamen ein. Klicke auf Anwenden. Bei älteren Versionen konfigurierst du `mode: 'profile'` und `profileComponent` in der App.",
      ),
      t(
        "A new reference with similar values can point to avoidable work. Duration includes children. Self time is estimated. Missing profiling fields or an unavailable hook limit the details. Use nearby events as clues.",
        "Новая ссылка при схожих значениях может указывать на лишнюю работу. Длительность включает дочерние элементы, собственное время приблизительно. Набор деталей зависит от хука и полей профилирования. Проверьте соседние события.",
        "Eine neue Referenz mit ähnlichen Werten kann auf vermeidbare Arbeit hindeuten. Die Dauer enthält Kindkomponenten. Die Eigenzeit ist geschätzt. Die Details hängen von Hook und Profildaten ab. Zeitlich nahe Ereignisse liefern Hinweise.",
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
        "The agent samples requestAnimationFrame and JS heap when available. Startup uses rnStartupTiming or the time to the first JS frame. Enable JS delays under Recording (`thread: true` in older agents) to see timer delays from 50 ms to under 5 s. The estimated frame interval is `1000 / mean FPS` in ms. A dash means no positive rate is available.",
        "Агент учитывает requestAnimationFrame и доступные замеры кучи JS. Время запуска берётся из rnStartupTiming или до первого кадра JS. Включите задержки JS в «Записи» (в старом агенте `thread: true`), чтобы увидеть задержки таймера от 50 мс до 5 с, не включая 5 с. Оценка интервала между кадрами в мс равна `1000 / средний FPS`. При отсутствии положительного FPS вы увидите прочерк.",
        "Der Agent misst requestAnimationFrame und, wenn verfügbar, den JS-Heap. Die Startzeit stammt aus rnStartupTiming oder reicht bis zum ersten JS-Frame. Aktiviere JS-Verzögerungen unter Aufnahme (ältere Agenten verwenden `thread: true`), um Timerverzögerungen ab 50 ms und unter 5 s zu sehen. Der geschätzte Bildabstand in ms ist `1000 / mittlere FPS`. Ein Strich steht für einen fehlenden positiven FPS-Wert.",
      ),
    ),
    section(
      "cpu",
      t(
        "Find slow functions with Hermes",
        "Поиск медленных функций в Hermes",
        "Langsame Funktionen mit Hermes finden",
      ),
      t(
        "Enable JS delays in Recording. Open Memory & FPS → JS event loop delays, turn on Auto CPU profiling and select the Hermes app for this session in Metro. Reproduce the delay. Select its CPU percentage to see which functions and call stacks appeared most often in the samples.",
        "Включите задержки JS в «Записи». В разделе Memory & FPS → «Задержки цикла событий JS» включите «Автопрофилирование CPU» и выберите в Metro приложение Hermes для этой сессии. Воспроизведите задержку. Нажмите на процент CPU в строке задержки, чтобы увидеть частые функции и стеки вызовов.",
        "Aktiviere JS-Verzögerungen unter Aufnahme. Öffne Memory & FPS → Verzögerung der JS-Ereignisschleife, aktiviere „Automatisches CPU-Profiling“ und wähle in Metro die Hermes-App dieser Sitzung aus. Reproduziere die Verzögerung. Klicke auf den CPU-Prozentwert, um die häufigsten Funktionen und Aufrufstapel der Stichproben zu sehen.",
      ),
      t(
        "Select a linked function to open it in Debugger. Pulse uses Metro source maps when available. Open the delay in Timeline to compare nearby renders, actions and requests. Profiling adds overhead. Turn it off when you finish. The window keeps up to 100 results in memory until you disconnect or switch sessions.",
        "Нажмите на ссылку функции, чтобы открыть её в отладчике. Pulse использует карты исходников Metro, если они доступны. Откройте задержку на шкале событий и сравните соседние рендеры, действия и запросы. Профилирование создаёт дополнительную нагрузку. Выключите его после измерения. Окно хранит до 100 результатов в памяти до отключения или смены сессии.",
        "Öffne eine verlinkte Funktion im Debugger. Pulse verwendet die Source Maps von Metro, sofern verfügbar. Öffne die Verzögerung in der Zeitleiste und vergleiche zeitnahe Renderings, Aktionen und Anfragen. Profiling erzeugt zusätzliche Last. Schalte es nach der Messung aus. Bis zur Trennung oder zum Sitzungswechsel bleiben bis zu 100 Ergebnisse im Speicher des Fensters.",
      ),
    ),
    section(
      "frames",
      t(
        "JS and UI frame rates",
        "Частота кадров JS и UI",
        "JS- und UI-Bildrate",
      ),
      t(
        "Memory & FPS shows the latest JS callback rate, the session mean and minimum, and the last 60 seconds. With Reanimated 3 and its Babel plugin, render PulseUIFrames once near the root for separate UI samples. Both measure callbacks over about a second. DevTools can use a different time window. Memory is shown only when the runtime reports it.",
        "В Memory & FPS видны последний замер JS FPS, среднее, минимум и график за 60 секунд. Если установлен Reanimated 3 с Babel-плагином, добавьте PulseUIFrames один раз в корень для отдельного UI FPS. Считаются вызовы за интервал около секунды. Окно замера в DevTools может отличаться. Память видна, если движок передаёт её размер.",
        "Memory & FPS zeigt die letzte JS-Bildrate, Mittelwert, Minimum und den Verlauf der letzten 60 Sekunden. Mit Reanimated 3 und dem Babel-Plugin genügt einmal PulseUIFrames an der Wurzel für UI-Werte. Beide zählen Aufrufe über etwa eine Sekunde. DevTools kann ein anderes Zeitfenster nutzen. Speicherwerte hängen von der Laufzeit ab.",
      ),
      js(
        "const Frames = __DEV__ ? require('@madreir/react-native-pulse/reanimated').PulseUIFrames : null\n\n{Frames && pulse ? <Frames pulse={pulse} /> : null}",
      ),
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
    ["recording", "privacy", "profile", "timeline"],
    section(
      "request",
      t("Inspect a response", "Анализ ответа", "Antwort untersuchen"),
      t(
        "Fetch and XHR expose method, URL, status, duration and available headers. GraphQL operation names help sort calls. Headers and copied cURL commands can include credentials even in Light. Inspect them before sharing or running them.",
        "Для fetch и XHR видны метод, URL, статус, длительность и доступные заголовки. Имена операций GraphQL помогают различать запросы. Даже в Light заголовки и скопированные команды cURL могут содержать данные авторизации. Проверяйте их перед отправкой или запуском.",
        "Bei Fetch und XHR siehst du Methode, URL, Status, Dauer und verfügbare Header. GraphQL-Operationsnamen helfen bei der Zuordnung. Selbst in Light können Header und kopierte cURL-Befehle Zugangsdaten enthalten. Prüfe sie vor dem Teilen oder Ausführen.",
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
        "Open Recording and enable bodies. Apply and repeat the request with test data. Older agents accept `bodies: true`. Past requests stay unchanged. GET can have no body, 204 has no content and status 0 means no HTTP response was available.",
        "Откройте «Запись» и включите тела сообщений. Примените изменения и повторите запрос с тестовыми данными. Для старого агента укажите `bodies: true`. Прошлые запросы сохраняются без изменений. У GET может не быть тела, у 204 нет содержимого, а статус 0 означает отсутствие HTTP-ответа.",
        "Aktiviere unter Aufnahme die Nachrichteninhalte. Klicke auf Anwenden und wiederhole die Anfrage mit Testdaten. Ältere Agenten akzeptieren `bodies: true`. Bisherige Anfragen bleiben unverändert. GET kann ohne Inhalt auskommen, 204 hat keinen Inhalt und Status 0 bedeutet, dass keine HTTP-Antwort vorlag.",
      ),
      t(
        "Native-only traffic, binary and large payloads may be missing. Enable WebSocket in Recording (`sockets: true` in older agents), then open a new socket. To see the message text, also enable bodies.",
        "Запросы из нативного кода, бинарные и большие тела могут отсутствовать. Включите WebSocket в «Записи» (`sockets: true` для старого агента), затем откройте новое соединение. Для текста сообщений включите также сбор тел.",
        "Rein nativer Datenverkehr, Binärdaten und große Inhalte können fehlen. Aktiviere WebSocket unter Aufnahme (`sockets: true` bei älteren Agenten) und öffne eine neue Verbindung. Aktiviere für den Nachrichtentext auch die Inhalte.",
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
    t("State", "State", "State"),
    t(
      "Open State to see the fields shared by a connected Redux, Zustand or custom store. Use Timeline → State to find the action that changed a field.",
      "В State видны доступные поля Redux, Zustand или собственного стора. В Timeline → State найдите действие, которое изменило поле.",
      "Unter State siehst du die freigegebenen Felder eines verbundenen Redux-, Zustand- oder eigenen Stores. Suche unter Timeline → State nach der Aktion, die ein Feld geändert hat.",
    ),
    ["storage", "agent", "renders", "privacy"],
    section(
      "tree",
      t(
        "Inspect a live store",
        "Как открыть дерево",
        "Einen Store live ansehen",
      ),
      t(
        "Import `pulse` from `inspector.ts` and register a reader after creating your store. For a quick test, use this sample object. For your own store, replace the reader with `() => store.getState()`.",
        "Импортируйте `pulse` из `inspector.ts` и зарегистрируйте функцию чтения после создания стора. Для проверки подойдёт тестовый объект из примера. Для своего стора замените функцию на `() => store.getState()`.",
        "Importiere `pulse` aus `inspector.ts` und registriere nach dem Erstellen des Stores eine Lesefunktion. Probiere es mit diesem Testobjekt aus. Verwende für deinen Store `() => store.getState()`.",
      ),
      js(`import { pulse } from './inspector'

const preferences = { theme: { name: 'dark', contrast: 2 } }
const unsubscribe = pulse?.inspectState('Preferences', () => preferences)`),
      t(
        "Select the connected device in the desktop app. If you opened a saved session, choose Sessions → Follow live. Open State and find `Preferences → theme → name`. All branches open automatically in `light`, `inspect` and `profile`. You should see `dark` immediately. Search for a key or value, collapse a branch or choose Refresh to read the store again.",
        "Выберите подключённое устройство в десктопном приложении. Если открыли запись, вернитесь к текущей сессии через Sessions → Follow live. В State найдите `Preferences → theme → name`. В `light`, `inspect` и `profile` все ветви сразу раскрыты. Вы увидите значение `dark`. Можно искать по ключу или значению, сворачивать ветви и обновлять снимок кнопкой Refresh.",
        "Wähle in der Desktop-App das verbundene Gerät. Kehre aus einer gespeicherten Sitzung über Sessions → Follow live zurück. Öffne State und suche `Preferences → theme → name`. In `light`, `inspect` und `profile` sind alle Zweige aufgeklappt. Du siehst `dark` sofort. Suche nach Schlüsseln oder Werten, klappe Zweige ein oder lies den Store mit Refresh erneut aus.",
      ),
      t(
        "Live trees require `__DEV__` and a local HTTP connection, by default `http://127.0.0.1:7391`. Use test data only. State shows values without masking, including sensitive fields. The agent skips getters and marks circular references. Choose Next page to continue, or enter a zero-based array index and select Go to index. Open value loads a long string or a deep branch. Search covers the current page. Back reads the previous page again.",
        "Для просмотра нужны `__DEV__` и локальное подключение по HTTP. Адрес по умолчанию — `http://127.0.0.1:7391`. Используйте только тестовые данные. В State все значения видны без маскирования, включая чувствительные поля. Агент пропускает геттеры и отмечает циклические ссылки. Нажмите «Следующая страница» для продолжения или введите индекс элемента массива с нуля и нажмите «К индексу». Кнопка «Открыть значение» загружает длинный текст или глубокую ветку. Поиск действует на текущей странице. Кнопка «Назад» заново читает предыдущую страницу.",
        "Die Live-Ansicht braucht `__DEV__` und eine lokale HTTP-Verbindung, standardmäßig über `http://127.0.0.1:7391`. Nutze nur Testdaten. State zeigt alle Werte im Klartext, auch sensible Felder. Der Agent überspringt Getter und markiert Zirkelbezüge. „Nächste Seite“ führt zu weiteren Einträgen. Gib einen Array-Index ab null ein und klicke auf „Zum Index“. „Wert öffnen“ lädt langen Text oder einen tief verschachtelten Zweig. Die Suche gilt für die aktuelle Seite. „Zurück“ liest die vorige Seite erneut.",
      ),
    ),
    section(
      "slices",
      t(
        "Find a missing Redux slice",
        "Как найти пропавший слайс Redux",
        "Fehlende Redux-Slices finden",
      ),
      t(
        "Connect `pulse.redux` and open State. The heading counts the current root keys, including `_persist` when present. Large stores start collapsed. Each row can preview up to two values, such as `count = 3`. Expand the row for the full tree. Search also checks loaded fields outside the preview. Choose Expand slices to open them all. Clear the search to restore your previous view.",
        "Подключите `pulse.redux` и откройте State. В заголовке видно число корневых ключей, включая `_persist`, если он есть. Большие сторы сначала свёрнуты. В строке слайса видны до двух значений, например `count = 3`. Нажмите на строку, чтобы увидеть всё дерево, или на «Развернуть слайсы», чтобы открыть все ветки. Поиск проверяет и загруженные поля, не попавшие в короткий пример. Очистите поиск, чтобы вернуться к прежнему виду.",
        "Verbinde `pulse.redux` und öffne State. Der Titel zählt die aktuellen Schlüssel der obersten Ebene einschließlich `_persist`, falls vorhanden. Große Stores sind zunächst eingeklappt. Jede Zeile kann bis zu zwei Werte zeigen, etwa `count = 3`. Öffne eine Zeile für den ganzen Baum oder klicke auf „Slices aufklappen“. Die Suche berücksichtigt auch geladene Felder außerhalb der Vorschau. Lösche die Suche für die vorige Ansicht.",
      ),
      t(
        "If a recording filter is active, click Edit paths. Clear Live state paths and apply to restore all entries shared by the app. A label reading Values hidden by the app means only the name is available. Pulse cannot open those values.",
        "Если действует фильтр записи, нажмите «Изменить пути», очистите поле путей состояния и нажмите «Применить». Снова отобразятся все доступные ветки. Строка «Значения скрыты приложением» означает, что приложение передало только имя слайса. Открыть его содержимое из Pulse нельзя.",
        "Wenn ein Aufnahmefilter aktiv ist, klicke auf „Pfade bearbeiten“. Leere die Pfade im aktuellen Zustand und übernimm die Änderung. „Werte durch die App ausgeblendet“ bedeutet, dass die App nur den Namen teilt. Pulse hat keinen Zugriff auf die Inhalte.",
      ),
      t(
        "By default you can expand every slice to see its values. To manage visibility in Pulse, remove `statePaths` and `allowStatePath` from the development app. Use `Redux.cart.**` in Recording to focus on one slice. If the app already uses `statePaths` and its root keys are safe to share, add `reduxSliceNames: true` to the existing start call. This example shares the theme name and lists other root keys without their values. Empty app paths still block the store.",
        "По умолчанию можно раскрыть каждый слайс и увидеть все его поля. Для управления видимостью из Pulse уберите `statePaths` и `allowStatePath` из дев-сборки. В поле путей в настройках записи укажите `Redux.cart.**` для просмотра одного слайса. Если приложение уже использует `statePaths` и имена корневых ключей можно показать, добавьте `reduxSliceNames: true` в существующий вызов start. В примере видны название темы и имена остальных слайсов без значений. Пустой список путей в приложении по-прежнему закрывает доступ ко всему стору.",
        "Standardmäßig lässt sich jeder Slice mit seinen Werten öffnen. Um die Sichtbarkeit in Pulse zu steuern, entferne `statePaths` und `allowStatePath` aus der Entwicklungs-App. Gib unter Aufnahme `Redux.cart.**` für einen einzelnen Slice ein. Wenn die App `statePaths` verwendet und die Namen der obersten Ebene freigeben darf, ergänze im bestehenden Startaufruf `reduxSliceNames: true`. Das Beispiel zeigt den Namen des Farbschemas und die übrigen Slices ohne Werte. Eine leere Pfadliste in der App sperrt weiterhin den gesamten Store.",
      ),
      js(`if (__DEV__) {
  require('@madreir/react-native-pulse').start({
    reduxSliceNames: true,
    statePaths: ['Redux.theme.name'],
  })
}`),
    ),
    section(
      "history",
      t(
        "Changes in Timeline",
        "Изменения в Timeline",
        "Änderungen in der Timeline",
      ),
      t(
        "`inspectState` provides a live view. Call `unsubscribe?.()` to remove it. Use an adapter below for actions. In `light`, Timeline records changed field names. In `inspect` and `profile`, values may be stored in full. Set `stateValues: false` to exclude them from Timeline. `statePaths` limits the live tree and also disables history values.",
        "`inspectState` показывает текущее состояние. `unsubscribe?.()` отключает просмотр. Для записи действий используйте адаптер ниже. В `light` Timeline показывает имена изменённых полей. В `inspect` и `profile` значения могут сохраняться открытым текстом. Задайте `stateValues: false`, чтобы исключить их из Timeline. Параметр `statePaths` ограничивает дерево и отключает значения в истории.",
        "`inspectState` liefert die Live-Ansicht. `unsubscribe?.()` entfernt sie. Nutze für Aktionen einen der folgenden Adapter. In `light` erfasst die Timeline geänderte Feldnamen. In `inspect` und `profile` können Werte im Klartext gespeichert werden. Mit `stateValues: false` schließt du sie aus der Timeline aus. `statePaths` begrenzt den Baum und deaktiviert Werte im Verlauf.",
      ),
      t(
        "For a live view alone, open Recording → State. Turn off Actions in Timeline, leave Live state tree on and apply. Pulse then skips comparisons in Redux and Zustand and stops reading Redux on each action. Automatic errors have a separate switch.",
        "Если нужно только дерево, откройте «Запись → Состояние». Отключите «Действия в ленте», оставьте включённым «Текущее состояние» и нажмите «Применить». Pulse перестанет сравнивать состояния Redux и Zustand и читать Redux при каждом действии. Сбор ошибок включается отдельно.",
        "Für die Live-Ansicht allein öffne Aufnahme → Zustand. Schalte „Aktionen in der Zeitachse“ aus, lasse „Aktueller Zustandsbaum“ aktiv und übernimm die Änderung. Pulse überspringt dann die Vergleiche bei Redux und Zustand und liest Redux nicht mehr bei jeder Aktion. Die automatische Fehlererfassung hat einen eigenen Schalter.",
      ),
    ),
    section(
      "instances",
      t("Separate stores", "Разделение сторов", "Stores unterscheiden"),
      js(
        "const off = pulse?.scope('Checkout').zustand(useCheckout)\npulse?.scope('Catalog').query(queryClient)",
      ),
      t(
        "Give each instance its own `scope`, even when both use Zustand. Call `off?.()` to unsubscribe.",
        "Задайте каждому экземпляру свой `scope`, даже если оба используют Zustand. Для отписки вызовите `off?.()`.",
        "Gib jeder Instanz einen eigenen `scope`, auch bei zwei Zustand-Stores. Mit `off?.()` beendest du das Abonnement.",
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
pulse?.mobx(spy, () => toJS(store)) // MobX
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
    t("Storage", "Storage", "Storage"),
    t(
      "Connect MMKV, Redux Persist, AsyncStorage or your own adapter to inspect existing keys and values on a live device.",
      "Подключите MMKV, Redux Persist, AsyncStorage или свой адаптер, чтобы увидеть уже сохранённые ключи и значения на подключённом устройстве.",
      "Binde MMKV, Redux Persist, AsyncStorage oder einen eigenen Adapter ein und prüfe vorhandene Schlüssel und Werte auf dem verbundenen Gerät.",
    ),
    ["secure", "state", "privacy"],
    section(
      "persist",
      t(
        "Read an existing store",
        "Как открыть хранилище",
        "Vorhandenen Speicher öffnen",
      ),
      t(
        "Use Pulse RN and SDK 0.7.0 or later. Import your existing `pulse` and register the instance that actually stores the data. A single shared MMKV can hold any number of Redux Persist keys. Each line below is an alternative.",
        "Используйте Pulse RN и SDK версии 0.7.0 или новее. Импортируйте существующий `pulse` и передайте экземпляр, который сохраняет данные. Одно подключение общего MMKV охватывает все его записи Redux Persist. Выберите подходящую строку.",
        "Verwende Pulse RN und das SDK ab Version 0.7.0. Importiere die vorhandene `pulse`-Instanz und registriere den tatsächlich verwendeten Speicher. Ein gemeinsam genutztes MMKV deckt alle darin gespeicherten Redux-Persist-Schlüssel ab. Wähle die passende Zeile.",
      ),
      js(`pulse?.persist(mmkv)
pulse?.persist(persistConfig)
pulse?.persist(useCart.persist.getOptions())
pulse?.persist(AsyncStorage, { name: 'Cache' })
pulse?.persist(storage, { name: 'Preferences', keys: ['theme', 'lang'] })`),
      t(
        "For separate instances, call `pulse?.persist(store)` once per instance. Use `name` for a custom label. A Redux Persist config uses `key`, `storage` and `keyPrefix`, which defaults to `persist:`. For adapters without `getAllKeys`, pass known keys or a function. A custom reader can return a promise.",
        "Подключите каждый отдельный экземпляр через `pulse?.persist(store)`. Для своего названия задайте `name`. Из конфигурации Redux Persist используются `key`, `storage` и `keyPrefix`, по умолчанию `persist:`. Если нет `getAllKeys`, передайте известные ключи или функцию. Чтение может быть асинхронным.",
        "Rufe `pulse?.persist(store)` einmal pro Instanz auf. Mit `name` kannst du eine Bezeichnung wählen. Redux Persist liefert `key`, `storage` und `keyPrefix`, standardmäßig `persist:`. Ohne `getAllKeys` kannst du bekannte Schlüssel oder eine Funktion angeben. Der Leser darf ein Promise zurückgeben.",
      ),
      js(`const detach = pulse?.persist(cache, {
  name: 'Cart',
  keys: () => cache.listKeys(),
  read: key => cache.read(key),
})
// When closing the store
detach?.()`),
      t(
        "Open Storage and choose a store. Search all keys filters before reading up to 128 values per page. The lower search field filters the loaded page by key or visible value. Use Hide values to mask the screen. `persist` leaves methods untouched and does not create Timeline events.",
        "Откройте Storage и выберите хранилище. Поле «Искать по всем ключам» отбирает записи до чтения значений. На странице до 128 записей. Нижнее поле ищет по ключам и видимым значениям текущей страницы. Кнопка «Скрыть значения» включает маску на экране. `persist` сохраняет методы без изменений и не создаёт событий в Timeline.",
        "Öffne Storage und wähle den Speicher. „Alle Schlüssel durchsuchen“ filtert vor dem Lesen von bis zu 128 Werten je Seite. Das untere Suchfeld sucht nach Schlüsseln und sichtbaren Werten auf der aktuellen Seite. „Werte ausblenden“ maskiert die Anzeige. `persist` lässt Methoden unverändert und erzeugt keine Timeline-Ereignisse.",
      ),
      t(
        "Auto expands JSON and Redux Persist fields. To compare one record with the tree, choose Stored text for MMKV or Original value for another adapter. For MMKV you can also choose Number, Boolean or Bytes when available. MMKV may return the same data for empty text and `false`. If both appear, choose the type your app wrote. Back restores your filter.",
        "В режиме «Авто» Pulse разбирает JSON и поля Redux Persist. Чтобы сверить запись с деревом, выберите «Исходный текст» для MMKV или «Исходное значение» для другого адаптера. Для MMKV также доступны «Число», «Логическое» и «Байты», если хранилище поддерживает эти методы. Для пустой строки и `false` MMKV может вернуть одинаковые данные. Если видны оба варианта, выберите тип, с которым приложение записало значение. Кнопка «Назад» вернёт к списку с тем же фильтром.",
        "Auto zeigt JSON und die Felder von Redux Persist als Baum an. Vergleiche einen Eintrag über „Gespeicherter Text“ für MMKV oder „Originalwert“ für andere Adapter. Für MMKV gibt es je nach Instanz auch „Zahl“, „Wahrheitswert“ und „Bytes“. MMKV kann für leeren Text und `false` dieselben Daten liefern. Wenn beides angezeigt wird, wähle den beim Schreiben verwendeten Typ. „Zurück“ stellt den Filter wieder her.",
      ),
      t(
        "To read a group, enter part of a key such as `price.` in Search all keys. Choose Number beside it and press Filter. Leave the field empty to apply it to the whole store. The choice carries over to the next page. You can still select another type for a single key. Auto can mistake a number for short text, so choose the type your app wrote when comparing values.",
        "Для группы записей введите часть ключа, например `price.`, в поле «Искать по всем ключам». Рядом выберите «Число» и нажмите «Фильтр». Пустое поле применяет выбор ко всему хранилищу. Тип сохранится на следующей странице. Для отдельного ключа можно выбрать другой тип. Режим «Авто» иногда принимает число за короткую строку. Для проверки выберите тип, который использовало приложение при записи.",
        "Gib einen Teil des Schlüssels wie `price.` in „Alle Schlüssel durchsuchen“ ein. Wähle daneben „Zahl“ und klicke auf „Filter“. Mit leerem Feld gilt die Auswahl für den ganzen Speicher. Der Typ bleibt auf der nächsten Seite erhalten und lässt sich für einzelne Schlüssel ändern. Auto kann eine Zahl als kurzen Text lesen. Wähle zum Prüfen den beim Schreiben verwendeten Typ.",
      ),
    ),
    section(
      "observed",
      t("Read the tree", "Как читать дерево", "Den Baum lesen"),
      t(
        "Select the device, then open Storage. From a saved recording, choose Sessions → Follow live first. These steps work in `light`, `inspect` and `profile`. With `persist` values are visible immediately. For `observeStorage` or `storage` click `********` to reveal one value. Click again to hide it.",
        "Выберите устройство и откройте Storage. Из сохранённой записи сначала вернитесь через Sessions → Follow live. Просмотр доступен в `light`, `inspect` и `profile`. У `persist` значения видны сразу. Для `observeStorage` или `storage` нажмите на `********`, чтобы увидеть значение. Повторный клик скроет его.",
        "Wähle das Gerät und öffne Storage. Kehre aus einer Aufnahme zuerst über Sessions → Follow live zurück. Die Ansicht ist in `light`, `inspect` und `profile` verfügbar. Bei `persist` sind Werte sofort sichtbar. Klicke für `observeStorage` oder `storage` auf `********`, um einen Wert anzuzeigen. Klicke erneut, um ihn auszublenden.",
      ),
      t(
        "An individually revealed value hides again when it changes, its branch collapses, you switch tabs or the window loses focus. Invalid JSON stays a string.",
        "Отдельно раскрытое значение скроется при изменении, сворачивании ветви, смене вкладки или потере фокуса окна. Если JSON не удалось разобрать, останется исходная строка.",
        "Ein einzeln aufgedeckter Wert wird wieder verdeckt, wenn er sich ändert, du den Zweig einklappst, den Tab wechselst oder das Fenster den Fokus verliert. Ungültiges JSON bleibt eine Zeichenkette.",
      ),
      t(
        "Use test data in `__DEV__` over local HTTP. The desktop receives the original values in memory. Stars only hide them on screen. Live snapshots stay out of recordings and exports.",
        "Используйте тестовые данные в `__DEV__` и локальное подключение по HTTP. Исходные значения передаются в память десктопного приложения. Звёздочки скрывают их только на экране. Снимки дерева не попадают в запись и экспорт.",
        "Nutze Testdaten in `__DEV__` über eine lokale HTTP-Verbindung. Die Desktop-App erhält die Originalwerte im Arbeitsspeicher. Sternchen verbergen sie nur auf dem Bildschirm. Live-Daten gelangen weder in Aufnahmen noch in Exporte.",
      ),
    ),
    section(
      "plain",
      t(
        "AsyncStorage and MMKV",
        "AsyncStorage и MMKV",
        "AsyncStorage und MMKV",
      ),
      js(`import AsyncStorage from '@react-native-async-storage/async-storage'
import { pulse } from './inspector'

export const cache = pulse?.observeStorage(AsyncStorage, {
  name: 'Cache',
}) ?? AsyncStorage`),
      t(
        "Use `cache` throughout your app. `observeStorage` returns a wrapper and works with read-only modules. For an MMKV instance with writable methods, `storage` wraps them in place. Call `undo?.()` to restore them.",
        "Используйте `cache` в приложении. `observeStorage` возвращает обёртку и работает с модулями только для чтения. У экземпляра MMKV с изменяемыми методами `storage` оборачивает их на месте. Вызов `undo?.()` вернёт исходные методы.",
        "Verwende `cache` in der App. `observeStorage` liefert einen Wrapper und funktioniert mit schreibgeschützten Modulen. Bei einer MMKV-Instanz mit beschreibbaren Methoden ersetzt `storage` die Methoden direkt. Mit `undo?.()` stellst du sie wieder her.",
      ),
      js("const undo = pulse?.storage(mmkv, { name: 'Preferences' })"),
      t(
        "With `getAllKeys` and `multiGet`, `getItem` or typed readers such as `getString`, the agent can read existing entries. If listing or reading keys is unavailable, the tree shows successful reads and writes observed during the current session.",
        "Если у библиотеки есть `getAllKeys` и один из методов чтения (`multiGet`, `getItem` или типизированный метод вроде `getString`), агент может показать уже сохранённые записи. Если получить ключи или прочитать их не удалось, дерево строится по успешным чтениям и записям текущей сессии.",
        "Mit `getAllKeys` und `multiGet`, `getItem` oder typisierten Methoden wie `getString` kann der Agent bestehende Einträge lesen. Kann er die Schlüssel nicht auflisten oder auslesen, zeigt der Baum die in der aktuellen Sitzung beobachteten erfolgreichen Lese- und Schreibvorgänge.",
      ),
    ),
    section(
      "projection",
      t(
        "Read selected fields",
        "Читайте выбранные поля",
        "Ausgewählte Felder lesen",
      ),
      t(
        "Use `inspectStorage` for a read-only view. Return only test fields you want Pulse to see. This reader skips enumeration and leaves the store methods untouched. Call `remove?.()` to unregister it.",
        "Используйте `inspectStorage` для чтения выбранных полей. Возвращайте только тестовые поля, которые хотите показать в Pulse. Пример обходится без перебора ключей и замены методов. Для отключения вызовите `remove?.()`.",
        "Nutze `inspectStorage` für eine schreibgeschützte Ansicht. Gib nur die vorgesehenen Testfelder zurück. Der Leser kommt ohne Auflisten der Schlüssel und ohne Änderung der Methoden aus. Mit `remove?.()` meldest du ihn ab.",
      ),
      js(`const remove = pulse?.inspectStorage('Preferences', () => ({
  theme: mmkv.getString('theme'),
}))`),
      t(
        "For operation history plus a custom live reader, pass `previewEntries` to `observeStorage`. For secure wrappers, `area: 'secure'` picks Keychain on iOS and Keystore on Android. Use explicit platform names on older versions.",
        "Чтобы совместить историю операций со своим способом чтения, передайте `previewEntries` в `observeStorage`. Для защищённых хранилищ достаточно `area: 'secure'`. Агент выберет Keychain на iOS и Keystore на Android. В старых версиях задайте вкладку явно.",
        "Für Verlauf und eigenen Leser übergib `previewEntries` an `observeStorage`. Bei geschützten Speichern wählt `area: 'secure'` Keychain auf iOS und Keystore auf Android. Gib bei älteren Versionen den Bereich explizit an.",
      ),
    ),
    section(
      "two",
      t(
        "Two secure stores",
        "Два защищённых хранилища",
        "Zwei geschützte Speicher",
      ),
      t(
        "If you use react-native-keychain and expo-secure-store, save this as `two-stores.ts` next to `inspector.ts`. Give each library a distinct `name`. Always set `area` for secure storage. It selects the Keychain or Keystore tab.",
        "Если вы используете react-native-keychain и expo-secure-store, сохраните пример в `two-stores.ts` рядом с `inspector.ts`. Задайте библиотекам разные `name`. Для защищённого хранилища всегда указывайте `area`. От него зависит вкладка Keychain или Keystore.",
        "Nutzt du react-native-keychain und expo-secure-store, speichere dieses Modul als `two-stores.ts` neben `inspector.ts`. Vergib für jede Bibliothek einen eigenen `name`. Setze bei geschützten Speichern immer `area`. Damit wählst du den Tab Keychain oder Keystore.",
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
      t(
        "Import the wrappers in your app. Run this from a debug button with a fresh test key.",
        "Импортируйте обёртки в приложение. Вызовите эту функцию с отладочной кнопки. Для примера возьмите свободный тестовый ключ.",
        "Importiere die Wrapper in deine App. Rufe diese Funktion über eine Debug-Schaltfläche mit einem freien Testschlüssel auf.",
      ),
      js(`import { auth, settings } from './two-stores'

async function testStorage() {
  if (!__DEV__) return
  await auth.hasGenericPassword()
  await settings.setItemAsync('pulse_demo', JSON.stringify({
    theme: { name: 'dark', contrast: 2 },
  }))
}`),
      t(
        "In Storage → Keychain on iOS or Storage → Keystore on Android, find `App · SecureStore → pulse_demo → theme`. Click the stars beside `name`. You should see `dark` while `contrast` stays hidden. After the test, run `await settings.deleteItemAsync('pulse_demo')`.",
        "Откройте Storage → Keychain на iOS или Storage → Keystore на Android. Найдите `App · SecureStore → pulse_demo → theme`. Нажмите на звёздочки рядом с `name`. Появится `dark`, а `contrast` останется скрытым. После проверки удалите тестовую запись через `await settings.deleteItemAsync('pulse_demo')`.",
        "Öffne unter iOS Storage → Keychain oder unter Android Storage → Keystore. Suche `App · SecureStore → pulse_demo → theme`. Klicke auf die Sternchen neben `name`. Jetzt siehst du `dark`, während `contrast` verborgen bleibt. Lösche den Testeintrag danach mit `await settings.deleteItemAsync('pulse_demo')`.",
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
        "For ordinary storage, `values: true` can record values in plain text. Secure storage history omits values and sizes. `showNames: true` can include key or service names in history. Live previews have separate permissions.",
        "Для обычного хранилища `values: true` может записать значения открытым текстом. История защищённого хранилища пропускает значения и размеры. `showNames: true` добавляет доступные имена ключей или сервисов в историю. У просмотра текущих данных отдельные настройки доступа.",
        "Bei regulärem Speicher kann `values: true` Werte im Klartext aufzeichnen. Bei geschütztem Speicher fehlen Werte und Größen im Verlauf. `showNames: true` kann Schlüssel- oder Dienstnamen im Verlauf anzeigen. Live-Ansichten haben eigene Zugriffsrechte.",
      ),
    ),
  ),
  guide(
    "secure",
    1,
    t("Keychain and Keystore", "Keychain и Keystore", "Keychain und Keystore"),
    t(
      "Select a key to inspect the value stored by your development app. A separate system snapshot shows metadata.",
      "Выберите ключ, чтобы увидеть значение из хранилища дев-сборки. Системные метаданные доступны отдельным снимком.",
      "Wähle einen Schlüssel, um den gespeicherten Wert der Entwicklungs-App zu sehen. Systemmetadaten stehen in einer separaten Ansicht zur Verfügung.",
    ),
    ["storage", "privacy"],
    section(
      "entries",
      t(
        "Read a saved app entry",
        "Как прочитать сохранённую запись",
        "Gespeicherten App-Eintrag lesen",
      ),
      t(
        "Use test data in `__DEV__` with Pulse RN and SDK 0.7.0 or later. Register the app’s own adapter with `getAllKeys()` and `getItem(key)` once. It must enforce the same access checks as the app. Use a distinct name per provider.",
        "Используйте тестовые данные в `__DEV__`. Понадобятся Pulse RN и SDK версии 0.7.0 или новее. Один раз подключите адаптер приложения с методами `getAllKeys()` и `getItem(key)`. В нём должны действовать штатные проверки доступа. Задайте каждому источнику своё имя.",
        "Nutze Testdaten in `__DEV__` mit Pulse RN und dem SDK ab Version 0.7.0. Registriere den App-Adapter mit `getAllKeys()` und `getItem(key)` einmalig. Die Zugriffskontrollen der App müssen weiterhin gelten. Gib jedem Anbieter einen eigenen Namen.",
      ),
      js(`pulse?.storage(appStore, {
  name: 'Test preferences',
  area: 'secure',
  browse: true,
})`),
      t(
        "Open Storage → Keychain on iOS or Storage → Keystore on Android. Select a provider and filter keys if needed. Show value reads one entry next to its key, including entries saved before connection. Refresh reloads keys. Selecting a different key or leaving the window hides the value. Inspector reads stay out of Timeline and exports.",
        "Откройте Storage → Keychain на iOS или Storage → Keystore на Android. Выберите источник и при необходимости отфильтруйте ключи. Кнопка «Показать значение» открывает рядом с ключом одну запись, даже сохранённую до подключения. «Обновить» заново загружает ключи. При выборе другого ключа или потере фокуса значение исчезнет. Запросы инспектора не попадают в ленту и экспорт.",
        "Öffne unter iOS Storage → Keychain und unter Android Storage → Keystore. Wähle den Anbieter und filtere bei Bedarf die Schlüssel. „Wert anzeigen“ liest einen Eintrag neben seinem Schlüssel, auch wenn er schon vor der Verbindung vorhanden war. „Aktualisieren“ lädt die Schlüssel neu. Bei einem anderen Schlüssel oder Fokusverlust verschwindet der Wert. Inspektorzugriffe bleiben außerhalb von Timeline und Exporten.",
      ),
      t(
        "If a value is unavailable, check the device lock and Recording settings, then refresh. Pulse reads only entries exposed by the app adapter. The system metadata view does not export cryptographic keys.",
        "Если значение недоступно, проверьте блокировку устройства и настройки записи, затем обновите список. Pulse читает только записи, доступные через адаптер приложения. Системный снимок метаданных не экспортирует ключи шифрования.",
        "Bei einem nicht verfügbaren Wert prüfe die Gerätesperre und die Aufnahmeeinstellungen. Lade die Liste dann neu. Pulse liest nur die Einträge des App-Adapters. Die Systemansicht exportiert keine kryptografischen Schlüssel.",
      ),
    ),
    section(
      "preview",
      t(
        "Why is the tree empty?",
        "Почему дерево пустое?",
        "Warum ist der Baum leer?",
      ),
      t(
        "Open a live desktop session in `__DEV__` over local HTTP. Connect the library with `observeStorage`. Check `area` and select Keychain on iOS or Keystore on Android. If a tab is hidden, enable it in Inspector → Settings.",
        "Откройте текущую сессию в десктопном приложении. Нужны `__DEV__` и локальное подключение по HTTP. Подключите библиотеку через `observeStorage`. Проверьте `area` и выберите Keychain на iOS или Keystore на Android. Если вкладка скрыта, включите её в Inspector → Settings.",
        "Öffne eine Live-Sitzung in der Desktop-App mit `__DEV__` über lokales HTTP. Binde die Bibliothek mit `observeStorage` ein. Prüfe `area` und wähle Keychain unter iOS oder Keystore unter Android. Aktiviere ausgeblendete Tabs unter Inspector → Settings.",
      ),
      t(
        "Without `browse`, the tree follows successful reads and writes through the wrapper in this session. Direct imports of the original library, native calls and earlier operations bypass it. Pulse RN never requests credentials on its own. `hasGenericPassword()` checks existence only. Its call appears in Timeline, but it supplies no value for the tree.",
        "Без `browse` значения появляются после успешного чтения или записи через обёртку в этой сессии. Прямые импорты исходной библиотеки, нативные вызовы и операции до подключения обёртка не видит. Pulse RN сам не запрашивает пароли. Вызов `hasGenericPassword()` проверяет только наличие записи. Он появится в Timeline, но значения для дерева не вернёт.",
        "Ohne `browse` liefern nur erfolgreiche Lese- und Schreibvorgänge über den Wrapper in dieser Sitzung Werte. Direkte Importe der Bibliothek, native Aufrufe und frühere Vorgänge bleiben unsichtbar. Pulse RN fragt selbst keine Zugangsdaten ab. `hasGenericPassword()` prüft nur, ob ein Eintrag existiert. Der Aufruf erscheint in der Timeline, liefert aber keinen Wert für den Baum.",
      ),
      t(
        "Using expo-secure-store alone? Call `testSecureStore()` from a debug button. It reads a test entry or creates one if the key is missing. No extra native module is required.",
        "Если вы используете только expo-secure-store, вызовите `testSecureStore()` с отладочной кнопки. Функция прочитает тестовую запись или создаст её, если ключа ещё нет. Дополнительный нативный модуль не нужен.",
        "Nutzt du nur expo-secure-store? Rufe `testSecureStore()` über eine Debug-Schaltfläche auf. Die Funktion liest einen Testeintrag oder legt ihn an, falls der Schlüssel fehlt. Dafür brauchst du kein zusätzliches natives Modul.",
      ),
      js(`import { Platform } from 'react-native'
import * as SecureStore from 'expo-secure-store'
import { pulse } from './inspector'

const settings = pulse?.observeStorage(SecureStore, {
  area: Platform.OS === 'ios' ? 'keychain' : 'keystore',
  name: 'App · SecureStore',
}) ?? SecureStore

export async function testSecureStore() {
  if (!__DEV__ || !pulse) return
  const key = 'pulse_demo'
  if ((await settings.getItemAsync(key)) === null) {
    await settings.setItemAsync(key, JSON.stringify({
      theme: { name: 'dark', contrast: 2 },
    }))
  }
}`),
      t(
        "Find `pulse_demo` under `App · SecureStore`. Click `********` to show a single field and click the value to hide it. Removing an entry through the wrapper removes it from the tree. Use test data only. The desktop receives the original values even when they are hidden on screen.",
        "Найдите `pulse_demo` в `App · SecureStore`. Нажмите `********`, чтобы увидеть одно поле, и нажмите на значение, чтобы скрыть его. Удаление записи через обёртку уберёт её из дерева. Используйте только тестовые данные. Компьютер получает исходные значения, даже когда они скрыты на экране.",
        "Suche `pulse_demo` unter `App · SecureStore`. Klicke auf `********`, um ein Feld einzublenden, und auf den Wert, um ihn wieder zu verbergen. Löschst du den Eintrag über den Wrapper, verschwindet er aus dem Baum. Nutze nur Testdaten. Die Desktop-App erhält auch bei verdeckter Anzeige die Originalwerte.",
      ),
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
        "The optional system snapshot contains metadata only. Install the module from the extracted archive and rebuild the debug app. Run the second command only for iOS.",
        "В системном снимке только метаданные. Установите модуль из архива и пересоберите отладочное приложение. Вторая команда нужна только на iOS.",
        "Die Systemaufnahme enthält nur Metadaten. Installiere das Modul aus dem Archiv und erstelle den Debug-Build neu. Der zweite Befehl gilt nur für iOS.",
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
    t(
      "Integrations and HTTP API",
      "Интеграции и HTTP API",
      "Integrationen und HTTP-API",
    ),
    t(
      "Browse integration examples before connecting a device. Report a custom metric from JavaScript or read a recording over HTTP.",
      "Найдите пример интеграции ещё до подключения устройства. Отправьте свою метрику из JavaScript или прочитайте запись по HTTP.",
      "Sieh dir Integrationsbeispiele schon vor der Geräteverbindung an. Melde eine eigene Metrik aus JavaScript oder lies Aufnahmen über HTTP.",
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
        "Use a unique ID. `setup` runs in the app and can return a cleanup function. Open Integrations, search for your library and copy the matching example. The estimated frame interval is now in Memory & FPS.",
        "Используйте уникальный ID. `setup` выполняется внутри приложения и может вернуть функцию очистки. Откройте «Интеграции», найдите библиотеку и скопируйте подходящий пример. Оценка интервала между кадрами теперь в Memory & FPS.",
        "Vergib eine eindeutige ID. `setup` läuft in der App und kann eine Aufräumfunktion zurückgeben. Öffne Integrationen, suche deine Bibliothek und kopiere das passende Beispiel. Den geschätzten Bildabstand findest du jetzt unter Memory & FPS.",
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
      t(
        "GET `/api/v1/capture/{id}` returns settings for a connected agent. GET `/api/v1/capture-profiles` lists saved profiles without filter text. Use the current `revision` with POST to apply changes or DELETE to reset. If Pulse returns 409, read the current settings again.",
        "GET `/api/v1/capture/{id}` возвращает настройки подключённого агента. GET `/api/v1/capture-profiles` показывает сохранённые профили без текста фильтров. Передайте текущую `revision` в POST для применения или в DELETE для сброса. При ответе 409 заново прочитайте настройки.",
        "GET `/api/v1/capture/{id}` liefert die Einstellungen eines verbundenen Agenten. GET `/api/v1/capture-profiles` listet gespeicherte Profile ohne Filtertexte auf. Verwende die aktuelle `revision` mit POST zum Anwenden oder mit DELETE zum Zurücksetzen. Lies bei 409 die aktuellen Einstellungen erneut.",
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
    ["agent", "recording", "secure", "network"],
    section(
      "data",
      t("What gets stored", "Что сохраняется", "Gespeicherte Daten"),
      t(
        "The agent sends live State and Storage snapshots to the desktop app without redaction, including sensitive fields. The stars in Storage only hide values on screen. Snapshots stay in memory and are excluded from SQLite and exports. Timeline records events separately and can include state changes and ordinary storage values.",
        "Агент передаёт снимки State и Storage в десктопное приложение целиком, включая чувствительные поля. Звёздочки в Storage скрывают значения только на экране. Снимки остаются в памяти и не попадают в SQLite и экспорт. В Timeline отдельно записываются события, в которых могут быть изменения состояния и значения обычных хранилищ.",
        "Der Agent überträgt Live-Daten aus State und Storage einschließlich sensibler Felder ungeschwärzt an die Desktop-App. Die Sternchen in Storage verbergen Werte nur auf dem Bildschirm. Die Daten bleiben im Arbeitsspeicher und gelangen weder in SQLite noch in Exporte. Die Timeline zeichnet Ereignisse separat auf und kann Zustandsänderungen und Werte aus regulären Speichern enthalten.",
      ),
      t(
        "Local processes can access the API without a password. SQLite is unencrypted. Pulse RN 0.7.0 records URLs, headers, errors and enabled payloads without automatic masking. The same applies to cURL copies, HAR and stored values. Inspect every export before sharing. Enable only the collectors you need.",
        "Локальные процессы могут обращаться к API без пароля. База SQLite не зашифрована. Pulse RN 0.7.0 записывает URL, заголовки, ошибки и включённые тела без автоматического маскирования. Это относится также к копиям cURL, HAR и сохранённым значениям. Проверяйте экспорт перед отправкой. Включайте только нужные источники.",
        "Lokale Prozesse erreichen die API ohne Passwort. SQLite ist unverschlüsselt. Pulse RN 0.7.0 zeichnet URLs, Header, Fehler und aktivierte Inhalte ohne automatische Maskierung auf. Das gilt auch für cURL-Kopien, HAR und gespeicherte Werte. Prüfe Exporte vor der Weitergabe. Aktiviere nur benötigte Quellen.",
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
