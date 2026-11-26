import { APIResponse } from '@playwright/test';

export class InputValidationHelper {

    static assertRequestRejected(
        response: APIResponse,
        expectedStatusCodes: number[] = [400, 422]
    ): void {
        if (!expectedStatusCodes.includes(response.status())) {
            throw new Error(
                `Expected invalid input to be rejected with ` +
                `${expectedStatusCodes.join(' or ')}, ` +
                `but received ${response.status()}`
            );
        }
    }

    static assertRequestAccepted(
        response: APIResponse,
        expectedStatus = 200
    ): void {
        if (response.status() !== expectedStatus) {
            throw new Error(
                `Expected valid input to return ${expectedStatus}, ` +
                `but received ${response.status()}`
            );
        }
    }
}