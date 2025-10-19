import { getDatabase, VideoRecord, NewVideoData } from './db';

export const createVideo = async (videoData: NewVideoData): Promise<number> => {
  const db = await getDatabase();

  try {
    const result = await db.runAsync(
      `INSERT INTO videos (name, description, videoUri, thumbnailUri, duration, startTime, endTime, createdAt)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        videoData.name,
        videoData.description,
        videoData.videoUri,
        videoData.thumbnailUri,
        videoData.duration,
        videoData.startTime,
        videoData.endTime,
        new Date().toISOString(),
      ]
    );

    console.log('Video created with ID:', result.lastInsertRowId);
    return result.lastInsertRowId;
  } catch (error) {
    console.error('Error creating video:', error);
    throw error;
  }
};

export const getAllVideos = async (): Promise<VideoRecord[]> => {
  const db = await getDatabase();

  try {
    const videos = await db.getAllAsync<VideoRecord>(
      'SELECT * FROM videos ORDER BY createdAt DESC'
    );

    return videos;
  } catch (error) {
    console.error('Error fetching videos:', error);
    throw error;
  }
};

export const getVideoById = async (id: number): Promise<VideoRecord | null> => {
  const db = await getDatabase();

  try {
    const video = await db.getFirstAsync<VideoRecord>(
      'SELECT * FROM videos WHERE id = ?',
      [id]
    );

    return video || null;
  } catch (error) {
    console.error('Error fetching video:', error);
    throw error;
  }
};

export const updateVideo = async (
  id: number,
  videoData: Partial<NewVideoData>
): Promise<void> => {
  const db = await getDatabase();

  const fields: string[] = [];
  const values: any[] = [];

  if (videoData.name !== undefined) {
    fields.push('name = ?');
    values.push(videoData.name);
  }
  if (videoData.description !== undefined) {
    fields.push('description = ?');
    values.push(videoData.description);
  }
  if (videoData.videoUri !== undefined) {
    fields.push('videoUri = ?');
    values.push(videoData.videoUri);
  }
  if (videoData.thumbnailUri !== undefined) {
    fields.push('thumbnailUri = ?');
    values.push(videoData.thumbnailUri);
  }
  if (videoData.duration !== undefined) {
    fields.push('duration = ?');
    values.push(videoData.duration);
  }
  if (videoData.startTime !== undefined) {
    fields.push('startTime = ?');
    values.push(videoData.startTime);
  }
  if (videoData.endTime !== undefined) {
    fields.push('endTime = ?');
    values.push(videoData.endTime);
  }

  if (fields.length === 0) {
    throw new Error('No fields to update');
  }

  values.push(id);

  try {
    await db.runAsync(
      `UPDATE videos SET ${fields.join(', ')} WHERE id = ?`,
      values
    );

    console.log('Video updated:', id);
  } catch (error) {
    console.error('Error updating video:', error);
    throw error;
  }
};

export const deleteVideo = async (id: number): Promise<void> => {
  const db = await getDatabase();

  try {
    await db.runAsync('DELETE FROM videos WHERE id = ?', [id]);
    console.log('Video deleted:', id);
  } catch (error) {
    console.error('Error deleting video:', error);
    throw error;
  }
};

export const deleteAllVideos = async (): Promise<void> => {
  const db = await getDatabase();

  try {
    await db.runAsync('DELETE FROM videos');
    console.log('All videos deleted');
  } catch (error) {
    console.error('Error deleting all videos:', error);
    throw error;
  }
};
