'use server';

/**
 * @fileOverview Text-to-speech audio generation for Bible verses.
 *
 * - generateTtsAudio - Generates audio data for a given text using Google TTS.
 * - GenerateTtsAudioInput - The input type for the generateTtsAudio function.
 * - GenerateTtsAudioOutput - The return type for the generateTtsAudio function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import wav from 'wav';

const GenerateTtsAudioInputSchema = z.object({
  text: z.string().describe('The text to convert to speech.'),
});
export type GenerateTtsAudioInput = z.infer<typeof GenerateTtsAudioInputSchema>;

const GenerateTtsAudioOutputSchema = z.object({
  media: z
    .string()
    .describe(
      'The audio data in WAV format as a data URI, Base64 encoded.  For example: data:audio/wav;base64,...'
    ),
});
export type GenerateTtsAudioOutput = z.infer<typeof GenerateTtsAudioOutputSchema>;

export async function generateTtsAudio(input: GenerateTtsAudioInput): Promise<GenerateTtsAudioOutput> {
  return generateTtsAudioFlow(input);
}

const generateTtsAudioFlow = ai.defineFlow(
  {
    name: 'generateTtsAudioFlow',
    inputSchema: GenerateTtsAudioInputSchema,
    outputSchema: GenerateTtsAudioOutputSchema,
  },
  async query => {
    const { media } = await ai.generate({
      model: 'googleai/gemini-2.5-flash-preview-tts',
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Algenib' },
          },
        },
      },
      prompt: query.text,
    });
    if (!media) {
      throw new Error('no media returned');
    }
    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );
    return {
      media: 'data:audio/wav;base64,' + (await toWav(audioBuffer)),
    };
  }
);

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs = [] as any[];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}
