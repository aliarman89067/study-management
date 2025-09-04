import React, { Dispatch, SetStateAction } from "react";
import { Play, Pause, Heart } from "lucide-react";

export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  coverUrl: string;
  uri: string;
  isFavorite: boolean;
  isPlaying: boolean;
}

interface SongCardProps {
  song: Song;
  onPlay: (songId: string) => void;
  onToggleFavorite: (songId: string) => void;
  setUri: Dispatch<SetStateAction<string>>;
}

export const SongCard: React.FC<SongCardProps> = ({
  song,
  onPlay,
  onToggleFavorite,
  setUri,
}) => {
  const getDuration = () => {
    const duration = new Date(Number(song.duration));
    return `${duration.getMinutes()}:${duration.getSeconds()}`;
  };

  return (
    <div className="bg-white border rounded-lg p-2 hover:bg-gray-100 transition-all duration-300 group cursor-pointer">
      <div className="relative mb-4">
        <img
          src={song.coverUrl}
          alt={`${song.album} cover`}
          className="w-full aspect-square object-cover rounded-md"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-md">
          <button
            onClick={() => setUri(song.id)}
            className="cursor-pointer bg-primary hover:bg-primary text-white p-3 rounded-full transition-transform hover:scale-105"
          >
            {song.isPlaying ? (
              <Pause className="w-6 h-6" />
            ) : (
              <Play className="w-6 h-6 ml-1" />
            )}
          </button>
        </div>
      </div>

      <div className="space-y-1">
        <h3 className="text-dark-text font-semibold truncate">{song.title}</h3>
        <p className="text-light-text text-sm truncate">{song.artist}</p>
        <div className="flex items-center justify-between">
          <p className="text-light-text text-xs">{getDuration()}</p>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(song.id);
            }}
            className="text-gray-400 hover:text-primary transition-colors"
          >
            <Heart
              className={`w-4 h-4 ${
                song.isFavorite ? "fill-primary text-primary" : ""
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
};
