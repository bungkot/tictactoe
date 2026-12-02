import { MARK_ICONS } from "@/lib/icons";
import type { Player } from "@/lib/game";

type MarkProps = {
  player: Player;
  winning: boolean;
  size?: "cell" | "title";
};

export function Mark({ player, winning, size = "cell" }: MarkProps) {
  const icon = MARK_ICONS[player];
  const iconPath = winning ? icon.winning : icon.still;
  const pictureSize = size === "title" ? "size-full" : "size-3/5";

  return (
    <>
      <picture className={`grid ${pictureSize} place-items-center`}>
        <source media="(prefers-reduced-motion: reduce)" srcSet={icon.reducedMotion} />
        <img alt="" className="size-full object-contain" src={iconPath} />
      </picture>
      <span className="sr-only">{player}</span>
    </>
  );
}
