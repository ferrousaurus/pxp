import { queryOptions } from "@tanstack/react-query";
import { parseTemplate } from "url-template";
import { z } from "zod";

export type GetScheduleInput = {
  sportId: number;
};

export default async function getSchedule(input: Readonly<GetScheduleInput>) {
  return await fetch(parseTemplate(getSchedulePath).expand(input))
    .then((r) => r.json())
    .then(
      z.object({
        dates: z.array(
          z.object({
            date: z.string(),
            games: z.array(
              z.object({
                gamePk: z.number().int().min(0),
                teams: z.object({
                  away: z.object({
                    team: z.object({
                      id: z.number().int().min(0),
                      name: z.string(),
                    }),
                  }),
                  home: z.object({
                    team: z.object({
                      id: z.number().int().min(0),
                      name: z.string(),
                    }),
                  }),
                }),
              }),
            ),
          }),
        ),
      }).parse,
    );
}

export const getSchedulePath = "https://statsapi.mlb.com/api/v1/schedule{?sportId}";

export const getScheduleQueryOptions = (input: Readonly<GetScheduleInput>) =>
  queryOptions({
    queryKey: [getSchedulePath, input],
    queryFn: () => getSchedule(input),
  });
