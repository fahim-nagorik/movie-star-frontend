"use client";

import { useEffect, useState } from "react";
import { IJwtPayload } from "@/app/types/jwt.type";
import { useUserStore } from "@/stores/auth";
import { getCurrentUser } from "@/services/auth/getCurrentUser";

export const useHydrateUser = () => {
  const { user, setUser, clearUser } = useUserStore();
  const [isLoading, setIsLoading] = useState(true);
  const [hasFetched, setHasFetched] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      setIsLoading(true);
      const userData = await getCurrentUser();
      if (userData) {
        setUser(userData as IJwtPayload);
      } else {
        clearUser();
      }
      setHasFetched(true);
      setIsLoading(false);
    };

    if (!hasFetched) {
      fetchUser();
    } else {
      setIsLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { user, setUser, clearUser, isLoading };
};

