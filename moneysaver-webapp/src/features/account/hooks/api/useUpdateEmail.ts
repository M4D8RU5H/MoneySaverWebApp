import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useUpdateEmail, getGetMeQueryKey } from '@/api/generated/user/user';
import type { ErrorResponse, ProblemDetails } from '@/api/generated/models';

export const useUpdateEmailWrapper = () => {
  const queryClient = useQueryClient();

  return useUpdateEmail({
    mutation: {
      onSuccess: (data) => {
        if (data.token) {
          localStorage.setItem('token', data.token);
        }

        queryClient.invalidateQueries({
          queryKey: getGetMeQueryKey(),
        });

        toast.success('Email updated successfully');
      },
      onError: (error) => {
        const errorData = error.response?.data as (ErrorResponse | ProblemDetails);
        const description = (errorData && 'detail' in errorData) 
          ? errorData.detail 
          : 'An error occurred while updating email';

        toast.error('Update failed', { description });
      },
    },
  });
};