import { APIResponse } from '@playwright/test';

export class SecurityAuthHelper {

    static async extractAccessToken(
        response: APIResponse
    ): Promise<string> {

        const responseBody = await response.json();

        const accessToken = responseBody?.data?.accessToken;

        if (!accessToken) {
            throw new Error(
                'Access token was not found in OTP verification response'
            );
        }

        return accessToken;
    }
}