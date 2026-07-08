import { queryOptions } from "@tanstack/react-query";
import { parseTemplate } from "url-template";
import { z } from "zod";

export type GetScheduleInput = {
  gamePk: number;
};

const teamIdentitySchema = z.object({
  id: z.number().int().min(0),
  name: z.string(),
});

// Per-inning: `runs` is absent for a team that hasn't batted yet
// (e.g. inning 5 home when the game is in the bottom of the 5th).
const inningTeamStatsSchema = z.object({
  runs: z.number().int().min(0).optional(),
  hits: z.number().int().min(0),
  errors: z.number().int().min(0),
  leftOnBase: z.number().int().min(0),
});

const teamTotalsSchema = z.object({
  runs: z.number().int().min(0).optional(),
  hits: z.number().int().min(0).optional(),
  errors: z.number().int().min(0).optional(),
  leftOnBase: z.number().int().min(0).optional(),
});

const teamStatsSchema = z.object({
  batting: z.object({
    runs: z.number().int().min(0),
    hits: z.number().int().min(0),
    doubles: z.number().int().min(0),
    triples: z.number().int().min(0),
    homeRuns: z.number().int().min(0),
    rbi: z.number().int().min(0),
    leftOnBase: z.number().int().min(0),
    strikeOuts: z.number().int().min(0),
    baseOnBalls: z.number().int().min(0),
    avg: z.string(),
    obp: z.string(),
    slg: z.string(),
    ops: z.string(),
  }),
  pitching: z.object({
    runs: z.number().int().min(0),
    hits: z.number().int().min(0),
    earnedRuns: z.number().int().min(0),
    inningsPitched: z.string(),
    strikeOuts: z.number().int().min(0),
    baseOnBalls: z.number().int().min(0),
    era: z.string(),
    whip: z.string(),
  }),
  fielding: z.object({
    errors: z.number().int().min(0),
    chances: z.number().int().min(0),
    putOuts: z.number().int().min(0),
    assists: z.number().int().min(0),
  }),
});

const boxscoreTeamSchema = z.object({
  team: teamIdentitySchema,
  teamStats: teamStatsSchema,
});

const gameFeedLiveSchema = z.object({
  gameData: z.object({
    game: z.object({
      pk: z.number().int().min(0),
    }),
  }),
  liveData: z.object({
    linescore: z.object({
      currentInning: z.number().int().min(0).optional(),
      inningState: z.string().optional(),
      inningHalf: z.string().optional(),
      isTopInning: z.boolean().optional(),
      scheduledInnings: z.number().int().min(0),
      innings: z.array(
        z.object({
          num: z.number().int().min(0),
          ordinalNum: z.string(),
          away: inningTeamStatsSchema,
          home: inningTeamStatsSchema,
        }),
      ),
      teams: z.object({
        away: teamTotalsSchema,
        home: teamTotalsSchema,
      }),
    }),
    boxscore: z.object({
      teams: z.object({
        away: boxscoreTeamSchema,
        home: boxscoreTeamSchema,
      }),
    }),
  }),
});

export default async function getGameFeedLive(input: Readonly<GetScheduleInput>) {
  return await fetch(parseTemplate(getGameFeedLivePath).expand(input))
    .then((r) => r.json())
    .then((j) => gameFeedLiveSchema.parse(j));
}

export const getGameFeedLivePath = "https://statsapi.mlb.com/api/v1.1/game/{gamePk}/feed/live";

export const getGameFeedLiveQueryOptions = (input: Readonly<GetScheduleInput>) =>
  queryOptions({
    queryKey: [getGameFeedLivePath, input],
    queryFn: () => getGameFeedLive(input),
  });
