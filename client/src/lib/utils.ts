import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { authClient } from "./auth-client";
import { BetterFetchError } from "better-auth/react";
import SpotifyWebApi from "spotify-web-api-node";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type GetAuthType =
  | {
      isAuthorized: true;
      isVerified: boolean;
      isPending: boolean;
      error: BetterFetchError | null;
      user: {
        id: string;
        email: string;
        emailVerified: boolean;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        image?: string | null | undefined;
      };
    }
  | {
      isAuthorized: false;
      isPending: boolean;
    };

export function getAuth(): GetAuthType {
  const { data, isPending, error } = authClient.useSession();
  let isAuthorized = false;
  if (data) {
    isAuthorized = !!data.session;
    const isVerified = data.user.emailVerified;
    return {
      isAuthorized,
      isVerified,
      user: data.user,
      isPending,
      error,
    };
  }
  return {
    isAuthorized,
    isPending,
  };
}

export const getJwt = async () => {
  let jwt = "";
  await authClient.getSession({
    fetchOptions: {
      onSuccess: (ctx) => {
        jwt = ctx.response.headers.get("set-auth-jwt") ?? "";
      },
    },
  });
  return jwt;
};

export const getFormattedDate = (distance: number) => {
  const hours = Math.floor(distance / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  const formattedHours = String(hours).padStart(2, "0");
  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(seconds).padStart(2, "0");

  return { formattedHours, formattedMinutes, formattedSeconds };
};

export const spotifyApi = new SpotifyWebApi({
  // clientId: process.env.NEXT_PUBLIC_SPOTIFY_CLIENT_ID,
});
