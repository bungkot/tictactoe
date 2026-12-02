import type { Player } from "@/lib/game";

export type MarkIcons = {
  animated: string;
  winning: string;
  reducedMotion: string;
};

export const MARK_ICONS: Record<Player, MarkIcons> = {
  X: {
    animated: "/icons/x.gif",
    winning: "/icons/x-win.gif",
    reducedMotion: "/icons/x.png",
  },
  O: {
    animated: "/icons/o.gif",
    winning: "/icons/o-win.gif",
    reducedMotion: "/icons/o.png",
  },
};
