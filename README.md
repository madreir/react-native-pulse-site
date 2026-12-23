# Pulse RN website & docs

[Pulse RN](https://github.com/madreir/react-native-pulse) is a local React Native debugger and performance profiler powered by Rust. Step through Hermes, inspect network traffic and trace component re-renders.

The [interactive example](https://madreir.github.io/react-native-pulse-site/) shows memory, FPS and screen timings for a sample recording. Try the [State and Storage demo](https://madreir.github.io/react-native-pulse-site/#trees) with test data, then connect a [state manager](https://madreir.github.io/react-native-pulse-site/docs/state/) or a [storage library](https://madreir.github.io/react-native-pulse-site/docs/storage/).

[**Connect your app**](https://madreir.github.io/react-native-pulse-site/docs/) · [Session overview](https://madreir.github.io/react-native-pulse-site/docs/overview/) · [Download Pulse RN](https://github.com/madreir/react-native-pulse/releases/latest)

Compare Light, Inspect and Profile on the landing page. In Pulse RN, use **Connect app → Project** to install or update the development agent. For an existing npm integration, update the package in the project. The [recording guide](https://madreir.github.io/react-native-pulse-site/docs/recording/) covers changing filters, saving a profile and copying settings to another device. For slow screens, follow the [Hermes CPU profiling guide](https://madreir.github.io/react-native-pulse-site/docs/memory/#cpu).

The site and guides are available in [English](https://madreir.github.io/react-native-pulse-site/), [Russian](https://madreir.github.io/react-native-pulse-site/ru/), and [German](https://madreir.github.io/react-native-pulse-site/de/).

[Development agent on npm](https://www.npmjs.com/package/@madreir/react-native-pulse) · [Markdown index for AI assistants](https://madreir.github.io/react-native-pulse-site/llms.txt) · [Full guide](https://madreir.github.io/react-native-pulse-site/llms-full.txt) · [Sitemap](https://madreir.github.io/react-native-pulse-site/sitemap.xml)

## Run the site locally

With Node.js 22 or later, run `npm run dev` and open [localhost:7392](http://127.0.0.1:7392/). No packages to install.

Run `npm test` to build the site and check all three languages.

[Site development guide (in Russian)](DEVELOPMENT.md)
