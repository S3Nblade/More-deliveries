import type { OcrProvider, OcrResult } from "./OcrProvider";

export class GoogleVisionOcrProvider implements OcrProvider {
  async extractFromImage(): Promise<OcrResult> {
    throw new Error("Google Vision OCR provider is not configured yet. Implement this provider with Google credentials.");
  }
}
