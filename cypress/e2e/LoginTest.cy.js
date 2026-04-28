describe("Set de pruebas de login", function () {
    it("Login exitoso", function () {
        // Step 1: Abrir el sitio
        cy.visit("https://the-internet.herokuapp.com/login")

        // Step 2: Llenar Username
        cy.get('input[name="username"]').type("tomsmith")

        // Step 3: Llenar Password
        cy.get('input[name="password"]').type("SuperSecretPassword!")

        // Step 4: Hacer clic en el botón Login
        cy.get('button[type="submit"]').click()

        // Step 5: Aserción de texto - validar mensaje de bienvenida
        cy.get('.flash.success').should('be.visible')
        cy.get('.flash.success').should('contain.text', 'You logged into a secure area!')

        // Step 6: Hacer clic en el botón Logout
        cy.get('a.button').click()

        // Step 7: Aserción para el mensaje de salida
        cy.get('.flash.success').should('be.visible')
        cy.get('.flash.success').should('contain.text', 'You logged out of the secure area!')
    })

    it("Login con usuario inválido", function () {
        // Step 1: Abrir el sitio
        cy.visit("https://the-internet.herokuapp.com/login")

        // Step 2: Ingresar usuario erróneo
        cy.get('input[name="username"]').type("usuarioincorrecto")

        // Step 3: Ingresar contraseña
        cy.get('input[name="password"]').type("cualquiercontraseña")

        // Step 4: Hacer clic en el botón Login
        cy.get('button[type="submit"]').click()

        // Step 5: Aserción - validar mensaje de error
        cy.get('.flash.error').should('be.visible')
        cy.get('.flash.error').should('contain.text', 'Your username is invalid!')
    })

    it("Login con contraseña inválida", function () {
        // Step 1: Abrir el sitio
        cy.visit("https://the-internet.herokuapp.com/login")

        // Step 2: Ingresar usuario correcto
        cy.get('input[name="username"]').type("tomsmith")

        // Step 3: Ingresar contraseña errórea
        cy.get('input[name="password"]').type("ContraseñaIncorrecta")

        // Step 4: Hacer clic en el botón Login
        cy.get('button[type="submit"]').click()

        // Step 5: Aserción - validar mensaje de error
        cy.get('.flash.error').should('be.visible')
        cy.get('.flash.error').should('contain.text', 'Your password is invalid!')
    })
})