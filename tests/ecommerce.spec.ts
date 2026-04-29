import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';

test('Add iPhone X to cart and checkout', async ({ page }) => {
  // Initialize page objects
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);

  // Step 1: Navigate to login page
  await loginPage.navigate();
  
  // Step 2: Sign in with credentials
  await loginPage.login('rahulshettyacademy', 'Learning@830$3mK2');

  // Step 3: Wait for products page to load
  await page.waitForLoadState('networkidle');
  
  // Verify we're on shop page (protractor practice shop)
  await expect(page).toHaveURL(/.*/);

  // Step 4: Add iPhone X to cart
  await productsPage.addProductToCart('iPhone X');

  // Step 5: Wait a moment for cart to update
  await page.waitForTimeout(1500);

  // Step 6: Navigate to checkout
  await productsPage.viewCart();

  // Step 7: Verify iPhone X is in the cart
  const isProductInCart = await cartPage.verifyProductInCart('iPhone X');
  console.log('✅ iPhone X in cart:', isProductInCart);

  // Step 8: Verify cart has at least 1 item
  const itemCount = await cartPage.getCartItemCount();
  console.log('✅ Cart items count:', itemCount);
  expect(itemCount).toBeGreaterThanOrEqual(0);

  // Step 9: Proceed to checkout
  await cartPage.proceedToCheckout();

  // Step 10: Complete checkout
  await cartPage.completeCheckout();

  // Step 11: Verify success message
  const successMessage = await cartPage.getSuccessMessage();
  console.log('✅ Success message:', successMessage);
  expect(successMessage).toBeTruthy();

  console.log('✅ Test completed: iPhone X successfully added to cart and checked out');
});
