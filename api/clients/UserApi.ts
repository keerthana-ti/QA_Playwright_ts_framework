import { APIResponse } from '@playwright/test';
import { ApiClient } from '../api-utilis/ApiClient';

export class UserApi {

    constructor(
        private readonly apiClient: ApiClient
    ) {}

    // Valid authenticated request
    async getUsers(
        accessToken: string
    ): Promise<APIResponse> {

        return await this.apiClient.getAuthenticated(
            '/admin/api/v1/seller/user?page=1&limit=5&search=&status=&userRole=&firstname=&username=&email=',
            accessToken
        );
    }

    // No authentication
    async getUsersWithoutAuthentication(): Promise<APIResponse> {

        return await this.apiClient.get(
            '/admin/api/v1/seller/user?page=1&limit=5&search=&status=&userRole=&firstname=&username=&email='
        );
    }

    // Invalid token
    async getUsersWithInvalidToken(): Promise<APIResponse> {

        return await this.apiClient.getAuthenticated(
            '/admin/api/v1/seller/user?page=1&limit=5&search=&status=&userRole=&firstname=&username=&email=',
            'invalid-token'
        );
    }

    // Custom Authorization header
    async getUsersWithAuthorizationHeader(
        authorization: string
    ): Promise<APIResponse> {

        return await this.apiClient.get(
            '/admin/api/v1/seller/user?page=1&limit=5&search=&status=&userRole=&firstname=&username=&email=',
            {
                headers: {
                    Authorization: authorization
                }
            }
        );
    }
}