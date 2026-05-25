export class LoginPage{
    constructor(page){
        this.page = page;
        this.emailField=page.getByRole('textbox', { name: 'Email:' });
        this.passwordField=page.getByRole('textbox', { name: 'Password:' });
        this.rememberMe=page.getByRole('checkbox', { name: 'Remember me?' });
        this.loginButton=page.getByRole('button', { name: 'Log in' });
        this.logoutLink = page.getByRole('link', { name: 'Log out' });
    }

    async navigateToLogin(){
        await this.page.goto('/');
        await this.page.getByRole('link', { name: 'Log in' }).click();
    }

    async login(email, password){
        await this.emailField.fill(email);
        await this.passwordField.fill(password);
        await this.rememberMe.check();
        await this.loginButton.click();
    }
    async logout(){
        await this.logoutLink.click();
    }



}
    