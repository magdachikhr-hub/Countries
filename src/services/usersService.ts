import { useState, useEffect } from "react";
import { supabase } from "../components/lib/supabaseClient";
import type { Profile } from "../types/user";

export const USERS_PAGE_SIZE = 10;

export async function getUsers(page = 0, search = "") {
  const from = page * USERS_PAGE_SIZE;
  const to = from + USERS_PAGE_SIZE - 1;

  let result = supabase
    .from("profiles")
    .select("id, email, name, gender, avatar_url, role, created_at", {
      count: "exact",
    })
    .order("created_at", { ascending: false })
    .range(from, to);
  const value = search.trim().replace(/[,()%]/g, ""); // Escape special characters for regex
  //same for countrys filter
  if (value) result = result.or(`name.ilike.%${value}%,email.ilike.%${value}%`);

  const { data, error, count } = await result;
  if (error) throw error;

  return { users: data as Profile[], total: count ?? 0 };
}
