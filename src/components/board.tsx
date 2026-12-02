import { CellButton } from "@/components/cell";
import { getWinningLine, type Board, type Player } from "@/lib/game";

type BoardViewProps = {
  board: Board;
  currentPlayer: Player;
  winner: Player | null;
  onMove: (board: Board) => void;
};

export function BoardView({ board, currentPlayer, winner, onMove }: BoardViewProps) {
  const winningLine = getWinningLine(board);
  const gameEnded = winner !== null || board.every((cell) => cell !== null);

  return (
    <div
      aria-label="Tic-Tac-Toe board"
      className="grid w-full max-w-[448px] grid-cols-3 gap-3"
      role="group"
    >
      {board.map((player, index) => (
        <CellButton
          key={`${index}-${player ?? "empty"}`}
          board={board}
          index={index}
          player={player}
          currentPlayer={currentPlayer}
          isWinningCell={winningLine?.some((cellIndex) => cellIndex === index) ?? false}
          gameEnded={gameEnded}
          onMove={onMove}
        />
      ))}
    </div>
  );
}
