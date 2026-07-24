import { Account } from '../models/Account';
import { ApiClient, defaultApiClient } from '../../sdk/apiClient';

// Configure client globally if needed from app entry
export const apiClient: ApiClient = defaultApiClient;

export function configureApiClient(config: { baseUrl?: string; useMock?: boolean; timeoutMs?: number }) {
  apiClient.configure(config);
}

export async function getAccounts(): Promise<Account[]> {
  return apiClient.getAccounts();
}
