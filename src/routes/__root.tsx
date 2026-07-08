import { HeadContent, Outlet, Scripts, createRootRouteWithContext } from "@tanstack/react-router";
import { TanStackDevtools } from "@tanstack/react-devtools";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { ReactQueryDevtoolsPanel } from "@tanstack/react-query-devtools";

import { Suspense } from "react";

import styleCss from "../styles.css?url";
import { QueryClientProvider, type QueryClient } from "@tanstack/react-query";
import { MantineProvider, type MantineProviderProps } from "@mantine/core";

type RouterContext = {
  queryClient: QueryClient;
  theme: MantineProviderProps["theme"];
};

export const Route = createRootRouteWithContext<RouterContext>()({
  head: () => ({
    links: [{ rel: "stylesheet", href: styleCss }],
  }),
  shellComponent: RootComponent,
});

function RootComponent() {
  const { queryClient, theme } = Route.useRouteContext();

  return (
    <html>
      <head>
        <HeadContent />
      </head>
      <body>
        <Suspense>
          <QueryClientProvider client={queryClient}>
            <MantineProvider theme={theme}>
              <Outlet />
            </MantineProvider>

            <TanStackDevtools
              plugins={[
                {
                  name: "TanStack Query",
                  render: <ReactQueryDevtoolsPanel />,
                },
                {
                  name: "TanStack Router",
                  render: <TanStackRouterDevtoolsPanel />,
                },
              ]}
            />
          </QueryClientProvider>
        </Suspense>
        <Scripts />
      </body>
    </html>
  );
}
