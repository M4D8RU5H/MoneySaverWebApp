"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useDeleteAccount as useOrvalDeleteAccount } from "@/api/generated/user/user";

export const useDeleteAccount = () => {
  const queryClient = useQueryClient();

  return useOrvalDeleteAccount({
    mutation: {
      onSuccess: async () => {
        await queryClient.cancelQueries();
        
        queryClient.clear();
        
        window.location.href = "/login";
      },
    },
  });
};