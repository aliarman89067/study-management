import { Request, Response, NextFunction } from "express";
import * as jose from "jose";

declare module "express-serve-static-core" {
  interface Request {
    user: {
      id: any;
    };
  }
}

export const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      res.status(401).json("Unauthorized user");
      return;
    }

    const JWKS = jose.createRemoteJWKSet(
      new URL("http://localhost:4000/api/auth/jwks")
    );

    const { payload } = await jose.jwtVerify(token, JWKS, {
      algorithms: ["EdDSA"],
    });

    if (!payload) {
      res.status(401).json("Unauthorized user");
      return;
    }
    req.user = {
      id: payload.id,
    };
    next();
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong." });
  }
};
