import { APIResponse } from '@playwright/test';
import { ApiClient } from '../api-utilis/ApiClient';
import { config } from '../../config/config';

export class OtpApi {

    constructor(
        private readonly apiClient: ApiClient
    ) {}

    async verifyOtp(otp: string): Promise<APIResponse> {

        return await this.apiClient.post(
            '/admin/api/v1/auth/verifyOtp',
            {
                email: config.encryptedEmail,
                otp: otp
            }
        );
    }
}