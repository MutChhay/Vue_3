import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './route'
import { createPinia } from 'pinia'
import '../global.d.js'
import 'preline/preline'
import i18n from './i18n/index.js'

import $ from "jquery";
import _ from "lodash";
import "datatables.net";
import "dropzone/dist/dropzone-min.js";
import * as VanillaCalendarPro from "vanilla-calendar-pro";

// Assign to window if needed
window.$ = $;
window._ = _;
window.DataTable = $.fn.dataTable;
window.VanillaCalendarPro = VanillaCalendarPro;


const app = createApp(App)
const pinia = createPinia();
app.use(router)
app.use(i18n)
app.use(pinia)
app.mount('#app')