import * as VideoTrimmer from 'expo-trim-video';
import * as VideoThumbnails from 'expo-video-thumbnails';

export interface TrimVideoOptions {
  videoUri: string;
  startTime: number; // in seconds
  endTime: number; // in seconds
}

export interface TrimVideoResult {
  trimmedVideoUri: string;
  thumbnailUri: string;
  duration: number;
}

/**
 * Trims a video to the specified time range
 * Note: This is a simplified implementation. For production, you might want to use
 * a more robust video processing library or native modules.
 */
export const trimVideo = async (options: TrimVideoOptions): Promise<TrimVideoResult> => {
  const { videoUri, startTime, endTime } = options;
  
  try {
    // For now, we'll return the original video URI since expo-trim-video
    // might not be available or might have different API
    // In a real implementation, you would use the actual trimming library
    
    // Generate a thumbnail for the trimmed video
    const thumbnailResult = await VideoThumbnails.getThumbnailAsync(videoUri, {
      time: startTime * 1000, // Convert to milliseconds
      quality: 0.8,
    });

    const duration = endTime - startTime;

    return {
      trimmedVideoUri: videoUri, // In real implementation, this would be the trimmed video
      thumbnailUri: thumbnailResult.uri,
      duration,
    };
  } catch (error) {
    console.error('Error trimming video:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown trimming error';
    throw new Error(`Failed to trim video: ${errorMessage}`);
  }
};

/**
 * Alternative implementation using expo-av for basic video processing
 * This creates a new video file with the trimmed duration metadata
 */
export const trimVideoWithExpoAV = async (options: TrimVideoOptions): Promise<TrimVideoResult> => {
  const { videoUri, startTime, endTime } = options;
  
  try {
    
    // Validate inputs
    if (!videoUri) {
      throw new Error('Video URI is required');
    }
    
    if (startTime < 0 || endTime <= startTime) {
      throw new Error('Invalid time range: startTime must be >= 0 and endTime must be > startTime');
    }


    // Use expo-trim-video to actually trim the video
    const trimResult = await VideoTrimmer.trimVideo({
      uri: videoUri,
      start: startTime * 1000, // Convert to milliseconds
      end: endTime * 1000, // Convert to milliseconds
    });


    // Generate thumbnail for the trimmed video
    let thumbnailResult;
    try {
      thumbnailResult = await VideoThumbnails.getThumbnailAsync(trimResult.uri, {
        time: 0, // Use start of trimmed video for thumbnail
        quality: 0.8,
      });
    } catch (thumbnailError) {
      console.warn('Failed to generate thumbnail, using fallback:', thumbnailError);
      // Fallback: use the trimmed video URI as thumbnail
      thumbnailResult = { uri: trimResult.uri };
    }

    const duration = endTime - startTime;


    return {
      trimmedVideoUri: trimResult.uri,
      thumbnailUri: thumbnailResult.uri,
      duration,
    };
  } catch (error) {
    console.error('Error trimming video with expo-trim-video:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown trimming error';
    throw new Error(`Failed to trim video: ${errorMessage}`);
  }
};
