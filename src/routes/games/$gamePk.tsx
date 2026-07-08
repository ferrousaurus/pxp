import { Text } from "@mantine/core";
import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { STALE_TIME } from "../../constants.ts";
import { getGameFeedLiveQueryOptions } from "../../mlbstats/game/[gameId]/feed/live.ts";

export const Route = createFileRoute("/games/$gamePk")({
  component: RouteComponent,
  params: {
    parse: (params) => ({
      gamePk: Number(params.gamePk),
    }),
    stringify: (params) => ({
      gamePk: String(params.gamePk),
    }),
  },
  loader: async ({ context, params }) => {
    await context.queryClient.ensureQueryData(
      getGameFeedLiveQueryOptions({ gamePk: params.gamePk }),
    );
  },
});

function RouteComponent() {
  const gamePk = Route.useParams({ select: (p) => p.gamePk });

  const { data: game } = useSuspenseQuery({
    ...getGameFeedLiveQueryOptions({ gamePk }),
    staleTime: STALE_TIME,
  });

  return <Text>{JSON.stringify(game)}</Text>;
}
