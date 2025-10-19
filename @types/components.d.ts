declare global {
  // Home Components
  interface VideoListHeaderProps {
    videoCount: number;
  }

  interface VideoCardProps {
    video: VideoRecord;
    index: number;
    onPress: (video: VideoRecord) => void;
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
    videoUri?: string;
    thumbnailUri?: string;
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
    onEdit?: () => void;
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
    buttonText?: string;
  }
}

export { };

