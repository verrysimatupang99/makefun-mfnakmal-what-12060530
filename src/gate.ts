const GATE_MAX_CHARACTERS = 140;

export function characterCount(text: string): number {
  return [...text].length;
}

export function assertEntryWithinGate(text: string): void {
  const characters = characterCount(text);

  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }

  if (characters < 1 || characters > GATE_MAX_CHARACTERS) {
    throw new Error(
      `entry.txt must contain 1 to ${GATE_MAX_CHARACTERS} characters; got ${characters}`,
    );
  }
}
