import { type TFunction, type i18n } from 'i18next';
import type { ErrorResponse } from '@/api/generated/models';
import { resolveErrorNamespace } from './error-mappings';

export const getErrorMessage = (
  error: unknown,
  t: TFunction,
  i18nInstance: i18n
): string => {
  const apiError = (error as any)?.response?.data as ErrorResponse | undefined;
  const firstError = apiError?.errors?.[0];
  
  // 1. Próba zlokalizowania błędu na podstawie kodu (np. user.auth.invalid_credentials)
  if (firstError?.code) {
    const errorCode = firstError.code.toLowerCase();
    const ns = resolveErrorNamespace(errorCode);
    const translationKey = `${ns}:errors.${errorCode}`;

    if (i18nInstance.exists(translationKey)) {
      return t(translationKey as any);
    }
  }

  // 2. Fallback do 'detail' z głównego obiektu (zgodnie z Twoim logiem z konsoli)
  if (apiError?.detail) {
    return apiError.detail;
  }

  // 3. Fallback do opisu technicznego z konkretnego błędu
  if (firstError?.description) {
    return firstError.description;
  }

  // 4. Ostateczny fallback - generyczny komunikat
  return t('common:errors.unknown');
};