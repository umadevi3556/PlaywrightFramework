/**
 * Small API helper foundation. Add APIRequestContext-based methods here
 * when the application exposes stable, documented API endpoints.
 */
import type { APIRequestContext, APIResponse } from '@playwright/test';

export class ApiClient {
  constructor(private readonly request: APIRequestContext) {}

  async get(url: string): Promise<APIResponse> {
    return this.request.get(url);
  }
}