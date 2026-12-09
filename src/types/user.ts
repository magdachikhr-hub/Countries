import type { Role } from "./role";

export interface Profile {
  id: string;
  email: string | null;
  name: string;
  gender: string | null;
  avatar_url: string | null;
  role: Role;
  created_at: string;
}
