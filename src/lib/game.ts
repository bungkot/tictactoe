export type Player = "X" | "O";
export type Cell = Player | null;
export type Board = readonly [Cell, Cell, Cell, Cell, Cell, Cell, Cell, Cell, Cell];
export type GameResult = Player | "draw";
export type Scoreboard = Readonly<{ x: number; draws: number; o: number }>;

export const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
] as const;

export function newBoard(): Board {
  return [null, null, null, null, null, null, null, null, null];
}

export function newScoreboard(): Scoreboard {
  return { x: 0, draws: 0, o: 0 };
}

export function recordResult(scoreboard: Scoreboard, result: GameResult): Scoreboard {
  if (result === "X") return { ...scoreboard, x: scoreboard.x + 1 };
  if (result === "O") return { ...scoreboard, o: scoreboard.o + 1 };
  return { ...scoreboard, draws: scoreboard.draws + 1 };
}

export function nextPlayer(board: Board): Player {
  const xCount = board.filter((cell) => cell === "X").length;
  const oCount = board.filter((cell) => cell === "O").length;

  return xCount === oCount ? "X" : "O";
}

export function getWinningLine(board: Board): (typeof WINNING_LINES)[number] | null {
  return (
    WINNING_LINES.find(([first, second, third]) => {
      const mark = board[first];
      return mark !== null && mark === board[second] && mark === board[third];
    }) ?? null
  );
}

export function getWinner(board: Board): Player | null {
  const line = getWinningLine(board);
  return line ? board[line[0]] : null;
}

export function isDraw(board: Board): boolean {
  return getWinner(board) === null && board.every((cell) => cell !== null);
}

export function makeMove(board: Board, index: number): Board {
  if (
    !Number.isInteger(index) ||
    index < 0 ||
    index >= board.length ||
    board[index] !== null ||
    getWinner(board) !== null ||
    isDraw(board)
  ) {
    return board;
  }

  const nextBoard = [...board] as [Cell, Cell, Cell, Cell, Cell, Cell, Cell, Cell, Cell];
  nextBoard[index] = nextPlayer(board);
  return nextBoard;
}
