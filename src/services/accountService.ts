import { Account } from '../models/Account';
import { accountsClient } from '../../sdk/clients/accountsClient';

export function configureApiClient(config: { baseUrl?: string; useMock?: boolean; timeoutMs?: number }) {
  const { defaultApiClient } = require('../../sdk/apiClient');
  defaultApiClient.configure(config);
}

export async function getAccounts(): Promise<Account[]> {
  return accountsClient.list();
}
