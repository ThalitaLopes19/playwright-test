import { expect, test } from "@playwright/test";

test('the user login with sucess', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    //verificando titulo
    await expect(page).toHaveTitle('Swag Labs');

//verficando nome e senha do usuario
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');

//clicando no botão
    await page.locator('[data-test="login-button"]').click();

    // entrando em uma nova página
    await expect(await page.url()).toBe('https://www.saucedemo.com/inventory.html');

    //verificando texto 
    const productTitle = await page.locator('.header_secondary_container > span');
    await expect(productTitle).toHaveText('Products');

    //pausa para teste
    await page.pause();

});

// teste de falha
test('the user inserts wrong creentials', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    //verficando nome e senha do usuario
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('random12345');

//clicando no botão
    await page.locator('[data-test="login-button"]').click();
    //validando texto
    const errorText = await page.getByText('Epic sadface: Username and password do not match any user in this service');
    await expect(errorText).toBeVisible();


})