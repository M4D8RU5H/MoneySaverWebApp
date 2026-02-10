import { type TFunction, type i18n } from 'i18next';
// DODANO: ErrorResponse do importów
import type { ProblemDetails, ErrorItem, ErrorResponse } from '@/api/generated/models';
import { resolveErrorNamespace } from './errorMapping';

export const resolveApiErrorDescription = (
  errorItem: ProblemDetails | ErrorItem | undefined,
  t: TFunction,
  i18nInstance: i18n,
  fallbackDetail?: string
): string => {
  const rawCode = errorItem?.code as string | undefined;
  const description = (errorItem?.description as string) || fallbackDetail;

  if (rawCode) {
    const errorCode = rawCode.toLowerCase();
    const ns = resolveErrorNamespace(errorCode);
    const translationKey = `${ns}:errors.${errorCode}`;

    if (i18nInstance.exists(translationKey)) {
      const match = description?.match(/'([^']+)'/);
      const details = match ? match[1] : description;

      return t(translationKey, { 
        details: details, 
        defaultValue: description 
      });
    }
  }

  return description || t('common:errors.unknown');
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