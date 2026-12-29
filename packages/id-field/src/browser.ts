// IIFE entry — exposes the factory as a global for non-module consumers.

import { createSurfaceSmoothnessField } from './createSurfaceSmoothnessField.impl.js'

declare global {
  var OsmSurfaceSmoothnessField: {
    createSurfaceSmoothnessField: typeof createSurfaceSmoothnessField
  }
}

globalThis.OsmSurfaceSmoothnessField = { createSurfaceSmoothnessField }
