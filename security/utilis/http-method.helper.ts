import { APIResponse } from '@playwright/test';

export class HttpMethodHelper {

    static assertMethodAllowed(
        response: APIResponse,
        expectedStatusCodes: number[] = [200, 201, 204]
    ): void {
        if (!expectedStatusCodes.includes(response.status())) {
            throw new Error(
                `Expected HTTP method to be allowed with status ` +
                `${expectedStatusCodes.join(', ')}, ` +
                `but received ${response.status()}`
            );
        }
    }

    static assertMethodDenied(
        response: APIResponse,
        expectedStatusCodes: number[] = [401, 403, 405]
    ): void {
        if (!expectedStatusCodes.includes(response.status())) {
            throw new Error(
                `Expected HTTP method to be denied with status ` +
                `${expectedStatusCodes.join(', ')}, ` +
                `but received ${response.status()}`
            );
        }
    }
}