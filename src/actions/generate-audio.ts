'use server';

import { generateTtsAudio } from '@/ai/flows/audio-bible-tts';

export async function getVerseAudio(text: string): Promise<{ audioData: string | null; error: string | null; }> {
  try {
    if (!text || text.trim().length === 0) {
      return { audioData: null, error: 'No text provided.' };
    }
    const result = await generateTtsAudio({ text });
    if (!result.media) {
      return { audioData: null, error: 'Audio generation failed to return media.' };
    }
    return { audioData: result.media, error: null };
  } catch (e) {
    console.error('Audio generation error:', e);
    return { audioData: null, error: 'Failed to generate audio. Please try again later.' };
  }
}
