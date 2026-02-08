/**
 * Maps API error code prefixes to their respective i18n namespaces.
 * Order matters: more specific prefixes (longer) should come first.
 */
export const DOMAIN_TO_NAMESPACE: Record<string, string> = {
  'user.auth': 'auth',
  'user.profile': 'profile',
  'user.settings': 'settings',
  'transaction': 'transactions',
  'wallet': 'wallets',
  'budget': 'budgets',
  'transaction_category': 'categories',
  'account': 'finance',
  // Default fallback for any other codes
  'user': 'auth', 
};

/**
 * Resolves the appropriate namespace for a given error code.
 */
export const resolveErrorNamespace = (errorCode: string): string => {
  const code = errorCode.toLowerCase();
  
  // Find the first prefix that matches the error code
  const match = Object.keys(DOMAIN_TO_NAMESPACE)
    .sort((a, b) => b.length - a.length) // Ensure 'user.auth' is checked before 'user'
    .find(prefix => code.startsWith(prefix));

  return match ? DOMAIN_TO_NAMESPACE[match] : 'common';
};