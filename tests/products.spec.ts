import { expect, test } from "@playwright/test";

//testando se todos os produtos começam com "sauce Labs"
test('all product names begin with "Sauce Labs"', async ({ page }) =>{

    // funçaõ pro codigo se preparar pro erro e não quebrar
    test.fail();
    // test.step agrupa codigos de determinadas paginas ou seções, para deixar mais organizado *tipo uma div
    test.step('login', async () => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('[data-test="username"]').fill('standard_user');
        await page.locator('[data-test="password"]').fill('secret_sauce');
        await page.locator('[data-test="login-button"]').click();
    });

    await test.step('product title verification', async () =>{
        const titleListLocator = await page.locator('.iventory_item_name');
        const productTitleList = await titleListLocator.allTextContents();
        
        //verificação das primeiras palavras do produto (Sauce Labs)
        // slice -> corta texto
        for(const item of productTitleList){
            await expect(item.slice(0, 10)).toBe('Sauce Labs');
        }

    });
});