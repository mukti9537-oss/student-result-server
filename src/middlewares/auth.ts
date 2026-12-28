import { NextFunction, Request, Response } from "express";
import env from "../config/env";
import ApiError from "../utils/ApiError";

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        email?: string;
        role: string;
      };
    }
  }
}

const auth = (...roles: string[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      if (!token) {
        throw ApiError.unauthorized("Please login first");
      }

      const { createRemoteJWKSet, jwtVerify } = await import("jose");
      const JWKS = createRemoteJWKSet(new URL(env.AUTH_JWKS_URL));

      const { payload } = await jwtVerify(token, JWKS, {
        issuer: env.AUTH_ISSUER,
        audience: env.AUTH_AUDIENCE,
      });

      const role = (payload.role as string) || "USER";
      if (roles.length && !roles.includes(role)) {
        throw ApiError.forbidden("You do not have permission");
      }

      req.user = {
        id: payload.sub as string,
        email: payload.email as string,
        role,
      };
      next();
    } catch (error) {
      next(
        error instanceof ApiError
          ? error
          : ApiError.unauthorized("Invalid or expired token")
      );
    }
  };
};

export default auth;