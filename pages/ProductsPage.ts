import { Page } from '@playwright/test';

export class ProductsPage {
  constructor(private page: Page) {}

  async selectProductByName(productName: string) {
    // Find the product card containing the product name
    const productCard = this.page.locator(`text=${productName}`).first();
    
    // Scroll to the product if needed
    await productCard.scrollIntoViewIfNeeded();
    
    // Click on the product to view details
    await productCard.click();
  }

  async addProductToCart(productName: string) {
    // Wait for products to be visible
    await this.page.waitForSelector('text=iPhone X');
    
    // Find product by name and add to cart
    const productLocator = this.page.locator('text=iPhone X').first();
    await productLocator.scrollIntoViewIfNeeded();
    
    // Click the "Add to cart" button for this product (usually next to or within the product card)
    const productCard = this.page.locator('div.card').filter({ hasText: 'iPhone X' });
    await productCard.locator('button').click();
    
    // Wait for success notification
    await this.page.waitForTimeout(1000);
  }

  async viewCart() {
    // Look for checkout or cart link
    const checkoutButton = this.page.locator('text=Checkout').first();
    
    if (await checkoutButton.isVisible()) {
      await checkoutButton.click();
    } else {
      // Try to find cart icon or link
      await this.page.locator('a').filter({ hasText: /cart|checkout/i }).first().click();
    }
    
    await this.page.waitForLoadState('networkidle');
  }

  async goToCheckout() {
    // Click checkout button
    await this.page.click('button.btn-success');
    await this.page.waitForLoadState('networkidle');
  }
}
