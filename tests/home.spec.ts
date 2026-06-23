import {expect,Page} from '@playwright/test'
import { test } from "../fixture";
import {HomePage} from "../page/HomePage"

test.describe("Home Page",()=>{
    test.beforeEach(async ({ page}) => {
        await page.goto("https://www.shoppersstop.com/");
    })

    test("Testing Home Page",async ({page})=>{
        await expect(page).toHaveURL("https://www.shoppersstop.com");
        await expect(page.getByTestId("HeroBanner-single-card-component")).toBeVisible();
    });

});

