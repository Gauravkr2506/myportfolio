import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

const PHRASE = "the best lag is no lag";
const ROWS = ["qwertyuiop", "asdfghjkl", "zxcvbnm", " "];

type Result = { wpm: number; accuracy: number };

/** A tiny typing test. Only the right key moves forward, so the typed text always matches. */
export function TypingDeck() {
  const [count, setCount] = useState(0);
  const [pressed, setPressed] = useState<string | null>(null);
  const [wrong, setWrong] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const input = useRef<HTMLInputElement>(null);
  // Kept outside state so that fast typing never reads a stale position.
  const run = useRef({ position: 0, mistakes: 0, startedAt: 0 });

  const next = result ? null : PHRASE[count];

  function type(raw: string) {
    const r = run.current;
    if (r.position >= PHRASE.length) return;
    const char = raw.toLowerCase();

    if (char !== PHRASE[r.position]) {
      r.mistakes += 1;
      setWrong(char);
      setTimeout(() => setWrong(null), 180);
      return;
    }

    // The clock starts on the first correct key, so it times every key after that one.
    if (r.position === 0) r.startedAt = performance.now();
    r.position += 1;
    setCount(r.position);

    if (r.position === PHRASE.length) {
      const minutes = (performance.now() - r.startedAt) / 60000;
      setResult({
        wpm: Math.round((PHRASE.length - 1) / 5 / minutes),
        accuracy: Math.round(
          (PHRASE.length / (PHRASE.length + r.mistakes)) * 100,
        ),
      });
    }
  }

  function reset() {
    run.current = { position: 0, mistakes: 0, startedAt: 0 };
    setCount(0);
    setResult(null);
    input.current?.focus();
  }

  function press(event: PointerEvent, char: string) {
    event.preventDefault();
    type(char);
    setPressed(char);
    setTimeout(() => setPressed(null), 120);
    // With a mouse, let the real keyboard take over. On touch that would open the phone's keyboard.
    if (event.pointerType === "mouse") input.current?.focus();
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key.length === 1) setPressed(event.key.toLowerCase());
  }

  function keyClass(char: string) {
    return [
      "key",
      char === " " && "space",
      char === next && "next",
      char === pressed && "pressed",
      char === wrong && "wrong",
    ]
      .filter(Boolean)
      .join(" ");
  }

  return (
    <div className="deck">
      <div className="phrase">
        <p aria-hidden="true">
          <span className="done">{PHRASE.slice(0, count)}</span>
          {next && <span className="caret">{next}</span>}
          <span>{PHRASE.slice(count + 1)}</span>
        </p>
        <input
          ref={input}
          value={PHRASE.slice(0, count)}
          onChange={(e) => {
            for (const char of e.target.value.slice(run.current.position))
              type(char);
          }}
          onKeyDown={onKeyDown}
          onKeyUp={() => setPressed(null)}
          onBlur={() => setPressed(null)}
          onPaste={(e) => e.preventDefault()}
          aria-label={`Typing test. Type: ${PHRASE}`}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
        />
      </div>

      <div className="keyboard" aria-hidden="true">
        {ROWS.map((row) => (
          <div className="row" key={row}>
            {[...row].map((char) => (
              <span
                key={char}
                className={keyClass(char)}
                onMouseDown={(e) => e.preventDefault()}
                onPointerDown={(e) => press(e, char)}
              >
                {char}
              </span>
            ))}
          </div>
        ))}
      </div>

      <div className="deck-status">
        <p role="status">
          {result
            ? `${result.wpm} WPM, ${result.accuracy}% accuracy`
            : "Type the phrase to test your speed."}
        </p>
        {result && (
          <p className="deck-links">
            <button type="button" className="link" onClick={reset}>
              Try again
            </button>
            <a href="https://typinggalaxy.com/">Take the full test</a>
          </p>
        )}
      </div>
    </div>
  );
}
