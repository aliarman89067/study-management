"use client";
import React, { useEffect, useState } from "react";
import { TopicHeading } from "@/components/dashboard/topic-heading";
import { Button } from "@/components/ui/button";
import { LoaderIcon, MusicIcon } from "lucide-react";
import querystring from "query-string";
import { SongsDashboard } from "@/components/dashboard/songs/songs-dashboard";
import { motion } from "framer-motion";
import { useSpotify } from "@/lib/use-spotify";

const SongsPage = () => {
  const [code, setCode] = useState("");

  const { accessToken, refreshToken, isLoading } = useSpotify({ code });

  useEffect(() => {
    setCode(new URLSearchParams(window.location.search).get("code") ?? "");
  }, []);

  function generateRandomString(length: number) {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let result = "";
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  const handleAuthorizedCode = async () => {
    try {
      const scope =
        "user-read-private user-read-email streaming user-read-email user-read-private user-library-read user-library-modify user-read-playback-state user-modify-playback-state";
      const state = generateRandomString(16);
      const uri =
        "https://accounts.spotify.com/authorize?" +
        querystring.stringify({
          response_type: "code",
          client_id: process.env.NEXT_PUBLIC_SPOTIFY_CLIENT_ID,
          scope: scope,
          redirect_uri: "https://httpbin.org/anything",
          state: state,
        });
      window.location.href = uri;
    } catch (error) {
      console.log(error);
    }
  };

  if (isLoading) {
    return (
      <div className="w-full h-screen flex items-center justify-center gap-2">
        <LoaderIcon className="size-6 text-gray-600 animate-spin" />
        <span className="text-gray-600 text-base">Loading</span>
      </div>
    );
  }

  return (
    <section className="flex flex-col w-full pr-10">
      <TopicHeading
        title="Songs"
        Icon={MusicIcon}
        desc="Listen to your favorite songs and save them for easy access."
      />
      {accessToken ? (
        <SongsDashboard accessToken={accessToken} refreshToken={refreshToken} />
      ) : (
        <div className="relative w-[200px] h-[200px] overflow-hidden rounded-xl shadow-xl border border-gray-200 flex flex-col items-center justify-center">
          <motion.div
            initial={{ left: 0 }}
            animate={{ left: [-40, 180, -40] }}
            transition={{ duration: 10, ease: "linear", repeat: Infinity }}
            className="absolute w-44 h-44 bg-primary/10 rounded-full blur-lg -top-5 -left-5"
          ></motion.div>
          <motion.div
            initial={{ right: 0 }}
            animate={{ right: [-40, 180, -40] }}
            transition={{ duration: 10, ease: "linear", repeat: Infinity }}
            className="absolute w-44 h-44 bg-primary/20 rounded-full blur-lg -bottom-10 -right-10"
          ></motion.div>
          <Button onClick={handleAuthorizedCode} size="lg" className="relative">
            Login to Spotify
          </Button>
        </div>
      )}
    </section>
  );
};

export default SongsPage;
