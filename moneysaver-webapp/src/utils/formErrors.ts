import type { UseFormSetError, FieldValues, Path } from "react-hook-form";
import { type TFunction, type i18n } from 'i18next';
import type { ErrorResponse } from '@/api/generated/models';
import { resolveApiErrorDescription, getErrorMessage } from '@/lib/i18n/getErrorMessage';

/**
 * Mapuje błędy walidacji z API na pola formularza react-hook-form.
 * Wykorzystuje współdzieloną logikę getErrorMessage dla zachowania spójności tłumaczeń.
 */
export const setServerErrors = <T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>,
  t: TFunction,
  i18nInstance: i18n
): void => {
  const apiData = (error as any)?.response?.data as ErrorResponse | undefined;
  const apiErrors = apiData?.errors;
  
  let hasFieldErrors = false;

  if (Array.isArray(apiErrors)) {
    apiErrors.forEach((err) => {
      if (err.propertyName) {
        const fieldName = (
          err.propertyName.charAt(0).toLowerCase() + err.propertyName.slice(1)
        ) as Path<T>;

        setError(fieldName, { 
          type: "server", 
          message: resolveApiErrorDescription(
            err, 
            t, 
            i18nInstance, 
            apiData?.detail ?? undefined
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