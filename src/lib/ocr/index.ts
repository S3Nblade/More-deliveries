import type { OcrProvider } from "./OcrProvider";
import { GoogleVisionOcrProvider } from "./GoogleVisionOcrProvider";
import { MockOcrProvider } from "./MockOcrProvider";
import { OpenAIVisionOcrProvider } from "./OpenAIVisionOcrProvider";

export function getOcrProvider(): OcrProvider {
  switch (process.env.OCR_PROVIDER) {
    case "openai":
      return new OpenAIVisionOcrProvider();
    case "google":
      return new GoogleVisionOcrProvider();
    default:
      return new MockOcrProvider();
  }
}
