import {expect, test} from '@playwright/test'


test.describe("FlashDealBanner visual", () => {
    test("FlashDealBanner checkdefault visual", async ({page}) => {
            await page.goto("http://localhost:5173")

        const banner = page.getByTestId("flash-banner-deal")

        await expect(banner).toHaveScreenshot("flash-banner-default.png")
    })
})
