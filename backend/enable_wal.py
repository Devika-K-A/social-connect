import sqlite3
import os

DATABASE_PATH = 'c:/Users/disha/Downloads/disha-project/disha-project/backend/social_media.db'

def enable_wal():
    try:
        conn = sqlite3.connect(DATABASE_PATH)
        cursor = conn.cursor()
        cursor.execute('PRAGMA journal_mode=WAL;')
        result = cursor.fetchone()
        conn.close()
        print(f"WAL mode enabled. Journal mode is now: {result[0]}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == '__main__':
    enable_wal()
