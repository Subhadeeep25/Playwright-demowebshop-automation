export class RegisterPage{
    constructor(page){
        this.page = page;
        this.maleRadio = page.getByRole('radio', { name: 'Male', exact: true });
        this.firstNameField = page.getByRole('textbox', { name: 'First name:' });
        this.lastNameField = page.getByRole('textbox', { name: 'Last name:' });
        this.emailField = page.getByRole('textbox', { name: 'Email:' });
        this.passwordField = page.getByRole('textbox', { name: 'Password:', exact: true });
        this.confirmPasswordField = page.getByRole('textbox', { name: 'Confirm password:' });
        this.registerButton = page.getByRole('button', { name: 'Register' });
        this.logoutLink = page.getByRole('link', { name: 'Log out' });
    }

    async navigateToRegister(){
        await this.page.goto('/');
        await this.page.getByRole('link', { name: 'Register' }).click();
    }

    async register(firstName, lastName, email, password){
        await this.maleRadio.check();
        await this.firstNameField.fill(firstName);
        await this.lastNameField.fill(lastName);
        await this.emailField.fill(email);
        await this.passwordField.fill(password);
        await this.confirmPasswordField.fill(password);
        await this.registerButton.click();
    }
}