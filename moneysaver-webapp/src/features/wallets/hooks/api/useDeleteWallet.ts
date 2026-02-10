import { useDeleteWallet as useOrvalDeleteWallet } from "@/api/generated/wallets/wallets";
import { useInvalidateFinancialData } from "@/features/common/hooks/useInvalidateFinancialData";

export const useDeleteWallet = () => {

  return useOrvalDeleteWallet({
    mutation: {
      onSuccess: async () => {
        await useInvalidateFinancialData();
      },
    },
  });
};