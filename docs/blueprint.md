# **App Name**: Offline Light

## Core Features:

- Verse Display: Read the Bible by book, chapter, and verse, fetching text from API.Bible and caching it.
- Offline Access: Download entire books or chapters for offline reading, stored in IndexedDB.
- Audio Bible: Listen to Bible verses via text-to-speech using a Firebase Cloud Function tool with Google TTS API, or stream audio if available from API.Bible.
- Verse Highlighting: Highlight verses and save them to Firestore, syncing across devices.
- Bookmarks: Bookmark verses for quick access, storing bookmarks in Firestore and syncing them across devices.
- Personal Notes: Add and save personal notes to verses using a rich text editor, syncing notes across devices via Firestore.
- Download Manager: Manage Bible content downloads with a progress bar and a 'My Library' tab for viewing downloaded books.

## Style Guidelines:

- Primary color: Sky blue (#87CEEB) evoking peace and divinity.
- Background color: Very light blue (#F0F8FF). Background must allow light or dark mode.
- Accent color: Sandy Brown (#F4A460) for highlights and interactive elements, conveying warmth.
- Body text: 'Literata', a serif font that ensures readability and gives a vintage feel for extended reading.
- Headline font: 'Playfair', modern san-serif font will complement the body text for menus, titles, and sections.
- Simple, clear icons for navigation and actions. Favor outline style for a light, modern feel.
- Clean, reader-focused layout, inspired by YouVersion, with a clear hierarchy and intuitive navigation.