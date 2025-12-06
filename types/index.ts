// Well data types
export interface Well {
  id: number;
  name: string;
  depth: number;
  created_at?: string;
}

export interface WellDataPoint {
  id?: number;
  well_id: number;
  depth: number;
  sand?: number;
  shal?: number;
  ls?: number;
  dol?: number;
  dt?: number;
  gr?: number;
  lithology?: string;
}

export interface UploadedFile {
  id: number;
  filename: string;
  filepath: string;
  well_id: number;
  uploaded_at: string;
}

// Chat types
export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp?: string;
}

export interface ChatRequest {
  message: string;
  wellId?: number;
  history?: ChatMessage[];
}

export interface ChatResponse {
  message: string;
  timestamp: string;
}
