import { createFileRoute } from "@tanstack/react-router";
import { Stack } from "@mantine/core";
import { useSuspenseQuery } from "@tanstack/react-query";
import { getScheduleQueryOptions } from "../mlbstats/schedule.ts";
import { getGameFeedLiveQueryOptions } from "../mlbstats/game/[gameId]/feed/live.ts";
import { STALE_TIME } from "../constants.ts";
import GameButton from "../components/GameButton.tsx";

export const Route = createFileRoute("/")({
  component: Home,
  loader: async ({ context }) => {
    const schedule = await context.queryClient.ensureQueryData(
      getScheduleQueryOptions({ sportId: 1 }),
    );
    await Promise.allSettled(
      schedule.dates.flatMap((d) => d.games).flatMap((g) => g.gamePk).map(
        async (
          gamePk,
        ) =>
          await context.queryClient.ensureQueryData(
            getGameFeedLiveQueryOptions({ gamePk }),
          ),
      ),
    );
  },
});

function Home() {
  const { data } = useSuspenseQuery(
    { ...getScheduleQueryOptions({ sportId: 1 }), staleTime: STALE_TIME },
  );

  return (
    <Stack>
      {data.dates[0]?.games
        .toSorted((p, c) =>
          p.teams.home.team.name.localeCompare(c.teams.home.team.name)
        )
        .map((game) => <GameButton key={game.gamePk} gamePk={game.gamePk} />)}
    </Stack>
  );
}
