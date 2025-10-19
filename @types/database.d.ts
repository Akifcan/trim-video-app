declare global {
  interface VideoRecord {
    id: number;
    name: string;
    description: string;
    videoUri: string;
    thumbnailUri: string;
    duration: number;
    startTime: number;
    endTime: number;
    createdAt: string;
  }

  interface NewVideoData {
    name: string;
    description: string;
    videoUri: string;
    thumbnailUri: string;
    duration: number;
    startTime: number;
    endTime: number;
  }
}

export {};
