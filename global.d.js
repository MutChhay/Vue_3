import $ from "jquery";
import _ from "lodash";
import noUiSlider from "nouislider";
import "datatables.net";
import "dropzone/dist/dropzone-min.js";
import * as VanillaCalendarPro from "vanilla-calendar-pro";
import { HSOverlay, HSStaticMethods } from "preline";

// Attach to global window object
window._ = _;
window.$ = $;
window.jQuery = $;
window.DataTable = $.fn.dataTable;
window.Dropzone = window.Dropzone || Dropzone;
window.VanillaCalendarPro = VanillaCalendarPro;

// Preline UI methods
window.HSStaticMethods = HSStaticMethods || {};
window.HSOverlay = HSOverlay || {};