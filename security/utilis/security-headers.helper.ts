import { APIResponse } from '@playwright/test';

export class SecurityHeadersHelper {

    static assertHeadersPresent(
        response: APIResponse,
        requiredHeaders: string[]
    ): void {

        const headers = response.headers();

        const missingHeaders = requiredHeaders.filter(
            header => !headers[header.toLowerCase()]
        );

        if (missingHeaders.length > 0) {
            throw new Error(
                `Missing required security headers: ${missingHeaders.join(', ')}`
            );
        }
    }

    static assertHeaderValue(
        response: APIResponse,
        headerName: string,
        expectedValue: string
    ): void {

        const actualValue =
            response.headers()[headerName.toLowerCase()];

        if (!actualValue) {
            throw new Error(
                `Header '${headerName}' is missing`
            );
        }

        if (!actualValue.includes(expectedValue)) {
            throw new Error(
                `Header '${headerName}' has unexpected value. ` +
                `Expected to contain '${expectedValue}', ` +
                `but received '${actualValue}'`
            );
        }
    }
}