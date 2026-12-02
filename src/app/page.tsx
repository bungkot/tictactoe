"use client";

import { useState, useSyncExternalStore } from "react";
import { BoardView } from "@/components/board";
import { Mark } from "@/components/mark";
import { Button } from "@/components/ui/button";
import {
  getWinner,
  isDraw,
  makeMove,
  newBoard,
  nextPlayer,
  type Board,
} from "@/lib/game";
import { recordCompletedGame, resetScoreboard, scoreboardStore } from "@/lib/scoreboard-store";

export default function Home() {
  const [board, setBoard] = useState<Board>(() => newBoard());
  const { scores, error: scoreboardError } = useSyncExternalStore(
    scoreboardStore.subscribe,
    scoreboardStore.getSnapshot,
    scoreboardStore.getServerSnapshot,
  );
  const winner = getWinner(board);
  const draw = isDraw(board);
  const currentPlayer = nextPlayer(board);
  const completedGames = scores.x + scores.draws + scores.o;
  const leader = scores.x === scores.o ? null : scores.x > scores.o ? "X" : "O";

  function startNewGame() {
    setBoard(newBoard());
  }

  function playMove(index: number) {
    const nextBoard = makeMove(board, index);
    if (nextBoard === board) return;

    setBoard(nextBoard);
    const gameWinner = getWinner(nextBoard);
    if (gameWinner) {
      recordCompletedGame(gameWinner);
    } else if (isDraw(nextBoard)) {
      recordCompletedGame("draw");
    }
  }

  function resetAll() {
    setBoard(newBoard());
    resetScoreboard();
  }

  let status = `Turn: ${currentPlayer}`;
  if (winner) {
    status = `Winner: ${winner}`;
  } else if (draw) {
    status = "Draw!";
  }

  return (
    <main className="flex min-h-svh w-full flex-col items-center justify-center gap-5 px-6 py-8 sm:gap-6">
      <h1 className="flex items-center justify-center gap-2 text-center text-3xl font-extrabold leading-none tracking-tight text-bone sm:text-4xl">
        <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center">
          <Mark player="X" winning={false} size="title" />
        </span>
        <span>Tic-Tac-Toe</span>
        <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center">
          <Mark player="O" winning={false} size="title" />
        </span>
      </h1>
      <section
        aria-label="Scoreboard"
        className="w-full max-w-[448px] overflow-hidden rounded-xl border-[3px] border-ink bg-bone text-ink shadow-[4px_4px_0_var(--ink)]"
      >
        <dl className="grid grid-cols-3 text-center">
          <div className="flex flex-col items-center border-r-[3px] border-ink px-2 py-2 sm:py-3">
            <dt className="text-xs font-bold sm:text-sm">Player X</dt>
            <dd className="text-3xl font-extrabold leading-tight text-x" data-testid="score-x">
              {scores.x}
            </dd>
            <span className="min-h-4 text-xs font-semibold text-teal" data-testid="leader-x">
              {leader === "X" ? "Leading" : leader === null ? "Tied" : "\u00a0"}
            </span>
          </div>
          <div className="flex flex-col items-center border-r-[3px] border-ink px-2 py-2 sm:py-3">
            <dt className="text-xs font-bold sm:text-sm">Draws</dt>
            <dd className="text-3xl font-extrabold leading-tight text-ink" data-testid="score-draws">
              {scores.draws}
            </dd>
            <span className="min-h-4 text-xs font-semibold text-teal">Rounds</span>
          </div>
          <div className="flex flex-col items-center px-2 py-2 sm:py-3">
            <dt className="text-xs font-bold sm:text-sm">Player O</dt>
            <dd className="text-3xl font-extrabold leading-tight text-o" data-testid="score-o">
              {scores.o}
            </dd>
            <span className="min-h-4 text-xs font-semibold text-teal" data-testid="leader-o">
              {leader === "O" ? "Leading" : leader === null ? "Tied" : "\u00a0"}
            </span>
          </div>
        </dl>
      </section>
      <div className="w-full max-w-[448px] text-sm font-semibold text-bone">
        <span data-testid="round">Round {completedGames + 1}</span>
      </div>
      <p
        className="min-h-8 text-center text-2xl font-bold leading-8 text-bone"
        data-testid="status"
        role="status"
        aria-live="polite"
      >
        {status}
      </p>
      <BoardView
        board={board}
        currentPlayer={currentPlayer}
        winner={winner}
        onMove={playMove}
      />
      <div className="flex w-full max-w-[448px] flex-wrap justify-center gap-3">
        <Button data-testid="new-game" onClick={startNewGame}>
          New Game
        </Button>
        <Button data-testid="reset-all" onClick={resetAll} variant="outline">
          Reset All
        </Button>
      </div>
      {scoreboardError ? (
        <p className="max-w-[448px] text-center text-sm font-semibold text-bone" role="alert">
          {scoreboardError}
        </p>
      ) : null}
    </main>
  );
}
