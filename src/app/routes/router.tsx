import {
  createRouter,
  createRootRoute,
  createRoute,
  redirect,
} from "@tanstack/react-router";
import { AppShell } from "../shell/AppShell";
import { LoginPage } from "@/features/auth/pages/LoginPage";
import { AdmHomePage } from "@/features/adm/pages/AdmHomePage";

const rootRoute = createRootRoute({
  component: AppShell,
});

/* 👇 ROTA ROOT */
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  beforeLoad: () => {
    throw redirect({
      to: "/login",
    });
  },
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: LoginPage,
});

const admRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/adm",
  component: AdmHomePage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  admRoute,
]);

export const router = createRouter({
  routeTree,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
