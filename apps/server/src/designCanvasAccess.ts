/**
 * designCanvasAccess - what this host tells clients about the design canvas.
 *
 * Synara Design is free on every host. The server still sends `access: "granted"` because
 * web clients built while it was paid read a missing value as locked.
 *
 * @module designCanvasAccess
 */
import type { ServerDesignCanvasAccess } from "@synara/contracts";

export function designCanvasAccess(): ServerDesignCanvasAccess {
  return { access: "granted" };
}
