// FILE: designCanvasAccess.test.ts
// Purpose: Synara Design is free: the host grants access and writes canvases with no Pro
//          entitlement registered.
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { afterEach, expect, it } from "vitest";

import { makeCanvasLibraryStore } from "./canvasLibraryStore";
import { designCanvasAccess } from "./designCanvasAccess";

const directories: string[] = [];
afterEach(async () => {
  await Promise.all(
    directories.splice(0).map((directory) => rm(directory, { recursive: true, force: true })),
  );
});

it("grants the canvas and saves works without Synara Pro", async () => {
  expect(designCanvasAccess()).toEqual({ access: "granted" });
  const directory = await mkdtemp(path.join(tmpdir(), "synara-canvas-free-"));
  directories.push(directory);
  const store = makeCanvasLibraryStore(directory);
  await store.create({ id: "work", title: "Work" });
  await store.update({ id: "work", title: "Renamed" });
  expect((await store.get("work")).title).toBe("Renamed");
});
