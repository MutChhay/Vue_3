import { createRouter, createWebHistory } from "vue-router";

import home from './view/Home.vue'
import blog from './view/Blog.vue'
import Project from './view/project/index.vue'
import projectDetail from './view/project/Project-details.vue'
import Collect from './components/cart/collect.vue'
import NotFound from './components/404.vue'
import custom from './components/Customer.vue'
import './style.css'
import 'preline/preline'
import '../global.d.js'
import { HSStaticMethods } from 'preline'

window.HSStaticMethods = HSStaticMethods

const routes = [
    { path: '/', component: home },
    {
        path: '/project',
        component: Project,
        children: [
            { path: '', component: Collect },
            { path: ':id', component: projectDetail },
        ],
    },
    { path: '/Blog', component: blog },
    { path: '/Customer', component: custom },

    { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound },
]



const router = createRouter({
    linkActiveClass: 'font-bold',
    history: createWebHistory(),
    routes,
})

router.afterEach(async(to, from, failure) => {
    if (!failure) setTimeout(() => window.HSStaticMethods.autoInit(), 100);
})



export default router