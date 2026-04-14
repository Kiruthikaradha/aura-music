USERS_TABLE_SQL = """
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    preferred_language TEXT
);
"""

SONGS_TABLE_SQL = """
CREATE TABLE IF NOT EXISTS songs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    song_name TEXT NOT NULL,
    artist TEXT NOT NULL,
    language TEXT NOT NULL,
    mood TEXT NOT NULL,
    audio_url TEXT NOT NULL,
    thumbnail TEXT NOT NULL
);
"""

SAMPLE_SONGS = [
    ("Vaathi Coming", "Anirudh", "Tamil", "energetic", "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", "https://picsum.photos/seed/tamil1/300/300"),
    ("Arabic Kuthu", "Anirudh", "Tamil", "happy", "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", "https://picsum.photos/seed/tamil2/300/300"),
    ("Megham Karukatha", "Dhanush", "Tamil", "sad", "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", "https://picsum.photos/seed/tamil3/300/300"),
    ("Naan Pizhai", "Ravi G", "Tamil", "mixed", "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", "https://picsum.photos/seed/tamil4/300/300"),
    ("Ranjithame", "Vijay", "Tamil", "happy", "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", "https://picsum.photos/seed/tamil5/300/300"),
    ("Malare", "Vijay Yesudas", "Malayalam", "sad", "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3", "https://picsum.photos/seed/malayalam1/300/300"),
    ("Darshana", "Hesham", "Malayalam", "happy", "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3", "https://picsum.photos/seed/malayalam2/300/300"),
    ("Aaradhike", "Sooraj", "Malayalam", "mixed", "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3", "https://picsum.photos/seed/malayalam3/300/300"),
    ("Onakka Munthiri", "Divya Vineeth", "Malayalam", "energetic", "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3", "https://picsum.photos/seed/malayalam4/300/300"),
    ("Pavizha Mazha", "KS Harisankar", "Malayalam", "relax", "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3", "https://picsum.photos/seed/malayalam5/300/300"),
    ("Belageddu", "Vijay Prakash", "Kannada", "happy", "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3", "https://picsum.photos/seed/kannada1/300/300"),
    ("Karabuu", "Chandan Shetty", "Kannada", "energetic", "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3", "https://picsum.photos/seed/kannada2/300/300"),
    ("Neene Modalu", "Sonu Nigam", "Kannada", "sad", "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3", "https://picsum.photos/seed/kannada3/300/300"),
    ("Anisuthide", "Sonu Nigam", "Kannada", "mixed", "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3", "https://picsum.photos/seed/kannada4/300/300"),
    ("Ninna Snehadinda", "V Harikrishna", "Kannada", "relax", "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3", "https://picsum.photos/seed/kannada5/300/300"),
    ("Kesariya", "Arijit Singh", "Hindi", "happy", "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3", "https://picsum.photos/seed/hindi1/300/300"),
    ("Apna Bana Le", "Arijit Singh", "Hindi", "relax", "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-17.mp3", "https://picsum.photos/seed/hindi2/300/300"),
    ("Chaleya", "Arijit Singh", "Hindi", "mixed", "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-18.mp3", "https://picsum.photos/seed/hindi3/300/300"),
    ("Zinda", "Siddharth Mahadevan", "Hindi", "energetic", "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3", "https://picsum.photos/seed/hindi4/300/300"),
    ("Agar Tum Saath Ho", "Alka Yagnik", "Hindi", "sad", "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3", "https://picsum.photos/seed/hindi5/300/300"),
]
