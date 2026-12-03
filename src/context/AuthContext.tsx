import { createContext, useEffect, useState, type ReactNode } from "react";
import { supabase } from "../components/lib/supabaseClient";

interface AuthUser {
  id: string;
  name: string;
  email?: string;
  gender: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
}

export const AuthContext = createContext<AuthContextValue>({
  user: null,
  isAdmin: false,
  loading: true,
  logout: async () => {},
  refreshProfile: async () => {},
});

//provider//

//context used so the user info is on every page

export async function buildUser(user: User): Promise<AuthUser> {
  const { data, error } = await supabase
    .from("Profiles")
    .select("name, gender, avatar_url, role")
    .eq("id", user.id)
    .maybeSingle();

  if (error) console.error(error.message);

  return {
    id: user.id,
    email: user.email,
    //name is returned from data
    name: data?.name ?? user.user_metadata?.name ?? "",
    gender: data?.gender ?? null,
    avatar_url: data?.avatar_url ?? null,
    role: data?.role === "admin" ? "admin" : "user",
  };
}

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSession() {
      const { data, error } = await supabase.auth.getSession();

      console.log(data);
      if (error) {
        console.error(error);
        setUser(null);
      } else {
        const sessionUser = data.session?.user;
        setUser(
          sessionUser
            ? {
                id: sessionUser.id,
                email: sessionUser.email,
                name: String(sessionUser.user_metadata?.name ?? ""),
                gender: String(sessionUser.user_metadata?.gender ?? ""),
              }
            : null
        );
      }

      setLoading(false);
    }

    loadSession();

    // const {
    //   data: { subscription },
    // } = supabase.auth.onAuthStateChange((_event, session) => {
    //   const sessionUser = session?.user;
    //   setUser(sessionUser ? { id: sessionUser.id, email: sessionUser.email } : null);
    //   setLoading(false);
    // });

    // return () => subscription.unsubscribe();
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, isAdmin, loading, logout, refreshProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
}
