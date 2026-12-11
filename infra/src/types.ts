export interface Credentials {
  login: string;
  password: string;
}

export interface ValidationResult {
  isValid: boolean;
  error: string;
}

export type MessageType = 'success' | 'error' | '';

export interface SavedLogin {
  login: string;
}