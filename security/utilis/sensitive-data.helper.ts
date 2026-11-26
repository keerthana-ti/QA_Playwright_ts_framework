import { APIResponse } from '@playwright/test';

export class SensitiveDataHelper {

    /**
     * Extracts the response body as JSON.
     */
    static async getJsonResponse(
        response: APIResponse
    ): Promise<unknown> {
        try {
            return await response.json();
        } catch {
            throw new Error(
                `Response is not valid JSON. Status: ${response.status()}`
            );
        }
    }

    /**
     * Checks whether any sensitive field exists anywhere
     * in a nested JSON response.
     */
    static findSensitiveFields(
        data: unknown,
        sensitiveFields: string[],
        currentPath = ''
    ): string[] {

        const findings: string[] = [];

        if (Array.isArray(data)) {
            data.forEach((item, index) => {
                findings.push(
                    ...this.findSensitiveFields(
                        item,
                        sensitiveFields,
                        `${currentPath}[${index}]`
                    )
                );
            });

            return findings;
        }

        if (data !== null && typeof data === 'object') {

            for (const [key, value] of Object.entries(data)) {

                const fieldPath = currentPath
                    ? `${currentPath}.${key}`
                    : key;

                if (
                    sensitiveFields.some(
                        field =>
                            field.toLowerCase() === key.toLowerCase()
                    )
                ) {
                    findings.push(fieldPath);
                }

                findings.push(
                    ...this.findSensitiveFields(
                        value,
                        sensitiveFields,
                        fieldPath
                    )
                );
            }
        }

        return findings;
    }

    /**
     * Fails the test if configured sensitive fields
     * are present in the response.
     */
    static assertNoSensitiveFields(
        data: unknown,
        sensitiveFields: string[]
    ): void {

        const findings = this.findSensitiveFields(
            data,
            sensitiveFields
        );

        if (findings.length > 0) {
            throw new Error(
                `Sensitive fields exposed in API response: ${findings.join(', ')}`
            );
        }
    }
}