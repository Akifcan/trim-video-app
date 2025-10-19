import * as SQLite from 'expo-sqlite';

const DB_NAME = 'videoDiary.db';

let db: SQLite.SQLiteDatabase | null = null;

export const getDatabase = async (): Promise<SQLite.SQLiteDatabase> => {
  if (db) {
    return db;
  }

  db = await SQLite.openDatabaseAsync(DB_NAME);
  await initializeDatabase(db);
  return db;
};

const initializeDatabase = async (database: SQLite.SQLiteDatabase) => {
  try {
    await database.execAsync(`
      CREATE TABLE IF NOT EXISTS videos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT,
        videoUri TEXT NOT NULL,
        thumbnailUri TEXT NOT NULL,
        duration REAL NOT NULL,
        startTime REAL NOT NULL,
        endTime REAL NOT NULL,
        createdAt TEXT NOT NULL
      );
    `);

    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
};

export interface VideoRecord {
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

export interface NewVideoData {
  name: string;
  description: string;
  videoUri: string;
  thumbnailUri: string;
  duration: number;
  startTime: number;
  endTime: number;
}
