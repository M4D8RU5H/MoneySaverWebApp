import type { UseFormSetError, FieldValues, Path } from "react-hook-form";
import { type TFunction, type i18n } from 'i18next';
import type { ErrorResponse } from '@/api/generated/models';
import { resolveApiErrorDescription, getErrorMessage } from '@/lib/i18n/getErrorMessage';

export const setServerErrors = <T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>,
  t: TFunction,
  i18nInstance: i18n,
  fieldMapping?: Record<string, Path<T>> 
): void => {
  const apiData = (error as any)?.response?.data as ErrorResponse | undefined;
  const apiErrors = apiData?.errors;
  
  let hasFieldErrors = false;

  if (Array.isArray(apiErrors)) {
    apiErrors.forEach((err) => {
      let fieldName: Path<T> | null = null;

      if (err.propertyName && fieldMapping && fieldMapping[err.propertyName]) {
        fieldName = fieldMapping[err.propertyName];
      }

      else if (err.propertyName) {
        fieldName = (
          err.propertyName.charAt(0).toLowerCase() + err.propertyName.slice(1)
        ) as Path<T>;
      }

      else if (err.code) {
        const code = err.code.toLowerCase();
        if (code.includes('email')) fieldName = 'email' as Path<T>;
        else if (code.includes('password')) fieldName = 'password' as Path<T>;
      }

      if (fieldName) {
        setError(fieldName, { 
          type: "server", 
          message: resolveApiErrorDescription(
            err.code, 
            err.description, 
            t, 
            i18nInstance
          ) 
        });
        hasFieldErrors = true;
      }
    });
  }

  if (!hasFieldErrors) {
    setError("root" as Path<T>, { 
      type: "server", 
      message: getErrorMessage(error, t, i18nInstance) 
    });
  }
};