import axios from "axios";
import { useEffect, useState } from "react";

interface Props {
  code: string;
}

export const useSpotify = ({ code }: Props) => {
  const [accessToken, setAccessToken] = useState("");
  const [refreshToken, setRefreshToken] = useState("");
  const [expiresIn, setExpiresIn] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getTokens = async () => {
      try {
        setIsLoading(true);
        const { data } = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/songs/refresh-token`,
          {
            withCredentials: true,
          }
        );

        setAccessToken(data.access_token);
        setRefreshToken(data.refresh_token);
        setExpiresIn(data.expires_in);
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    };
    getTokens();
  }, []);

  useEffect(() => {
    if (!code) return;

    const getTokens = async () => {
      try {
        setIsLoading(true);
        const { data } = await axios.post(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/songs/login`,
          { code },
          {
            withCredentials: true,
          }
        );

        setAccessToken(data.access_token);
        setRefreshToken(data.refresh_token);
        setExpiresIn(data.expires_in);
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    };

    getTokens();
  }, [code]);

  useEffect(() => {
    if (!refreshToken || !expiresIn) return;
    const intervalId = setInterval(async () => {
      try {
        const { data } = await axios.post(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/songs/refresh`,
          { refreshToken }
        );
        console.log("Refresh Tokens", data);
        setAccessToken(data.access_token);
        setExpiresIn(data.expires_in);
      } catch (error) {
        console.log(error);
      }
    }, (expiresIn - 60) * 1000);
    return () => {
      clearInterval(intervalId);
    };
  }, [refreshToken, expiresIn]);

  return { accessToken, refreshToken, isLoading };
};
