import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";
import { Song } from "./song-card";
import { Header } from "./header";
import { SongSection } from "./song-section";
import { useSpotify } from "@/lib/use-spotify";
import axios from "axios";
import { Music } from "lucide-react";
import { getFavoriteSongs, getTrendingSongs, searchSongs } from "@/constants";
import { access } from "fs";
import { spotifyApi } from "@/lib/utils";

interface Props {
  accessToken: string;
  refreshToken: string;
}

export const SongsDashboard = ({ accessToken, refreshToken }: Props) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [trendingSongs, setTrendingSongs] = useState<Song[]>([]);
  const [searchResults, setSearchResults] = useState<Song[]>([]);
  const [favoriteSongs, setFavoriteSongs] = useState<Song[]>([]);
  const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null);

  useEffect(() => {
    setTrendingSongs(getTrendingSongs());
    setFavoriteSongs(getFavoriteSongs());
  }, []);

  const timeoutId = useRef<NodeJS.Timeout | null>(null);
  useEffect(() => {
    if (timeoutId.current) {
      clearTimeout(timeoutId.current);
    }
    timeoutId.current = setTimeout(async () => {
      try {
        spotifyApi.setAccessToken(accessToken);
        const { body } = await spotifyApi.searchTracks(searchQuery);
        console.log(body);
        const result = body.tracks?.items.map((item) => ({
          id: item.id,
          title: item.name,
          artist: item.artists[0].name,
          album: item.album.images[0].url,
          duration: item.duration_ms.toString(),
          coverUrl: item.album.images[0].url,
          uri: item.uri,
          isFavorite: false,
          isPlaying: false,
        }));
        if (result) {
          setSearchResults(result);
        }
        console.log(body);
      } catch (error) {
        console.log(error);
      }
    }, 200);
    return () => {
      if (timeoutId.current) {
        clearTimeout(timeoutId.current);
      }
    };
  }, [searchQuery, accessToken]);

  const handlePlay = (songId: string) => {
    setCurrentlyPlaying(currentlyPlaying === songId ? null : songId);

    // Update playing state across all song lists
    const updateSongPlayingState = (songs: Song[]) =>
      songs.map((song) => ({
        ...song,
        isPlaying: song.id === songId && currentlyPlaying !== songId,
      }));

    setTrendingSongs((prev) => updateSongPlayingState(prev));
    setSearchResults((prev) => updateSongPlayingState(prev));
    setFavoriteSongs((prev) => updateSongPlayingState(prev));
  };

  const handleToggleFavorite = (songId: string) => {
    const updateFavoriteState = (songs: Song[]) =>
      songs.map((song) =>
        song.id === songId ? { ...song, isFavorite: !song.isFavorite } : song
      );

    setTrendingSongs((prev) => updateFavoriteState(prev));
    setSearchResults((prev) => updateFavoriteState(prev));
    setFavoriteSongs((prev) => {
      const updated = updateFavoriteState(prev);
      return updated.filter((song) => song.isFavorite);
    });
  };

  return (
    <div className="relative">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="max-w-7xl py-8">
        {/* Search Results */}
        {searchQuery.trim() && (
          <SongSection
            title={`Search Results for "${searchQuery}"`}
            songs={searchResults}
            onPlay={handlePlay}
            onToggleFavorite={handleToggleFavorite}
            showAll={true}
          />
        )}

        {/* Show other sections only when not searching */}
        {!searchQuery.trim() && (
          <>
            {/* Trending Songs */}
            <SongSection
              title="Trending Now"
              songs={trendingSongs}
              onPlay={handlePlay}
              onToggleFavorite={handleToggleFavorite}
            />

            {/* Favorite Songs */}
            <SongSection
              title="Your Favorites"
              songs={favoriteSongs}
              onPlay={handlePlay}
              onToggleFavorite={handleToggleFavorite}
            />
          </>
        )}

        {/* Empty State */}
        {searchQuery.trim() && searchResults.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <Music className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-xl mb-2">No results found</p>
              <p className="text-sm">Try searching for something else</p>
            </div>
          </div>
        )}

        {/* Default Empty State */}
        {!searchQuery.trim() && trendingSongs.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-400">
              <Music className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-xl">Welcome to Stopify</p>
              <p className="text-sm">Start searching for your favorite music</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
