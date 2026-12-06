import {
  createContext,
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { supabase } from "../components/lib/supabaseClient";
import type { User } from "@supabase/supabase-js";
import { useNavigate } from "react-router-dom";

interface AuthUser {
  id: string;
  name: string;
  email?: string;
  gender: string;
  role: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  isAdmin: boolean;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

// interface UserType {
//   id: string;
//   name: string;
//   email?: string;
//   gender: string;
//   role: string;
//   user_metadata;
// }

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
    .from("profiles")
    .select("name, gender, avatar_url, role")
    .eq("id", user.id)
    .maybeSingle();

  console.log("Logged in user ID:", user.id);
  console.log("Profile data:", data);
  console.log("Supabase error:", error);
  console.log("User role:", data?.role);

  return {
    id: user.id,
    email: user.email,
    name: data?.name ?? user.user_metadata?.name ?? "",
    gender: data?.gender ?? "",
    role: data?.role === "admin" ? "admin" : "user",
  };
}

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  useEffect(() => {
    let active = true;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "TOKEN_REFRESHED") return;
      console.log(session?.user);
      setTimeout(async () => {
        if (!active) return;
        setUser(session?.user ? await buildUser(session.user) : null);
        if (active) setLoading(false);
      }, 0);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  //chashenebulia signoutis function
  const logout = useCallback(async () => {
    const { error } = await supabase.auth.signOut();
    //aq mecera navigate to /
    console.log(error);
    navigate("/", { replace: true });
  }, [navigate]);

  //aq brundeba pasuxi datas saxit , logoutshi ara
  const refreshProfile = useCallback(async () => {
    const { data } = await supabase.auth.getUser();
    if (data.user) setUser(await buildUser(data.user));
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAdmin: user?.role === "admin",
        loading,
        logout,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
