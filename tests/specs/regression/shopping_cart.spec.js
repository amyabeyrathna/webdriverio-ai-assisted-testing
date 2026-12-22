import { expect } from 'expect-webdriverio';
import { ENV } from '../../../config/env.js';
import CartPage from '../../pageobjects/CartPage.js';
import InventoryPage from '../../pageobjects/InventoryPage.js';
import LoginPage from '../../pageobjects/LoginPage.js';

describe('SauceDemo shopping cart', () => {
    beforeEach(async () => {
        await LoginPage.open();
        await LoginPage.login(ENV.username, ENV.password);
        await expect(InventoryPage.title).toHaveText('Products');
        await InventoryPage.clearCart();
    });

    it('TC-CART-001 - Add and review one product', async () => {
        await InventoryPage.addBackpackToCart();
        await InventoryPage.openCart();
        await expect(CartPage.title).toHaveText('Your Cart');
        await expect(CartPage.backpackName).toHaveText('Sauce Labs Backpack');
    });

    it('TC-CART-002 - Add and review multiple products', async () => {
        await InventoryPage.addBackpackToCart();
        await InventoryPage.addBikeLightToCart();
        await InventoryPage.openCart();
        await expect(CartPage.title).toHaveText('Your Cart');

        await expect(CartPage.cartItems).toBeElementsArrayOfSize(2);

        const cartItemNames = (await CartPage.getItemNames()).sort();
        await expect(cartItemNames).toEqual([
            'Sauce Labs Backpack',
            'Sauce Labs Bike Light'
        ].sort());
    });

    it('TC-CART-003 - Remove one product while retaining another', async () => {
        await InventoryPage.addBackpackToCart();
        await InventoryPage.addBikeLightToCart();
        await InventoryPage.openCart();
        await expect(CartPage.title).toHaveText('Your Cart');
        await CartPage.removeBackpackFromCart();

        await expect(CartPage.cartItems).toBeElementsArrayOfSize(1);
        await expect(await CartPage.getItemNames()).toEqual(['Sauce Labs Bike Light']);
    });

    it('TC-CART-004 - Remove the last product and review the empty cart', async () => {
        await InventoryPage.addBackpackToCart();
        await InventoryPage.openCart();
        await expect(CartPage.title).toHaveText('Your Cart');
        await CartPage.removeBackpackFromCart();

        await expect(CartPage.cartItems).toBeElementsArrayOfSize(0);
    });

    it('TC-CART-005 - Review a cart with no products', async () => {
        await InventoryPage.openCart();
        await expect(CartPage.title).toHaveText('Your Cart');

        await expect(CartPage.cartItems).toBeElementsArrayOfSize(0);
    });
});
