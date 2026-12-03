import { Mark } from "@/components/mark";
import type { Player } from "@/lib/game";

const tiltClasses = [
  "rotate-[-1.2deg]",
  "rotate-[0.8deg]",
  "rotate-[-0.6deg]",
  "rotate-[0.9deg]",
  "rotate-[-0.4deg]",
  "rotate-[1.1deg]",
  "rotate-[-0.9deg]",
  "rotate-[0.5deg]",
  "rotate-[-1deg]",
] as const;

type CellButtonProps = {
  index: number;
  player: Player | null;
  currentPlayer: Player;
  isWinningCell: boolean;
  gameEnded: boolean;
  onMove: () => void;
};

export function CellButton({
  index,
  player,
  currentPlayer,
  isWinningCell,
  gameEnded,
  onMove,
}: CellButtonProps) {
  const disabled = player !== null || gameEnded;
  const cellDescription = player === null ? "empty" : player;
  const actionDescription = disabled ? "" : `; place ${currentPlayer}`;

  return (
    <button
      aria-label={`Cell ${index + 1}, ${cellDescription}${actionDescription}`}
      className={`neon-cell relative grid aspect-square min-h-11 min-w-11 place-items-center rounded-xl border-[3px] border-x bg-bone shadow-[4px_4px_0_var(--ink)] transition-transform duration-100 active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-x disabled:cursor-default ${tiltClasses[index]} ${isWinningCell ? "ring-4 ring-offset-4 ring-x ring-offset-teal" : ""}`}
      data-testid={`cell-${index}`}
      disabled={disabled}
      onClick={onMove}
      type="button"
    >
      {player ? <Mark player={player} winning={isWinningCell} /> : null}
    </button>
  );
}
