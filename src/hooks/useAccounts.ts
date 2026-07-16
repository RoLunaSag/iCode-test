import { useCallback, useEffect, useState } from 'react';
import { getAccounts } from '../services/accountService';
import type { Account } from '../models/Account';

export function useAccounts() {

  const [accounts, setAccounts] = useState<Account[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const loadAccounts = useCallback(async (refreshing = false) => {
    refreshing ? setIsRefreshing(true) : setIsLoading(true);
    setError(null);

    try {
      setAccounts(await getAccounts());
    } catch {
      setError('Error al consultar.');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadAccounts();
  }, [loadAccounts]);

  return {
    accounts,
    error,
    isLoading,
    isRefreshing,
    refresh: () => loadAccounts(true),
    retry: () => loadAccounts(),
  };
}
