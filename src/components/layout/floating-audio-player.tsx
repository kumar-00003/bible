'use client';

import { useAudio } from '@/context/audio-provider';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause, Loader2, X } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { getBook, getChapter } from '@/lib/bible';
import { useState, useEffect } from 'react';

export default function FloatingAudioPlayer() {
  const { 
    verseId, 
    isLoading, 
    isPlaying, 
    togglePlayPause,
    currentTime,
    duration,
    closePlayer,
   } = useAudio();
  const [verseInfo, setVerseInfo] = useState('');
  
  useEffect(() => {
    if(verseId) {
      const parts = verseId.split('.');
      const bookId = parts[0];
      const chapterNum = parts[1];
      const verseNum = parts[2];
      
      getBook(bookId).then(book => {
        if(book) {
          setVerseInfo(`${book.name} ${chapterNum}:${verseNum}`);
        }
      });
    }
  }, [verseId]);

  if (!verseId && !isLoading) {
    return null;
  }

  const formatTime = (time: number) => {
    if (isNaN(time) || time === 0) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="fixed bottom-4 right-4 z-50 w-[350px]">
      <Card className="shadow-2xl">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={togglePlayPause} disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="h-6 w-6 animate-spin" />
              ) : isPlaying ? (
                <Pause className="h-6 w-6" />
              ) : (
                <Play className="h-6 w-6" />
              )}
            </Button>
            <div className="flex-1 space-y-2">
                <p className="font-bold font-headline text-lg truncate">{verseInfo}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{formatTime(currentTime)}</span>
                    <Progress value={progress} className="h-1 flex-1"/>
                    <span>{formatTime(duration)}</span>
                </div>
            </div>
            <Button variant="ghost" size="icon" onClick={closePlayer}>
              <X className="h-5 w-5" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
