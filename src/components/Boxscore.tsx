import { Grid, Text } from "@mantine/core";
import { useSuspenseQuery } from "@tanstack/react-query";
import { STALE_TIME } from "../constants.ts";
import { getGameFeedLiveQueryOptions } from "../mlbstats/game/[gameId]/feed/live.ts";

export type BoxscoreProps = {
  gamePk: number;
};

export default function Boxscore({ gamePk }: Readonly<BoxscoreProps>) {
  const { data } = useSuspenseQuery({
    ...getGameFeedLiveQueryOptions({ gamePk }),
    staleTime: STALE_TIME,
  });

  const currentInning = data.liveData.linescore.currentInning;

  if (currentInning === undefined) {
    return <Text>@</Text>;
  }

  const innings = Array.from({
    length: Math.max(9, currentInning),
  }).map((_, i) =>
    data.liveData.linescore.innings.find(({ num }) => num === i) ?? {
      num: i,
      away: {
        runs: i <= currentInning ? 0 : undefined,
      },
      home: {
        runs: i <= currentInning ? 0 : undefined,
      },
    }
  );

  return (
    <Grid columns={innings.length + 3}>
      {innings.map((inning) => (
        <Grid.Col span={1} key={inning.num} fw={700}>
          {inning.num + 1}
        </Grid.Col>
      ))}
      <Grid.Col span={1} fw={700}>H</Grid.Col>
      <Grid.Col span={1} fw={700}>R</Grid.Col>
      <Grid.Col span={1} fw={700}>E</Grid.Col>
      {innings.map((inning) => (
        <Grid.Col span={1} key={inning.num}>
          {inning.away.runs}
        </Grid.Col>
      ))}
      <Grid.Col span={1}>
        {data.liveData.boxscore.teams.away.teamStats.batting.hits ?? 0}
      </Grid.Col>
      <Grid.Col span={1}>
        {data.liveData.boxscore.teams.away.teamStats.batting.runs ?? 0}
      </Grid.Col>
      <Grid.Col span={1}>
        {data.liveData.boxscore.teams.away.teamStats.fielding.errors ?? 0}
      </Grid.Col>
      {innings.map(
        (inning) => (
          <Grid.Col span={1} key={inning.num}>
            {inning.home.runs}
          </Grid.Col>
        ),
      )}
      <Grid.Col span={1}>
        {data.liveData.boxscore.teams.home.teamStats.batting.hits ?? 0}
      </Grid.Col>
      <Grid.Col span={1}>
        {data.liveData.boxscore.teams.home.teamStats.batting.runs ?? 0}
      </Grid.Col>
      <Grid.Col span={1}>
        {data.liveData.boxscore.teams.home.teamStats.fielding.errors ?? 0}
      </Grid.Col>
    </Grid>
  );
}
