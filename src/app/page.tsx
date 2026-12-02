"use client";

import { useState } from "react";
import { BoardView } from "@/components/board";
import { Mark } from "@/components/mark";
import { Button } from "@/components/ui/button";
import { getWinner, isDraw, newBoard, nextPlayer, type Board } from "@/lib/game";

export default function Home() {
  const [board, setBoard] = useState<Board>(() => newBoard());
  const winner = getWinner(board);
  const draw = isDraw(board);
  const currentPlayer = nextPlayer(board);

  function startNewGame() {
    setBoard(newBoard());
  }

  let status = `Turn: ${currentPlayer}`;
  if (winner) {
    status = `Winner: ${winner}`;
  } else if (draw) {
    status = "Draw!";
  }

  return (
    <main className="flex min-h-svh w-full flex-col items-center justify-center gap-6 px-6 py-10 sm:gap-7">
      <h1 className="flex items-center justify-center gap-2 text-center text-3xl font-extrabold leading-none tracking-tight text-bone sm:text-4xl">
        <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center">
          <Mark player="X" winning={false} size="title" />
        </span>
        <span>Tic-Tac-Toe</span>
        <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center">
          <Mark player="O" winning={false} size="title" />
        </span>
      </h1>
      <p className="min-h-8 text-center text-2xl font-bold leading-8 text-bone" data-testid="status" role="status" aria-live="polite">
        {status}
      </p>
      <BoardView
        board={board}
        currentPlayer={currentPlayer}
        winner={winner}
        onMove={setBoard}
      />
      <Button data-testid="new-game" onClick={startNewGame}>
        New Game
      </Button>
    </main>
  );
}
