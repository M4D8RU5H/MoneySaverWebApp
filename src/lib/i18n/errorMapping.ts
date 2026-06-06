/**
 * Maps API error code prefixes to their respective i18n namespaces.
 * Order matters: more specific prefixes (longer) should come first.
 */
export const DOMAIN_TO_NAMESPACE: Record<string, string> = {
  // Auth
  'user.auth': 'auth',
  
  // Finanse
  'transaction': 'transactions',
  'wallet': 'wallets',
  'budget': 'budgets',
  'transaction_category': 'categories',
  
  // FALLBACK 
  'user': 'auth', 
};

export const resolveErrorNamespace = (errorCode: string): string => {
  const code = errorCode.toLowerCase();
  
  const match = Object.keys(DOMAIN_TO_NAMESPACE)
    .sort((a, b) => b.length - a.length)
    .find(prefix => code.startsWith(prefix));

  return match ? DOMAIN_TO_NAMESPACE[match] : 'common';
};