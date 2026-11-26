import test, { request, expect } from '@playwright/test';

import { ApiClient } from '../../../api/api-utilis/ApiClient';
import { UserApi } from '../../../api/clients/UserApi';

test('Protected User API should reject invalid token', async () => {

    const apiContext = await request.newContext();

    const apiClient = new ApiClient(apiContext);

    const userApi = new UserApi(apiClient);

    // Call protected API with invalid token
    const userResponse =
        await userApi.getUsersWithInvalidToken();

    console.log(
        'User API status:',
        userResponse.status()
    );

    console.log(
        'User API response:',
        await userResponse.text()
    );

    expect([401, 403]).toContain(
        userResponse.status()
    );

    await apiContext.dispose();
});