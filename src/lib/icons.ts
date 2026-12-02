import type { Player } from "@/lib/game";

export type MarkIcons = {
  still: string;
  winning: string;
  reducedMotion: string;
};

export const MARK_ICONS: Record<Player, MarkIcons> = {
  X: {
    still: "/icons/bot.gif",
    winning: "/icons/bot-win.gif",
    reducedMotion: "/icons/bot.png",
  },
  O: {
    still: "/icons/human.gif",
    winning: "/icons/human-win.gif",
    reducedMotion: "/icons/human.png",
  },
};
