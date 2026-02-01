// types/next-auth.d.ts
import  { DefaultSession, DefaultUser } from "next-auth";

// Backend user structure
interface BackendUser {
  id: string;
  username: string;
  email: string;
  role: "admin" | "user" | string;
  createdAt: string;
  updatedAt: string;
}

// Extend JWT to include our backend info
declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    name: string; // from username
    email: string;
    role: string;
    accessToken: string;
    refreshToken: string;
  }
}

// Extend default session to include our info
declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name: string;
      email: string;
      role: string;
      accessToken: string;
      refreshToken: string;
    } & DefaultSession["user"];
  }

  interface User extends DefaultUser {
    id: string;
    name: string; // username from backend
    role: string;
    accessToken: string;
    refreshToken: string;
  }
}
