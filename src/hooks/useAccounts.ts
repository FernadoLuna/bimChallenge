import { useCallback, useEffect, useState } from 'react';
import { Account } from '../models/Account';
import { getAccounts } from '../services/accountService';

export function useAccounts() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAccounts = useCallback(async (isRefresh = false) => {
    setError(null);
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      const accountList = await getAccounts();
      setAccounts(accountList);
    } catch (fetchError) {
      const message = fetchError instanceof Error ? fetchError.message : 'Error desconocido';
      setError(message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchAccounts();
  }, [fetchAccounts]);

  const refresh = useCallback(() => fetchAccounts(true), [fetchAccounts]);
  const retry = useCallback(() => fetchAccounts(false), [fetchAccounts]);

  return {
    accounts,
    loading,
    refreshing,
    error,
    refresh,
    retry,
  };
}
