import { APIResponse } from '@playwright/test';

export class ErrorHandlingHelper {

    static readonly sensitiveErrorPatterns = [
        /stack trace/i,
        /sql syntax/i,
        /sqlstate/i,
        /database error/i,
        /query failed/i,
        /exception in/i,
        /at .*\.ts:\d+/i,
        /at .*\.js:\d+/i,
        /node_modules/i
    ];

    static async getResponseText(
        response: APIResponse
    ): Promise<string> {
        return await response.text();
    }

    static assertNoSensitiveErrorDetails(
        responseText: string,
        additionalPatterns: RegExp[] = []
    ): void {

        const patterns = [
            ...this.sensitiveErrorPatterns,
            ...additionalPatterns
        ];

        const findings = patterns.filter(
            pattern => pattern.test(responseText)
        );

        if (findings.length > 0) {
            throw new Error(
                `Potentially sensitive error details detected in API response. ` +
                `Matched patterns: ${findings.map(
                    pattern => pattern.source
                ).join(', ')}`
            );
        }
    }
}