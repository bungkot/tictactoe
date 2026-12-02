import { describe, expect, it } from "vitest";
import {
  getWinner,
  getWinningLine,
  isDraw,
  makeMove,
  newBoard,
  newScoreboard,
  nextPlayer,
  recordResult,
  type Board,
  WINNING_LINES,
} from "@/lib/game";

describe("Tic-Tac-Toe game rules", () => {
  it("starts with X and derives alternating turns from the board", () => {
    const opening = newBoard();
    const afterX = makeMove(opening, 4);
    const afterO = makeMove(afterX, 0);

    expect(nextPlayer(opening)).toBe("X");
    expect(afterX[4]).toBe("X");
    expect(nextPlayer(afterX)).toBe("O");
    expect(afterO[0]).toBe("O");
    expect(nextPlayer(afterO)).toBe("X");
  });

  it("keeps the same board for occupied and out-of-range moves", () => {
    const board = makeMove(newBoard(), 0);

    expect(makeMove(board, 0)).toBe(board);
    expect(makeMove(board, -1)).toBe(board);
    expect(makeMove(board, 9)).toBe(board);
    expect(makeMove(board, 1.5)).toBe(board);
  });

  it("detects every winning line", () => {
    for (const line of WINNING_LINES) {
      const markAt = (index: number) =>
        line.some((winningIndex) => winningIndex === index) ? "X" : null;
      const board: Board = [
        markAt(0),
        markAt(1),
        markAt(2),
        markAt(3),
        markAt(4),
        markAt(5),
        markAt(6),
        markAt(7),
        markAt(8),
      ];

      expect(getWinner(board)).toBe("X");
      expect(getWinningLine(board)).toEqual(line);
    }
  });

  it("detects a draw and rejects moves after either ending", () => {
    let board = newBoard();
    for (const index of [0, 1, 2, 4, 3, 5, 7, 6, 8]) {
      board = makeMove(board, index);
    }

    expect(isDraw(board)).toBe(true);
    expect(makeMove(board, 0)).toBe(board);
  });

  it("rejects moves after a win", () => {
    let board = newBoard();
    for (const index of [0, 3, 1, 4, 2]) {
      board = makeMove(board, index);
    }

    expect(getWinner(board)).toBe("X");
    expect(makeMove(board, 8)).toBe(board);
  });

  it("records X wins, O wins, and draws without mutating previous scores", () => {
    const openingScores = newScoreboard();
    const afterXWin = recordResult(openingScores, "X");
    const afterDraw = recordResult(afterXWin, "draw");
    const afterOWin = recordResult(afterDraw, "O");

    expect(openingScores).toEqual({ x: 0, draws: 0, o: 0 });
    expect(afterXWin).toEqual({ x: 1, draws: 0, o: 0 });
    expect(afterDraw).toEqual({ x: 1, draws: 1, o: 0 });
    expect(afterOWin).toEqual({ x: 1, draws: 1, o: 1 });
    expect(afterOWin).not.toBe(afterDraw);
  });
});
