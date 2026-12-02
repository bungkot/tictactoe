import { MARK_ICONS } from "@/lib/icons";
import type { Player } from "@/lib/game";

type MarkProps = {
  player: Player;
  winning: boolean;
};

export function Mark({ player, winning }: MarkProps) {
  const icon = MARK_ICONS[player];
  const iconPath = winning ? icon.winning : icon.still;

  return (
    <>
      <picture className="grid size-3/5 place-items-center">
        <source media="(prefers-reduced-motion: reduce)" srcSet={icon.reducedMotion} />
        <img alt="" aria-hidden="true" className="size-full object-contain" src={iconPath} />
      </picture>
      <span className="sr-only">{player}</span>
    </>
  );
}
