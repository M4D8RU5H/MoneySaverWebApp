import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { 
  useChangeDefaultCurrency as useChangeDefaultCurrencyOrval, 
  getGetMeQueryKey 
} from '@/api/generated/user/user';
import { useTranslation } from 'react-i18next';

export const useChangeDefaultCurrency = () => {
  const { t } = useTranslation("account");
  const queryClient = useQueryClient();

  return useChangeDefaultCurrencyOrval({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: getGetMeQueryKey(),
        });

        toast.success(t("messages.currency_update_success"));
      },
    },
  });
};