import { getAuthUserId } from "@convex-dev/auth/server";
import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

const gameType = v.union(
  v.literal("whos_that_pokemon"),
  v.literal("hangmon"),
  v.literal("identicry"),
  v.literal("biologist"),
  v.literal("pokedle"),
);

export const recordSession = mutation({
  args: {
    gameType,
    pokemonId: v.number(),
    isWon: v.boolean(),
    attemptsUsed: v.number(),
    timeTakenSeconds: v.optional(v.number()),
  },
  returns: v.boolean(),
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return false;

    await ctx.db.insert("arenaSessions", {
      userId,
      gameType: args.gameType,
      pokemonId: args.pokemonId,
      isWon: args.isWon,
      attemptsUsed: args.attemptsUsed,
      ...(args.timeTakenSeconds !== undefined
        ? { timeTakenSeconds: args.timeTakenSeconds }
        : {}),
      playedAt: Date.now(),
    });
    return true;
  },
});

export const myStats = query({
  args: {},
  returns: v.object({
    arenaWins: v.number(),
    wtpWins: v.number(),
    hangmonWins: v.number(),
    identicryWins: v.number(),
    biologistWins: v.number(),
    pokedleWins: v.number(),
    totalGames: v.number(),
    bestStreak: v.number(),
  }),
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    const empty = {
      arenaWins: 0,
      wtpWins: 0,
      hangmonWins: 0,
      identicryWins: 0,
      biologistWins: 0,
      pokedleWins: 0,
      totalGames: 0,
      bestStreak: 0,
    };
    if (!userId) return empty;

    const sessions = await ctx.db
      .query("arenaSessions")
      .withIndex("by_userId_and_playedAt", (q) => q.eq("userId", userId))
      .order("asc")
      .collect();

    let arenaWins = 0;
    let wtpWins = 0;
    let hangmonWins = 0;
    let identicryWins = 0;
    let biologistWins = 0;
    let pokedleWins = 0;
    let currentStreak = 0;
    let bestStreak = 0;

    for (const s of sessions) {
      if (s.isWon) {
        arenaWins += 1;
        currentStreak += 1;
        if (currentStreak > bestStreak) bestStreak = currentStreak;

        if (s.gameType === "whos_that_pokemon") wtpWins += 1;
        else if (s.gameType === "hangmon") hangmonWins += 1;
        else if (s.gameType === "identicry") identicryWins += 1;
        else if (s.gameType === "biologist") biologistWins += 1;
        else if (s.gameType === "pokedle") pokedleWins += 1;
      } else {
        currentStreak = 0;
      }
    }

    return {
      arenaWins,
      wtpWins,
      hangmonWins,
      identicryWins,
      biologistWins,
      pokedleWins,
      totalGames: sessions.length,
      bestStreak,
    };
  },
});

