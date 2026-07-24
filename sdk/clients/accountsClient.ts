import { Account } from '../../src/models/Account';
import { defaultApiClient } from '../apiClient';

export type AccountsClientConfig = {
  apiClient?: typeof defaultApiClient;
};

export class AccountsClient {
  private client = defaultApiClient;

  constructor(config?: AccountsClientConfig) {
    if (config?.apiClient) this.client = config.apiClient;
  }

  // Explicitly call the route so it's visible here.
  async list(): Promise<Account[]> {
    return this.client.fetchJson<Account[]>('/api/accounts');
  }

  async getById(id: number): Promise<Account | undefined> {
    // If backend supports fetching by id, prefer direct endpoint.
    try {
      // try direct fetch first
      const account = await this.client.fetchJson<Account>(`/api/accounts/${id}`);
      return account;
    } catch {
      // fallback to listing and finding
      const accounts = await this.list();
      return accounts.find((a) => a.id === id);
    }
  }
}

export const accountsClient = new AccountsClient();
