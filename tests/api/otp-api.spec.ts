import test, { request, expect } from '@playwright/test';

import { ApiClient } from '../../api/api-utilis/ApiClient';
import { LoginApi } from '../../api/clients/LoginApi';
import { OtpApi } from '../../api/clients/OtpApi';

import { TotpHelper } from '../../helpers/TotpHelper';
import { SecurityAuthHelper } from '../../security/helpers/security-auth.helper';


test('Login with TOTP MFA', async () => {

    const apiContext = await request.newContext();

    const apiClient = new ApiClient(apiContext);

    const loginApi = new LoginApi(apiClient);
    const otpApi = new OtpApi(apiClient);

    // 1. Login
    const loginResponse = await loginApi.login();

    console.log(
        'Login status:',
        loginResponse.status()
    );

    expect(loginResponse.ok()).toBeTruthy();

    // 2. Generate TOTP
    const otp = await TotpHelper.generateOtp();

    console.log('TOTP generated successfully');

    // 3. Verify OTP
    const otpResponse = await otpApi.verifyOtp(otp);

    console.log(
        'OTP verification status:',
        otpResponse.status()
    );

    expect(otpResponse.ok()).toBeTruthy();

    // 4. Extract access token
    const accessToken =
    await SecurityAuthHelper.extractAccessToken(otpResponse);

    console.log('Access token received successfully');

    expect(accessToken).toBeTruthy();
});