import { createRouter as createTanStackRouter } from "@tanstack/react-router";
import { setupRouterSsrQueryIntegration } from "@tanstack/react-router-ssr-query";
import { routeTree } from "./routeTree.gen.ts";

import { QueryClient } from "@tanstack/react-query";
import { createTheme } from "@mantine/core";

export function getRouter() {
  const queryClient = new QueryClient();
  const theme = createTheme({});

  const router = createTanStackRouter({
    routeTree,

    context: { queryClient, theme },

    scrollRestoration: true,
    defaultPreload: "intent",
    defaultPreloadStaleTime: 0,
  });

  setupRouterSsrQueryIntegration({
    router,
    queryClient,
  });

  return router;
}
