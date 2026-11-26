import { generate } from 'otplib';

export class TotpHelper {

    static async generateOtp(): Promise<string> {

        const secret = process.env.MFA_TOTP_SECRET;

        if (!secret) {
            throw new Error(
                'MFA_TOTP_SECRET is not configured in the environment'
            );
        }

        return await generate({
            secret
        });
    }
}