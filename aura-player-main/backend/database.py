import sqlite3
from pathlib import Path

from models import SAMPLE_SONGS, SONGS_TABLE_SQL, USERS_TABLE_SQL

DB_PATH = Path(__file__).parent / "moodplay.db"


def get_connection():
    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row
    return connection


def init_db():
    connection = get_connection()
    cursor = connection.cursor()
    cursor.execute(USERS_TABLE_SQL)
    cursor.execute(SONGS_TABLE_SQL)

    cursor.execute("SELECT COUNT(*) AS total FROM songs")
    total = cursor.fetchone()["total"]
    if total == 0:
        cursor.executemany(
            """
            INSERT INTO songs (song_name, artist, language, mood, audio_url, thumbnail)
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            SAMPLE_SONGS,
        )

    connection.commit()
    connection.close()
