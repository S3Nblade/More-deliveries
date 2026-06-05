import type { OcrProvider, OcrResult } from "./OcrProvider";

export class OpenAIVisionOcrProvider implements OcrProvider {
  async extractFromImage(): Promise<OcrResult> {
    throw new Error("OpenAI Vision OCR provider is not configured yet. Implement this provider with OPENAI_API_KEY.");
  }
}
