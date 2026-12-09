import { expect, test } from "bun:test";
import { createHash } from "node:crypto";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import provenance from "./dom/provenance.json";

test("the package exports the full pinned DOM fragment inventory", () => {
  expect(provenance.fragments).toHaveLength(27);
  expect(new Set(provenance.fragments.map(({ path }) => path)).size).toBe(27);
  for (const fragment of provenance.fragments) {
    const file = fileURLToPath(import.meta.resolve(`katana-diagram-bridge-scripts/dom/${fragment.path}`));
    expect(createHash("sha256").update(fs.readFileSync(file)).digest("hex")).toBe(fragment.sha256);
  }
});
