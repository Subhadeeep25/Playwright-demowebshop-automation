import testData from '../test-data/userData.json';

export class ProceedToCheckout {
    constructor(page) {
        this.page = page;
        this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
        this.termsofservice = page.locator('#termsofservice');
        this.billingAddress = page.getByLabel('Select a billing address from');
        this.city = page.getByRole('textbox', { name: 'City:' });
        this.address1 = page.getByRole('textbox', { name: 'Address 1:' });
        this.zip = page.getByRole('textbox', { name: 'Zip / postal code:' });
        this.phone = page.getByRole('textbox', { name: 'Phone number:' });
        this.country = page.getByLabel('Country:');
        this.ground = page.locator('#shippingoption_0');
        this.cod = page.getByLabel('Cash On Delivery (COD)');
        this.confirm = page.locator('#confirm-order-buttons-container .confirm-order-next-step-button');
        this.orderSuccess = page.getByText('Your order has been successfully processed!');

        // Step-specific continue buttons (each step has its own container + class)
        this.billingContinue = page.locator('.button-1.new-address-next-step-button[onclick="Billing.save()"]');
        this.shippingContinue = page.locator('.button-1.new-address-next-step-button[onclick="Shipping.save()"]');
        this.shippingMethodContinue = page.locator('.button-1.shipping-method-next-step-button');
        this.paymentMethodContinue = page.locator('.button-1.payment-method-next-step-button');
        this.paymentInfoContinue = page.locator('.button-1.payment-info-next-step-button');
    }

    async proceedToCheckout() {
        // Step 1: Terms of service & checkout
        await this.termsofservice.check();
        await this.checkoutButton.click();

        // Step 2: Billing address
        await this.billingAddress.waitFor({ state: 'visible' });
        await this.billingAddress.selectOption('New Address');
        await this.city.waitFor({ state: 'visible' });
        await this.city.fill(testData.billingAddress.city);
        await this.address1.fill(testData.billingAddress.address1);
        await this.zip.fill(testData.billingAddress.zip);
        await this.phone.fill(testData.billingAddress.phone);
        await this.country.selectOption({ label: testData.billingAddress.country });
        await this.billingContinue.click();

        // Step 3: Shipping address — wait for it to load, then continue
        await this.shippingContinue.waitFor({ state: 'visible' });
        await this.shippingContinue.click();

        // Step 4: Shipping method
        await this.ground.waitFor({ state: 'visible' });
        await this.ground.check();
        await this.shippingMethodContinue.click();

        // Step 5: Payment method
        await this.cod.waitFor({ state: 'visible' });
        await this.cod.check();
        await this.paymentMethodContinue.click();

        // Step 6: Payment info
        await this.paymentInfoContinue.waitFor({ state: 'visible' });
        await this.paymentInfoContinue.click();

        // Step 7: Confirm order
        await this.confirm.waitFor({ state: 'visible' });
        await this.confirm.click();
    }
}