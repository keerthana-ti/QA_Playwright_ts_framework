import { APIResponse } from '@playwright/test';

export class BolaHelper {

    static assertObjectAccessAllowed(
        response: APIResponse,
        expectedStatus = 200
    ): void {
        if (response.status() !== expectedStatus) {
            throw new Error(
                `Expected object access to be allowed with status ` +
                `${expectedStatus}, but received ${response.status()}`
            );
        }
    }

    static assertObjectAccessDenied(
        response: APIResponse,
        expectedStatusCodes: number[] = [401, 403]
    ): void {
        if (!expectedStatusCodes.includes(response.status())) {
            throw new Error(
                `Expected unauthorized object access to be denied with ` +
                `${expectedStatusCodes.join(' or ')}, ` +
                `but received ${response.status()}`
            );
        }
    }
}