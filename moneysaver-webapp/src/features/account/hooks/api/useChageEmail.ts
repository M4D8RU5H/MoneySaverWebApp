import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useChangeEmail as useChangeEmailOrval, getGetMeQueryKey } from '@/api/generated/user/user';
import { useTranslation } from 'react-i18next';

export const useChangeEmail = () => {
  const { t } = useTranslation("account");
  const queryClient = useQueryClient();

  return useChangeEmailOrval({
    mutation: {
      onSuccess: (data) => {
        if (data.token) {
          localStorage.setItem('token', data.token);
        }

        queryClient.invalidateQueries({
          queryKey: getGetMeQueryKey(),
        });

        toast.success(t("messages.email_update_success"));
      },
    },
  });
};
