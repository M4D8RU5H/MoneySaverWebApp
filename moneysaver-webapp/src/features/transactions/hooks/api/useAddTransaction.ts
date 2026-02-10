import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { useAddTransaction as useOrvalAddTransaction } from "@/api/generated/wallets/wallets";
import { useInvalidateFinancialData } from "../../../common/hooks/useInvalidateFinancialData";

export const useAddTransaction = () => {
  const { t } = useTranslation("transactions");
  const invalidate = useInvalidateFinancialData();

  return useOrvalAddTransaction({
    mutation: {
      onSuccess: async () => {
        await invalidate();
        toast.success(t("form.success_message"));
      },
    },
  });
};