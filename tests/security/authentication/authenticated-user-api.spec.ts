import test, { request, expect } from '@playwright/test';

import { ApiClient } from '../../../api/api-utilis/ApiClient';
import { LoginApi } from '../../../api/clients/LoginApi';
import { OtpApi } from '../../../api/clients/OtpApi';
import { UserApi } from '../../../api/clients/UserApi';

import { TotpHelper } from '../../../helpers/TotpHelper';
import { SecurityAuthHelper } from '../../../security/helpers/security-auth.helper';

test('Access User API with authenticated user', async () => {

    const apiContext = await request.newContext();

    const apiClient = new ApiClient(apiContext);

    const loginApi = new LoginApi(apiClient);
    const otpApi = new OtpApi(apiClient);
    const userApi = new UserApi(apiClient);

    // 1. Login
    const loginResponse = await loginApi.login();

    expect(loginResponse.ok()).toBeTruthy();

    console.log(
        'Login status:',
        loginResponse.status()
    );

    // 2. Generate TOTP
    const otp = await TotpHelper.generateOtp();

    console.log('TOTP generated successfully');

    // 3. Verify OTP
    const otpResponse = await otpApi.verifyOtp(otp);

    expect(otpResponse.ok()).toBeTruthy();

    console.log(
        'OTP verification status:',
        otpResponse.status()
    );

    // 4. Extract access token
    const accessToken =
        await SecurityAuthHelper.extractAccessToken(
            otpResponse
        );

    expect(accessToken).toBeTruthy();

    console.log('Access token received successfully');

    // 5. Call protected User API
    const userResponse =
        await userApi.getUsers(accessToken);

    console.log(
        'User API URL:',
        userResponse.url()
    );

    console.log(
        'User API status:',
        userResponse.status()
    );

    console.log(
        'User API response:',
        await userResponse.text()
    );

    expect(userResponse.ok()).toBeTruthy();

    await apiContext.dispose();
});