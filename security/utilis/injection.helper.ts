import { APIResponse } from '@playwright/test';

export class InjectionHelper {

    static readonly sqlPayloads = [
        "' OR '1'='1",
        "' OR 1=1 --",
        "\" OR \"1\"=\"1"
    ];

    static readonly xssPayloads = [
        "<script>alert(1)</script>",
        "\"><script>alert(1)</script>",
        "<img src=x onerror=alert(1)>"
    ];

    static assertInjectionRejected(
        response: APIResponse,
        expectedStatusCodes: number[] = [400, 422]
    ): void {
        if (!expectedStatusCodes.includes(response.status())) {
            throw new Error(
                `Expected injection payload to be rejected with ` +
                `${expectedStatusCodes.join(' or ')}, ` +
                `but received ${response.status()}`
            );
        }
    }

    static assertNoUnexpectedServerError(
        response: APIResponse
    ): void {
        if (response.status() >= 500) {
            throw new Error(
                `Injection test resulted in server error: ${response.status()}`
            );
        }
    }
}