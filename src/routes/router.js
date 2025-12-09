import { createRouter, createWebHistory } from 'vue-router'

import Home from '../pages/client/Home.vue'
import Product from '../pages/client/Product.vue'
import DefaultLayout from '../pages/client/DefaultLayout.vue'
import AdminLayout from '../pages/admin/AdminLayout.vue'
import Dashbroad from '../pages/admin/Dashbroad.vue'


const routes = [
    {
        path: "/",
        component: DefaultLayout,
        children: [
            { path: '/', component: Home },
            { path: '/product', component: Product },
        ]
    },
    {
        path: "/admin",
        component: AdminLayout,
        children: [
            { path: "/dashbroad", component: Dashbroad }
        ]
    }
]

export const router = createRouter({
    history: createWebHistory(),
    routes,
})