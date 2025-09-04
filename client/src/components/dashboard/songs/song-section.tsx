import React, { useEffect, useState } from "react";
import { SongCard, Song } from "./song-card";
import { spotifyApi } from "@/lib/utils";
import axios from "axios";

interface SongSectionProps {
  title: string;
  songs: Song[];
  onPlay: (songId: string) => void;
  onToggleFavorite: (songId: string) => void;
  showAll?: boolean;
}

export const SongSection: React.FC<SongSectionProps> = ({
  title,
  songs,
  onPlay,
  onToggleFavorite,
  showAll = false,
}) => {
  const displaySongs = showAll ? songs : songs.slice(0, 6);
  const [selectedUri, setSelectedUri] = useState("");

  useEffect(() => {
    if (selectedUri) {
      const token = spotifyApi.getAccessToken();

      axios
        .get("https://api.spotify.com/v1/me/player/devices", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then(({ data }) => {
          console.log(data);
        })
        .catch((error) => {
          console.log(error);
        });
    }
  }, [selectedUri]);

  if (songs.length === 0) return null;

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-dark-text">{title}</h2>
        {!showAll && songs.length > 6 && (
          <button className="text-dark-text hover:text-light-text text-sm cursor-pointer font-medium transition-colors">
            Show all
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {displaySongs.map((song) => (
          <SongCard
            key={song.id}
            song={song}
            onPlay={onPlay}
            onToggleFavorite={onToggleFavorite}
            setUri={setSelectedUri}
          />
        ))}
      </div>
    </section>
  );
};
