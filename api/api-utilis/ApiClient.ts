import type {
    APIRequestContext,
    APIResponse
} from '@playwright/test';

import { config } from '../../config/config';

type RequestOptions = NonNullable<Parameters<APIRequestContext['get']>[1]>;


export class ApiClient {

    constructor(
        private readonly apiContext: APIRequestContext
    ) {}

    private getUrl(endpoint: string): string {
        return `${config.apiBaseUrl}${endpoint}`;
    }

    private getAuthHeaders(accessToken: string) {
        return {
            Authorization: `Bearer ${accessToken}`
        };
    }

    async get(
        endpoint: string,
        options?: RequestOptions
    ): Promise<APIResponse> {

        return await this.apiContext.get(
            this.getUrl(endpoint),
            options
        );
    }

    async post(
        endpoint: string,
        data?: object,
        options?: RequestOptions
    ): Promise<APIResponse> {

        return await this.apiContext.post(
            this.getUrl(endpoint),
            {
                data,
                ...options
            }
        );
    }

    async put(
        endpoint: string,
        data?: object,
        options?: RequestOptions
    ): Promise<APIResponse> {

        return await this.apiContext.put(
            this.getUrl(endpoint),
            {
                data,
                ...options
            }
        );
    }

    async patch(
        endpoint: string,
        data?: object,
        options?: RequestOptions
    ): Promise<APIResponse> {

        return await this.apiContext.patch(
            this.getUrl(endpoint),
            {
                data,
                ...options
            }
        );
    }

    async delete(
        endpoint: string,
        options?: RequestOptions
    ): Promise<APIResponse> {

        return await this.apiContext.delete(
            this.getUrl(endpoint),
            options
        );
    }

    // ================================
    // Authenticated API Methods
    // ================================

    async getAuthenticated(
        endpoint: string,
        accessToken: string
    ): Promise<APIResponse> {

        return await this.apiContext.get(
            this.getUrl(endpoint),
            {
                headers: this.getAuthHeaders(accessToken)
            }
        );
    }

    async postAuthenticated(
        endpoint: string,
        data: object | undefined,
        accessToken: string
    ): Promise<APIResponse> {

        return await this.apiContext.post(
            this.getUrl(endpoint),
            {
                data,
                headers: this.getAuthHeaders(accessToken)
            }
        );
    }

    async putAuthenticated(
        endpoint: string,
        data: object | undefined,
        accessToken: string
    ): Promise<APIResponse> {

        return await this.apiContext.put(
            this.getUrl(endpoint),
            {
                data,
                headers: this.getAuthHeaders(accessToken)
            }
        );
    }

    async patchAuthenticated(
        endpoint: string,
        data: object | undefined,
        accessToken: string
    ): Promise<APIResponse> {

        return await this.apiContext.patch(
            this.getUrl(endpoint),
            {
                data,
                headers: this.getAuthHeaders(accessToken)
            }
        );
    }

    async deleteAuthenticated(
        endpoint: string,
        accessToken: string
    ): Promise<APIResponse> {

        return await this.apiContext.delete(
            this.getUrl(endpoint),
            {
                headers: this.getAuthHeaders(accessToken)
            }
        );
    }
}