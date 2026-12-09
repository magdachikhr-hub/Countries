import { useEffect, useState, useCallback } from "react";
import type { Profile } from "../types/user";
import { getUsers, USERS_PAGE_SIZE } from "../services/usersService";
import { set } from "react-hook-form";

export function useGetUsers(page: number, search: string) {
  const [users, setUsers] = useState<Profile[]>([]);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await getUsers(page, search);
      setUsers(result.users);
      setTotal(result.total);
    } catch (error) {
      setError((error as { message: string }).message ?? "unknown error");
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => {
    load();
  }, [load]);

  return {
    users,
    total,
    error,
    loading,
    reload: load,
    totalPages: Math.max(1, Math.ceil(total / USERS_PAGE_SIZE)),
  };
}
