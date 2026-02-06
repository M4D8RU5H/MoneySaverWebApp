import { type TFunction, type i18n } from 'i18next';
import type { ErrorResponse, ProblemDetails, ErrorItem } from '@/api/generated/models';
import { resolveErrorNamespace } from './errorMapping';

export const resolveApiErrorDescription = (
  errorItem: ProblemDetails | ErrorItem | undefined,
  t: TFunction,
  i18nInstance: i18n,
  fallbackDetail?: string
): string => {
  const rawCode = errorItem?.code as string | undefined;

  if (rawCode) {
    const errorCode = rawCode.toLowerCase();
    const ns = resolveErrorNamespace(errorCode);
    const translationKey = `${ns}:errors.${errorCode}`;

    if (i18nInstance.exists(translationKey)) {
      return t(translationKey as any);
    }
  }

  return (errorItem?.description as string) || fallbackDetail || t('common:errors.unknown');
};

export const getErrorMessage = (
  error: unknown,
  t: TFunction,
  i18nInstance: i18n
): string => {
  const apiData = (error as any)?.response?.data as ErrorResponse | undefined;
  
  return resolveApiErrorDescription(
    apiData?.errors?.[0], 
    t, 
    i18nInstance, 
    apiData?.detail ?? undefined
  );
};