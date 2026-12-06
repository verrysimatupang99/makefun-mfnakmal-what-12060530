import { counterConfession } from "./src/confession.ts";
import { assertEntryWithinGate } from "./src/gate.ts";
import { writeEntryArtifact } from "./src/writeEntry.ts";

assertEntryWithinGate(counterConfession);
writeEntryArtifact(counterConfession);
