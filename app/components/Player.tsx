"use client";

import React from "react";
import { FaPlay, FaPause, FaForward, FaBackward, FaVolumeUp, FaTrash } from "react-icons/fa";
import { useMusicPlayer } from "../../lib/useMusicPlayer";


const Player: React.FC = () => {
  const {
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
  } = useMusicPlayer();

  return (
    <div className="flex flex-col items-center justify-center bg-gray-900 text-white p-6 rounded-2xl shadow-lg w-full max-w-lg">
      {/* Song Thumbnail */}
      <img
        src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80" // Placeholder image
        alt="Album Art"
        className="rounded-xl mb-4 w-64 h-64 object-cover"
      />

      {/* Song Info */}
      {currentSong ? (
        <>
          <h2 className="text-xl font-bold">{currentSong.title}</h2>
          <p className="text-gray-400">{currentSong.artist}</p>
        </>
      ) : (
        <p className="text-gray-400">Upload songs to start playing</p>
      )}

      {/* Audio Element */}
      <audio ref={audioRef} src={currentSong?.url ?? ""} preload="metadata" />


      {/* Progress Bar */}
      <div className="w-full mt-4">
        <input
          type="range"
          min="0"
          max="100"
          value={progress}
          onChange={(e) => handleProgressChange(parseInt(e.target.value))}
          className="w-full accent-blue-500"
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-6 mt-4">
        <button className="text-2xl hover:text-blue-500">
          <FaBackward />
        </button>
        <button
          onClick={togglePlayPause}
          disabled={!currentSong}
          className={`p-4 rounded-full text-white text-2xl ${
            currentSong ? "bg-blue-500 hover:bg-blue-600" : "bg-gray-500"
          }`}
        >
          {isPlaying ? <FaPause /> : <FaPlay />}
        </button>
        <button className="text-2xl hover:text-blue-500">
          <FaForward />
        </button>
      </div>

      {/* Volume Control */}
      <div className="flex items-center gap-3 mt-4">
        <FaVolumeUp />
        <input
          type="range"
          min="0"
          max="100"
          value={volume}
          onChange={(e) => handleVolumeChange(parseInt(e.target.value))}
          className="accent-blue-500"
        />
      </div>

      {/* File Upload */}
      <div className="mt-6">
        <input
          type="file"
          accept="audio/*"
          multiple
          onChange={(e) => {
            if (e.target.files) addFilesToPlaylist(e.target.files);
          }}
          className="text-white"
        />
      </div>

      {/* Playlist Display */}
      <div className="mt-6 w-full bg-gray-800 p-4 rounded-lg max-h-48 overflow-y-auto">
        <h3 className="text-lg font-semibold mb-2">Playlist</h3>
        {playlist.length === 0 ? (
          <p className="text-gray-400 text-sm">No songs added yet.</p>
        ) : (
          <ul className="space-y-2">
            {playlist.map((song, index) => (
              <li
                key={index}
                className="flex justify-between items-center bg-gray-700 px-3 py-2 rounded-lg hover:bg-gray-600 cursor-pointer"
              >
                <span
                  onClick={() => playFromPlaylist(song)}
                  className="flex-1 truncate"
                >
                  {index + 1}. {song.title}
                </span>
                <button
                  onClick={() => removeFromPlaylist(index)}
                  className="ml-2 text-red-500 hover:text-red-700"
                >
                  <FaTrash />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Player;
