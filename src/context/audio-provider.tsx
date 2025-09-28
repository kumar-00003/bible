'use client';

import React, { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react';
import { getVerseAudio } from '@/actions/generate-audio';
import { useToast } from '@/hooks/use-toast';
import type { Chapter, Verse } from '@/lib/bible';

interface AudioState {
  verseId: string | null;
  verseText: string | null;
  audioSrc: string | null;
  isLoading: boolean;
  isPlaying: boolean;
  duration: number;
  currentTime: number;
}

interface AudioControls {
  playVerse: (verseId: string, verseText: string) => void;
  togglePlayPause: () => void;
  closePlayer: () => void;
}

const AudioContext = createContext<(AudioState & AudioControls) | undefined>(undefined);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AudioState>({
    verseId: null,
    verseText: null,
    audioSrc: null,
    isLoading: false,
    isPlaying: false,
    duration: 0,
    currentTime: 0,
  });

  const audioRef = useRef<HTMLAudioElement>(null);
  const { toast } = useToast();

  const playVerse = useCallback((verseId: string, verseText: string) => {
    setState(s => ({
      ...s,
      verseId,
      verseText,
      isLoading: true,
      isPlaying: false,
      audioSrc: null,
    }));
  }, []);

  useEffect(() => {
    if (state.isLoading && state.verseText) {
      getVerseAudio(state.verseText).then(({ audioData, error }) => {
        if (error || !audioData) {
          toast({
            variant: 'destructive',
            title: 'Audio Error',
            description: error || 'Could not load audio for this verse.',
          });
          setState(s => ({ ...s, isLoading: false, verseId: null, verseText: null }));
        } else {
          setState(s => ({ ...s, isLoading: false, audioSrc: audioData }));
        }
      });
    }
  }, [state.isLoading, state.verseText, toast]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio && state.audioSrc) {
      audio.src = state.audioSrc;
      audio.play().catch(e => console.error("Audio play failed", e));
    }
  }, [state.audioSrc]);
  
  const onPlaying = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      setState(s => ({ ...s, isPlaying: !audio.paused, currentTime: audio.currentTime, duration: audio.duration }));
    }
  }, []);

  const onTimeUpdate = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
       setState(s => ({...s, currentTime: audio.currentTime }));
    }
  }, []);

  const togglePlayPause = () => {
    const audio = audioRef.current;
    if (audio) {
      if (audio.paused) {
        audio.play().catch(e => console.error("Audio play failed", e));
      } else {
        audio.pause();
      }
    }
  };

  const closePlayer = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.src = "";
    }
    setState({
        verseId: null,
        verseText: null,
        audioSrc: null,
        isLoading: false,
        isPlaying: false,
        duration: 0,
        currentTime: 0,
    });
  }

  return (
    <AudioContext.Provider value={{ ...state, playVerse, togglePlayPause, closePlayer }}>
      <audio 
        ref={audioRef}
        onPlay={onPlaying}
        onPause={onPlaying}
        onLoadedMetadata={onPlaying}
        onTimeUpdate={onTimeUpdate}
        onEnded={closePlayer}
      />
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
}
