import {test,expect} from "@playwright/test"
import {HomePage} from "../page/HomePage"
import {searchPage} from "../page/SearchBar"

test.describe("Search functionality",()=>{
    test.beforeEach(async ({ page}) => {
        await page.goto("https://www.shoppersstop.com/");
    })

    test("Search for a product",async ({page})=>{
        await page.getByRole("searchbox").fill("watches");
        await expect(page).toHaveURL("https://www.shoppersstop.com/search/result?q=watches");
        const search = new searchPage(page);
        await search.search("watches");
        await expect(page).toHaveURL("https://www.shoppersstop.com/search/result?q=watches");
        await expect(search.results()).toBeVisible();
        await page.
        
    });

});