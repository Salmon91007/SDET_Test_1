import {Page,expect} from '@playwright/test'
import {HomePage} from '../page/HomePage'

export class HomeFlow{
    private readonly homePage:HomePage;
        constructor(private readonly page:Page){
          this.homePage = new HomePage(page);
        }

    
    // Validating home page using validHome method which will navigate to home page and validate the url and image
    async validHome(){
        await this.homePage.goto();
        await expect(this.page.locator("image")).toBeVisible();
        await expect(this.page).toHaveURL(`https://www.shoppersstop.com/`);
        // await expect(this.page.getByRole("heading",{level:1})).toContainText("Shoppers Stop");

    }
}