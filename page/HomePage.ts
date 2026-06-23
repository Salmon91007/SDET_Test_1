import {expect,Page} from '@playwright/test'

export class HomePage{
    constructor(private readonly page:Page){}

    async goto(){
        await this.page.goto('https://www.shoppersstop.com/');
    }

}

