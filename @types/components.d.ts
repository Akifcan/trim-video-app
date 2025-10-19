declare global {
  // Home Components
  interface VideoListHeaderProps {
    videoCount: number;
  }

  interface VideoCardProps {
    id: string;
    name: string;
    description: string;
    duration: number;
    date: string;
    thumbnailUri?: string;
    index: number;
    onPress: () => void;
  }

  interface AddButtonProps {
    onPress: () => void;
  }

  // Video Detail Components
  interface VideoDetailHeaderProps {
    onBack: () => void;
  }

  interface VideoPlayerProps {
    duration: string;
    onPlay?: () => void;
  }

  interface VideoInfoSectionProps {
    name: string;
    description: string;
  }

  interface VideoMetadataProps {
    date: string;
    duration: string;
    id: string;
  }

  interface VideoActionsProps {
    onShare?: () => void;
    onDelete?: () => void;
  }

  // Create Components
  interface VideoPreviewProps {
    videoUri: string | null;
  }

  interface VideoScrubberProps {
    startTime: number;
    endTime: number;
    maxDuration: number;
    onStartTimeChange: (value: number) => void;
    onEndTimeChange: (value: number) => void;
  }

  interface MetadataFormProps {
    name: string;
    description: string;
    thumbnailUri: string | null;
    onNameChange: (value: string) => void;
    onDescriptionChange: (value: string) => void;
    onThumbnailChange: (uri: string | null) => void;
    onValidationChange?: (isValid: boolean) => void;
  }

  interface ActionButtonsProps {
    onSelectVideo: () => void;
    onCropVideo: () => void;
    isVideoSelected: boolean;
    isProcessing: boolean;
    canCrop: boolean;
  }
}

export {};
