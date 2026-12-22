# Pulse RN · сайт и документация

Независимый статический сайт для инспектора React Native. Сборка работает на Node.js 22+ без установки пакетов. Для графиков сайт использует демонстрационные данные из `src/demo.json`. Пример State и Storage в `src/layout.mjs` показывает тестовые настройки из руководств. Персональные сессии из SQLite ему недоступны.

## GitHub Pages

[Сайт](https://madreir.github.io/react-native-pulse-site/) · [Русская версия](https://madreir.github.io/react-native-pulse-site/ru/) · [Подключение](https://madreir.github.io/react-native-pulse-site/ru/docs/)

В настройках Pages в качестве Source выбран GitHub Actions. [Публикация](.github/workflows/pages.yml) запускается при каждом пуше в main. В Pages отправляется только `dist`. Перед публикацией проверяются маршруты всех языков и наличие четырёх файлов в одном стабильном релизе приложения. Проверку скачивания можно повторить через `node scripts/verify-release.mjs`.

Для проверки с тем же префиксом пути локально выполните команды ниже. Укажите свободный порт, если 7392 уже занят.

```sh
SITE_PATH=/react-native-pulse-site npm test
SITE_PATH=/react-native-pulse-site npm run preview
```

## Локальный запуск

```sh
npm test
npm run preview
```

Откройте [лендинг](http://127.0.0.1:7392/ru/) и [руководство](http://127.0.0.1:7392/ru/docs/). Для проверки отдельной сборки запустите в другом терминале `npm run preview:docs` и откройте [корень документации](http://127.0.0.1:7393/ru/). `npm run dev` пересобирает сайт перед запуском. После изменений обновите статику через `npm run build`. Предпросмотр читает файлы с диска при каждом открытии.

| Команда | Результат |
| --- | --- |
| `npm run site:build` | `dist` с лендингом и руководствами по пути /docs/ |
| `npm run docs:build` | `dist-docs` для размещения руководств в корне отдельного домена |
| `npm run build` | Обе сборки |
| `npm run docs:check` | Ссылки, переводы, поиск, якоря, скачивание, метаданные и файлы для ИИ |
| `npm test` | Обе сборки и проверка 99 страниц |

## Загрузка приложения

При обновлении документации укажите версию десктопного приложения и агента в поле `version` файла `package.json`. Сборка подставляет её на лендинг, в JSON-LD и в команду установки агента.

Кнопки на лендинге и в быстром старте ведут к [последнему стабильному релизу Pulse RN](https://github.com/madreir/react-native-pulse/releases/latest) через [постоянные адреса GitHub](https://docs.github.com/en/repositories/releasing-projects-on-github/linking-to-releases). Новые сборки появляются по тем же ссылкам без пересборки сайта. Клиенту не нужен токен или запрос к API GitHub.

| Платформа | Файл |
| --- | --- |
| macOS, Apple silicon | `Pulse-RN-macOS-arm64.dmg` |
| macOS, Intel | `Pulse-RN-macOS-x64.dmg` |
| Windows x64 | `Pulse-RN-Windows-x64.zip` |
| Linux x64 | `Pulse-RN-Linux-x64.tar.gz` |

[Сборка приложения](https://github.com/madreir/react-native-pulse/blob/main/.github/workflows/release.yml) проверяет все четыре платформы перед публикацией. Имена в [src/config.mjs](src/config.mjs) должны совпадать с именами файлов релиза. Для другого репозитория приложения задайте `RELEASE_REPO=owner/repo` при сборке.

При локальной проверке можно явно подключить дополнительный файл через `LOCAL_ZIP=/absolute/path/to/file.zip`. ZIP не входит в историю Git. В публичной сборке используйте только ссылки на релиз.

## Поиск и предпросмотр ссылок

Сборка берёт заголовки и описания из переводов лендинга и руководств. Для каждого языка генерируются HTML, Open Graph, JSON-LD и Markdown. Для превью используется снимок Timeline из `public/timeline.png`. После обновления интерфейса его можно заменить снимком на тестовых данных из `docs/network.png` репозитория приложения.

На GitHub Pages сайт размещён в подпапке. Поисковые роботы проверяют [robots.txt в корне домена](https://madreir.github.io/robots.txt). Файл внутри подпапки не управляет обходом. Отправьте [sitemap.xml](https://madreir.github.io/react-native-pulse-site/sitemap.xml) через подтверждённый ресурс Google Search Console. В карту входят только канонические HTML-страницы. [Индекс Markdown](https://madreir.github.io/react-native-pulse-site/llms.txt) содержит аннотации, ссылки на другие языки и полный текст.

Файл подтверждения Google Search Console хранится в `github-pages/`. Сборка копирует его в корень сайта только для `https://madreir.github.io/react-native-pulse-site/`. Сохраните файл после подтверждения прав, поскольку Google периодически проверяет его доступность.

## Раздельное размещение

```sh
SITE_URL=https://example.org DOCS_URL=https://docs.example.org RELEASE_REPO=owner/repo npm test
```

Раздавайте `dist` на основном домене, `dist-docs` на домене документации. Ссылки лендинга переходят на поддомен. Обе сборки получают одинаковые параметры. Для локальной проверки раздельного режима задайте `SITE_URL=http://127.0.0.1:7392` и `DOCS_URL=http://127.0.0.1:7393`. Серверу статики нужны индексные файлы в папках, UTF-8, MIME text/markdown для .md и настоящие 404. При переносе настройте перенаправления /docs/, /ru/docs/ и /de/docs/ с сохранением оставшейся части пути.

## Переводы и материалы

- Английская версия находится в корне, русская в /ru/, немецкая в /de/. Язык переключается с сохранением раздела и якоря. Тема и язык хранятся локально. Полнотекстовый поиск по текущему языку открывается по Ctrl+K или ⌘K.
- [src/guides.mjs](src/guides.mjs) содержит тексты руководств. Для каждого абзаца укажите переводы в порядке EN, RU, DE. Идентификаторы разделов и код общие. [src/i18n.mjs](src/i18n.mjs) содержит лендинг и навигацию. [src/demo.json](src/demo.json) хранит метрики одной иллюстративной сессии для лендинга.
- Каждая статья имеет Markdown-версию. Сборка генерирует llms.txt, llms-full.txt, search.json для каждого языка, robots.txt и sitemap.xml. Доступ к локальному процессу MCP через сайт отсутствует.
- По умолчанию браузерные тесты не требуются для сборки. Для дополнительной проверки на Mac с установленным Chrome и доступным playwright-core запустите оба предпросмотра в обычном режиме и выполните `node scripts/browser.cjs`.
