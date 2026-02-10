import { createI18n } from 'vue-i18n'

const i18n = createI18n({
    // something vue-i18n options here ...
    locale: 'en',
    fallbackLocale: 'en',
    messages: {
        en: {
            ui: {
                login: "Login",
                register: "Register",
                home: "Home",
                careers: "Careers",
                history: "history",
                customer: "Customers",
                projects: "Projects",
                blog: "Blog"
            }
        },
        km: {
            ui: {
                login: "ចូល",
                register: "ចុះឈ្មោះ",
                home: "ទំព៍រដេីម",
                careers: "អាជីព",
                history: "ប្រវត្តិសាស្ត្រ",
                customer: "អតិថិជន",
                projects: "គម្រោង",
                blog: "ប្លុក",

            }
        },
    }
})

export default i18n