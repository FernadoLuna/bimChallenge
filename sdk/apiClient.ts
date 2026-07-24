import { Account } from '../src/models/Account';

export type ApiClientConfig = {
  baseUrl?: string;
  useMock?: boolean;
  timeoutMs?: number;
};

const DEFAULTS: Required<ApiClientConfig> = {
  baseUrl: 'http://localhost:3000',
  useMock: true,
  timeoutMs: 10000,
};

const mockAccounts: Account[] = [
  { id: 1, number: '1234567890', type: 'Cuenta Débito', balance: 24580.3 },
  { id: 2, number: '9988776655', type: 'Cuenta Ahorro', balance: 1200.5 },
];

export class ApiClient {
  private baseUrl: string;
  private useMock: boolean;
  private timeoutMs: number;

  constructor(config?: ApiClientConfig) {
    const c = { ...DEFAULTS, ...(config || {}) };
    this.baseUrl = c.baseUrl;
    this.useMock = c.useMock;
    this.timeoutMs = c.timeoutMs;
  }

  configure(config: ApiClientConfig) {
    if (config.baseUrl !== undefined) this.baseUrl = config.baseUrl;
    if (config.useMock !== undefined) this.useMock = config.useMock;
    if (config.timeoutMs !== undefined) this.timeoutMs = config.timeoutMs;
  }

  async fetchJson<T>(path: string): Promise<T> {
    if (this.useMock) {
      // Simulate network latency for mocks
      await new Promise<void>((resolve) => setTimeout(() => resolve(), 700));
      // only support /api/accounts mock for now
      if (path.endsWith('/api/accounts')) {
        return mockAccounts as unknown as T;
      }
      throw new Error('Mock route not implemented: ' + path);
    }

    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), this.timeoutMs);
    try {
      const res = await fetch(this.baseUrl.replace(/\/$/, '') + path, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const json = (await res.json()) as T;
      return json;
    } finally {
      clearTimeout(id);
    }
  }

  // Convenience method for accounts
  getAccounts(): Promise<Account[]> {
    return this.fetchJson<Account[]>('/api/accounts');
  }
}

// Default singleton client, can be reconfigured from elsewhere
export const defaultApiClient = new ApiClient();
