import type { RouteRecordRaw } from "vue-router";
import { RouterName } from "./router-name";

const landingRoutes: Array<RouteRecordRaw> = [
    {
        path: RouterName.main,
        name: "welcome",
        component: () => import("../pages/welcome/welcome.vue"),
        meta: {
            requiresAuth: false,
            title: "",
            description: ""
        }
    },
];

export default landingRoutes;