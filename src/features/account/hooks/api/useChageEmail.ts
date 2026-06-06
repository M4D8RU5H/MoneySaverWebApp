import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useChangeEmail as useOrvalChangeEmail, getGetMeQueryKey } from '@/api/generated/user/user';
import { useTranslation } from 'react-i18next';

export const useChangeEmail = () => {
  const { t } = useTranslation("account");
  const queryClient = useQueryClient();

  return useOrvalChangeEmail({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: getGetMeQueryKey(),
        });

        toast.success(t("messages.email_update_success"));
      },
    },
  });
};