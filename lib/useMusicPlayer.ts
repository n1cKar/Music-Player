import { useRef, useState } from "react";
import { Song } from "./types";

export function useMusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(50);
  const [playlist, setPlaylist] = useState<Song[]>([]);
  const [currentSong, setCurrentSong] = useState<Song | null>(null);

  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlayPause = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((error) => {
          // Handle or ignore errors like AbortError here
          console.log("Play interrupted:", error);
        });
    }
  };

  const handleProgressChange = (value: number) => {
    setProgress(value);
    if (audioRef.current) {
      audioRef.current.currentTime = (value / 100) * audioRef.current.duration;
    }
  };

  const handleVolumeChange = (value: number) => {
    setVolume(value);
    if (audioRef.current) {
      audioRef.current.volume = value / 100;
    }
  };

  const addFilesToPlaylist = (files: FileList) => {
    const newSongs: Song[] = Array.from(files).map((file) => ({
      title: file.name.replace(/\.[^/.]+$/, ""), // remove extension
      artist: "Unknown",
      url: URL.createObjectURL(file),
    }));
    setPlaylist((prev) => [...prev, ...newSongs]);
    if (!currentSong && newSongs.length > 0) {
      setCurrentSong(newSongs[0]);
    }
  };

  const playFromPlaylist = (song: Song) => {
    setCurrentSong(song);
    if (audioRef.current) {
      audioRef.current.src = song.url;
      audioRef.current.play();
    }
    setIsPlaying(true);
  };

  const removeFromPlaylist = (index: number) => {
    setPlaylist((prev) => prev.filter((_, i) => i !== index));
  };

  return {
    audioRef,
    isPlaying,
    progress,
    volume,
    playlist,
    currentSong,
    togglePlayPause,
    handleProgressChange,
    handleVolumeChange,
    addFilesToPlaylist,
    playFromPlaylist,
    removeFromPlaylist,
  };
}
