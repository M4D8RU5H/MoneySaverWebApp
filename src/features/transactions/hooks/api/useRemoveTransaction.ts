import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { useRemoveTransaction as useOrvalRemoveTransaction } from "@/api/generated/wallets/wallets";
import { useInvalidateFinancialData } from "../../../common/hooks/useInvalidateFinancialData";

export const useRemoveTransaction = () => {
  const { t } = useTranslation("transactions");
  const invalidateFinancialData = useInvalidateFinancialData();

  return useOrvalRemoveTransaction({
    mutation: {
      onSuccess: async () => {
        await invalidateFinancialData();
        toast.success(t("messages.delete_success"));
      },
      onError: () => {
        toast.error(t("errors.default", "Wystąpił błąd podczas usuwania transakcji."));
      },
    },
  });
};