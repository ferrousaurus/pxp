import { Group, Text } from "@mantine/core";
import { useSuspenseQuery } from "@tanstack/react-query";
import { STALE_TIME } from "../constants.ts";
import { getGameFeedLiveQueryOptions } from "../mlbstats/game/[gameId]/feed/live.ts";
import LinkButton from "./Link/LinkButton.tsx";
import Boxscore from "./Boxscore.tsx";
import styles from "./GameButton.module.css";

export type GameButtonProps = {
  gamePk: number;
};

export default function GameButton({ gamePk }: Readonly<GameButtonProps>) {
  const { data } = useSuspenseQuery({
    ...getGameFeedLiveQueryOptions({ gamePk }),
    staleTime: STALE_TIME,
  });

  return (
    <LinkButton
      to="/games/$gamePk"
      params={{ gamePk }}
      className={styles.root}
    >
      <Group wrap="nowrap" justify="space-between">
        <Text w="16ch" textWrap="nowrap">
          {data.liveData.boxscore.teams.away.team.name}
        </Text>
        <Boxscore gamePk={gamePk} />
        <Text w="16ch" textWrap="nowrap">
          {data.liveData.boxscore.teams.home.team.name}
        </Text>
      </Group>
    </LinkButton>
  );
}
