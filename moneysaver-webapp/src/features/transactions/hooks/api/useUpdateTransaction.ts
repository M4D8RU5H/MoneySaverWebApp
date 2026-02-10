import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { useUpdateTransaction as useOrvalUpdateTransaction } from "@/api/generated/wallets/wallets";
import { useInvalidateFinancialData } from "../../../common/hooks/useInvalidateFinancialData";

export const useUpdateTransaction = () => {
  const { t } = useTranslation("transactions");
  const invalidate = useInvalidateFinancialData();

  return useOrvalUpdateTransaction({
    mutation: {
      onSuccess: async () => {
        await invalidate();
        toast.success(t("messages.update_success"));
      },
      onError: () => {
        toast.error(t("errors.default"));
      },
    },
  });
};