import type { OcrProvider, OcrResult } from "./OcrProvider";

export class MockOcrProvider implements OcrProvider {
  async extractFromImage(): Promise<OcrResult> {
    return {
      rawText: "שם: דנה כהן\nטלפון: 052-5551234\nכתובת: דיזנגוף 125, תל אביב\nהערות: להשאיר ליד הדלת, קומה 3",
      phone: "052-5551234",
      address: "דיזנגוף 125, תל אביב",
      customerName: "דנה כהן",
      notes: "להשאיר ליד הדלת, קומה 3",
      confidence: 0.87,
    };
  }
}
