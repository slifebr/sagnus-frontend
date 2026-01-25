// src/app/router.tsx
import {
  createRouter,
  createRootRoute,
  createRoute,
  redirect,
} from "@tanstack/react-router";

import { AppShell } from "@/app/shell/AppShell";
import { LoginPage } from "@/features/auth/pages/LoginPage";
import { AdmHomePage } from "@/features/adm/pages/AdmHomePage";
import { authSelectors } from "@/features/auth/store/auth.store";

// Root layout (AppShell + Outlet)
const rootRoute = createRootRoute({
  component: AppShell,
});

// /  -> /login
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  beforeLoad: () => {
    throw redirect({ to: "/login" });
  },
});

// /login (public)
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: LoginPage,
});

// /adm (protected)
const admRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/adm",
  beforeLoad: () => {
    const status = authSelectors.getStatus();

    if (status !== "authenticated") {
      throw redirect({ to: "/login" });
    }
  },
  component: AdmHomePage,
});

const routeTree = rootRoute.addChildren([indexRoute, loginRoute, admRoute]);

export const router = createRouter({
  routeTree,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
