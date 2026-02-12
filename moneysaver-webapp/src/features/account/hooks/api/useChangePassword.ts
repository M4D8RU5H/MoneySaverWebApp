import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useChangePassword as useChangePasswordOrval, getGetMeQueryKey } from '@/api/generated/user/user';
import { useTranslation } from 'react-i18next';

export const useChangePassword = () => {
  const { t } = useTranslation("account");
  const queryClient = useQueryClient();

  return useChangePasswordOrval({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: getGetMeQueryKey(),
        });

        toast.success(t("messages.password_change_success"));
      },
    },
  });
};