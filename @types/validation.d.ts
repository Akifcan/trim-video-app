declare global {
  interface VideoMetadata {
    name: string;
    description?: string;
  }

  interface ValidationError {
    field: 'name' | 'description';
    message: string;
  }
}

export {};
