// Internet Explorer 11 requires polyfills and partially supported by this project.
// import 'react-app-polyfill/ie11';
// import 'react-app-polyfill/stable';
import "./styles/app-base.css";
import "./styles/app-components.css";
import "./styles/app-utilities.css";
import { createRoot } from "react-dom/client";
import App from "./app/App";
import * as serviceWorker from "./serviceWorker";
import reportWebVitals from "./reportWebVitals";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import i18next from "i18next";
import i18n from 'i18next';
import { I18nextProvider } from "react-i18next";

i18n.init({
  interpolation: { escapeValue: false }, 
  lng: 'en', // Default language
  resources: {
    en: {
      translation: require('../src/translation/en/global.json')
    },
    es: {
      translation: require('../src/translation/es/global.json')
    },
    fr: {
      translation: require('../src/translation/fr/global.json')
    },
    ge: {
      translation: require('../src/translation/ge/global.json')
    },
    sw: {
      translation: require('../src/translation/sw/global.json')
    },
    po: {
      translation: require('../src/translation/po/global.json')
    },
    ar: {
      translation: require('../src/translation/ar/global.json')
    },
    de: {
      translation: require('../src/translation/da/global.json')
    },
    au: {
      translation: require('../src/translation/au/global.json')
    },
    no: {
      translation: require('../src/translation/no/global.json')
    },
    ru: {
      translation: require('../src/translation/ru/global.json')
    },
    ja: {
      translation: require('../src/translation/ja/global.json')
    },
    ch: {
      translation: require('../src/translation/ch/global.json')
    },
    it: {
      translation: require('../src/translation/it/global.json')
    },
    tu: {
      translation: require('../src/translation/tu/global.json')
    },
    in: {
      translation: require('../src/translation/hi/global.json')
    },
    ur: {
      translation: require('../src/translation/ur/global.json')
    },
    bn: {
      translation: require('../src/translation/ba/global.json')
    },
  }
});

const container = document.getElementById("root");
const root = createRoot(container);
const queryClient = new QueryClient();
root.render(
  <QueryClientProvider client={queryClient}>
    <I18nextProvider i18n={i18next}>
      <App />
    </I18nextProvider>
    <ToastContainer />
  </QueryClientProvider>
);

reportWebVitals();

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: http://bit.ly/CRA-PWA
serviceWorker.unregister();
