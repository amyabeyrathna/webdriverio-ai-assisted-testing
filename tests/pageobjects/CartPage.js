class CartPage {
    get title() {
        return $('[data-test="title"]');
    }

    get cartItem() {
        return $('[data-test="inventory-item"]');
    }

    get cartItems() {
        return $$('[data-test="inventory-item"]');
    }

    get itemNames() {
        return $$('[data-test="inventory-item-name"]');
    }

    get backpackName() {
        return $('[data-test="inventory-item-name"]');
    }

    get removeBackpackButton() {
        return $('[data-test="remove-sauce-labs-backpack"]');
    }

    get backpackPrice() {
        return $('[data-test="inventory-item-price"]');
    }

    get itemQuantity() {
        return $('[data-test="item-quantity"]');
    }

    get checkoutButton() {
        return $('[data-test="checkout"]');
    }

    async proceedToCheckout() {
        await this.checkoutButton.click();
    }

    async getItemNames() {
        return this.itemNames.map((item) => item.getText());
    }

    async removeBackpackFromCart() {
        await this.removeBackpackButton.click();
    }
}

export default new CartPage();
