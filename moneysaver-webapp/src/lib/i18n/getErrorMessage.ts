import { type TFunction, type i18n } from 'i18next';
import type { ErrorResponse } from '@/api/generated/models';
import { resolveErrorNamespace } from './errorMapping';

export const resolveApiErrorDescription = (
  errorCode: string | undefined | null,
  description: string | undefined | null,
  t: TFunction,
  i18nInstance: i18n
): string => {
  if (errorCode) {
    const code = errorCode.toLowerCase();
    const errorKey = `errors.${code}`;

    const localTranslation = t(errorKey);
    if (localTranslation && localTranslation !== errorKey) {
      return localTranslation;
    }

    const ns = resolveErrorNamespace(code);
    const globalKey = `${ns}:${errorKey}`;

    if (i18nInstance.exists(globalKey)) {
      return i18nInstance.t(globalKey, { defaultValue: description ?? undefined });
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

  if (apiData?.errors && apiData.errors.length > 0) {
    const firstError = apiData.errors[0];
    return resolveApiErrorDescription(
      firstError.code,
      firstError.description,
      t,
      i18nInstance
    );
  }

  return apiData?.detail || t('common:errors.unknown');
};