import {
  newScoreboard,
  recordResult,
  type GameResult,
  type Scoreboard,
} from "@/lib/game";

const STORAGE_KEY = "tic-tac-toe:scoreboard:v1";
const INITIAL_SNAPSHOT: ScoreboardSnapshot = {
  scores: newScoreboard(),
  error: null,
};

export type ScoreboardSnapshot = Readonly<{
  scores: Scoreboard;
  error: string | null;
}>;

const subscribers = new Set<() => void>();
let snapshot = INITIAL_SNAPSHOT;
let hasLoadedStorage = false;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isScoreboard(value: unknown): value is Scoreboard {
  if (!isRecord(value)) return false;
  return (
    Number.isSafeInteger(value.x) &&
    Number.isSafeInteger(value.draws) &&
    Number.isSafeInteger(value.o) &&
    Number(value.x) >= 0 &&
    Number(value.draws) >= 0 &&
    Number(value.o) >= 0
  );
}

function notifySubscribers() {
  for (const subscriber of subscribers) subscriber();
}

function updateSnapshot(nextSnapshot: ScoreboardSnapshot) {
  snapshot = nextSnapshot;
  notifySubscribers();
}

function parseStoredScores(raw: string | null): ScoreboardSnapshot {
  if (raw === null) return INITIAL_SNAPSHOT;

  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch (error) {
    if (error instanceof SyntaxError) {
      return {
        scores: newScoreboard(),
        error: "Saved scores could not be read. Use Reset All to replace them.",
      };
    }
    throw error;
  }

  if (!isRecord(value) || value.version !== 1 || !isScoreboard(value.scores)) {
    return {
      scores: newScoreboard(),
      error: "Saved scores are invalid. Use Reset All to replace them.",
    };
  }

  return { scores: value.scores, error: null };
}

function loadStoredScores() {
  hasLoadedStorage = true;
  try {
    updateSnapshot(parseStoredScores(window.localStorage.getItem(STORAGE_KEY)));
  } catch (error) {
    if (!(error instanceof DOMException)) throw error;
    updateSnapshot({
      scores: newScoreboard(),
      error: "Scores could not be loaded from this browser.",
    });
  }
}

function handleStorageChange(event: StorageEvent) {
  if (event.key !== STORAGE_KEY && event.key !== null) return;
  hasLoadedStorage = true;
  updateSnapshot(parseStoredScores(event.key === null ? null : event.newValue));
}

function subscribe(subscriber: () => void) {
  subscribers.add(subscriber);
  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorageChange);
    if (!hasLoadedStorage) loadStoredScores();
  }

  return () => {
    subscribers.delete(subscriber);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorageChange);
    }
  };
}

function getSnapshot() {
  return snapshot;
}

function getServerSnapshot() {
  return INITIAL_SNAPSHOT;
}

function saveScores(scores: Scoreboard) {
  let error: string | null = null;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, scores }));
  } catch (caught) {
    if (!(caught instanceof DOMException)) throw caught;
    error = "Scores could not be saved in this browser.";
  }
  updateSnapshot({ scores, error });
}

export function recordCompletedGame(result: GameResult) {
  if (!hasLoadedStorage && typeof window !== "undefined") loadStoredScores();
  saveScores(recordResult(snapshot.scores, result));
}

export function resetScoreboard() {
  if (!hasLoadedStorage && typeof window !== "undefined") loadStoredScores();
  saveScores(newScoreboard());
}

export const scoreboardStore = {
  getServerSnapshot,
  getSnapshot,
  subscribe,
};
