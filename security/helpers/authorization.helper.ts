import { APIResponse } from '@playwright/test';

export class AuthorizationHelper {

    static assertAccessAllowed(
        response: APIResponse,
        expectedStatus = 200
    ): void {
        if (response.status() !== expectedStatus) {
            throw new Error(
                `Expected authorized request to return ${expectedStatus}, ` +
                `but received ${response.status()}`
            );
        }
    }

    static assertAccessDenied(
        response: APIResponse,
        expectedStatusCodes: number[] = [401, 403]
    ): void {
        if (!expectedStatusCodes.includes(response.status())) {
            throw new Error(
                `Expected access to be denied with ` +
                `${expectedStatusCodes.join(' or ')}, ` +
                `but received ${response.status()}`
            );
        }
    }
}