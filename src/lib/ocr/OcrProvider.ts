export type OcrResult = {
  rawText: string;
  phone: string | null;
  address: string | null;
  customerName: string | null;
  notes: string | null;
  confidence: number;
};

export interface OcrProvider {
  extractFromImage(imageUrlOrPath: string): Promise<OcrResult>;
}
