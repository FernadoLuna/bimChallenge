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

  async list(): Promise<Account[]> {
    return this.client.getAccounts();
  }

  async getById(id: number): Promise<Account | undefined> {
    const accounts = await this.list();
    return accounts.find((a) => a.id === id);
  }
}

export const accountsClient = new AccountsClient();
