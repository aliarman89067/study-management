import { Request, Response } from "express";
import SpotifyWebApi from "spotify-web-api-node";

const spotifyApi = new SpotifyWebApi({
  clientId: process.env.SPOTIFY_CLIENT_ID,
  clientSecret: process.env.SPOTIFY_CLIENT_SECRET,
  redirectUri: "https://httpbin.org/anything",
});

export const checkRefreshToken = async (req: Request, res: Response) => {
  try {
    const token = req.cookies["spotify-refresh-token-study-management-app"];
    if (!token) {
      res.status(400).json({ message: "Refresh token not found" });
      return;
    }
    spotifyApi.setRefreshToken(token);
    const { body } = await spotifyApi.refreshAccessToken();
    res.status(200).json(body);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { code } = req.body;
    if (!code) {
      res.status(400).json({ message: "Code not found" });
      return;
    }

    const { body } = await spotifyApi.authorizationCodeGrant(code);
    res.cookie(
      "spotify-refresh-token-study-management-app",
      body.refresh_token.toString()
    );

    res.status(200).json(body);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const refresh = async (req: Request, res: Response) => {
  try {
    const { refreshToken } = req.body;

    spotifyApi.setRefreshToken(refreshToken);

    const { body } = await spotifyApi.refreshAccessToken();
    res.status(200).json(body);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};
