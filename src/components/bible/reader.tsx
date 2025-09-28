'use client';

import type { Chapter, Verse } from '@/lib/bible';
import { useState } from 'react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { Paintbrush, Bookmark, MessageSquare, Play, NotebookPen } from 'lucide-react';
import { useAudio } from '@/context/audio-provider';

type ReaderProps = {
  chapter: Chapter;
};

export function Reader({ chapter }: ReaderProps) {
  const [highlights, setHighlights] = useState<Set<string>>(new Set());
  const [bookmarks, setBookmarks] = useState<Set<string>>(new Set());
  const [notes, setNotes] = useState<Map<string, string>>(new Map());
  const [selectedVerse, setSelectedVerse] = useState<Verse | null>(null);
  const [noteDialogOpen, setNoteDialogOpen] = useState(false);
  const [currentNote, setCurrentNote] = useState('');

  const audioPlayer = useAudio();

  const toggleHighlight = (verseId: string) => {
    setHighlights((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(verseId)) {
        newSet.delete(verseId);
      } else {
        newSet.add(verseId);
      }
      return newSet;
    });
  };

  const toggleBookmark = (verseId: string) => {
    setBookmarks((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(verseId)) {
        newSet.delete(verseId);
      } else {
        newSet.add(verseId);
      }
      return newSet;
    });
  };

  const handleOpenNoteDialog = (verse: Verse) => {
    setSelectedVerse(verse);
    setCurrentNote(notes.get(verse.id) || '');
    setNoteDialogOpen(true);
  };

  const handleSaveNote = () => {
    if (selectedVerse) {
      setNotes((prev) => {
        const newMap = new Map(prev);
        if (currentNote.trim() === '') {
          newMap.delete(selectedVerse.id);
        } else {
          newMap.set(selectedVerse.id, currentNote);
        }
        return newMap;
      });
    }
    setNoteDialogOpen(false);
    setSelectedVerse(null);
  };
  
  const handlePlayAudio = (verse: Verse) => {
    audioPlayer.playVerse(verse.id, verse.text);
  };

  return (
    <>
      <div className="space-y-6 text-lg/relaxed font-body">
        {chapter.verses.map((verse) => (
          <div key={verse.id}>
            <Popover>
              <PopoverTrigger asChild>
                <p
                  className={cn(
                    'inline cursor-pointer rounded-md p-1 transition-colors hover:bg-primary/10',
                    highlights.has(verse.id) && 'bg-accent/30 hover:bg-accent/40',
                    audioPlayer.verseId === verse.id && 'bg-primary/20'
                  )}
                >
                  <sup className="mr-2 font-bold text-primary">{verse.verse}</sup>
                  {bookmarks.has(verse.id) && (
                    <Bookmark className="mr-1 inline-block h-4 w-4 fill-primary text-primary" />
                  )}
                  {notes.has(verse.id) && (
                     <NotebookPen className="mr-1 inline-block h-4 w-4 text-muted-foreground" />
                  )}
                  {verse.text}
                </p>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-1">
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" onClick={() => toggleHighlight(verse.id)}>
                    <Paintbrush className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => toggleBookmark(verse.id)}>
                    <Bookmark className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => handleOpenNoteDialog(verse)}>
                    <MessageSquare className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => handlePlayAudio(verse)}>
                    <Play className="h-5 w-5" />
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
            {notes.has(verse.id) && (
                <div className="mt-2 rounded-md border-l-4 border-primary bg-secondary p-4">
                    <p className="text-sm italic text-secondary-foreground">{notes.get(verse.id)}</p>
                </div>
            )}
          </div>
        ))}
      </div>

      <Dialog open={noteDialogOpen} onOpenChange={setNoteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-headline">
              Note for {selectedVerse?.book} {selectedVerse?.chapter}:{selectedVerse?.verse}
            </DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="note">Your Note</Label>
              <Textarea
                id="note"
                value={currentNote}
                onChange={(e) => setCurrentNote(e.target.value)}
                className="min-h-[120px]"
                placeholder="Write your thoughts here..."
              />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
                <Button variant="ghost">Cancel</Button>
            </DialogClose>
            <Button onClick={handleSaveNote}>Save Note</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
