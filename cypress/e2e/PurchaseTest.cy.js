describe("Set de pruebas de compra", function () {
    it("Validar planes de precios", function () {
        // Ignorar errores de JavaScript no capturados
        cy.on('uncaught:exception', (err, runnable) => {
            return false
        })

        // Step 1: Abrir el sitio de planes
        cy.visit("https://ultimateqa.com/automation/fake-pricing-page/#top")

        // Step 2: Esperar a que cargue completamente
        cy.wait(2000)

        // Step 3: Aserción para plan Free Trial - debe contener $0/month
        cy.get('h4.et_pb_pricing_title').eq(0).contains('Free Trial')
        cy.get('h4.et_pb_pricing_title').eq(0).closest('div').parent().should('contain.text', '$0/month')

        // Step 4: Aserción para plan Basic - debe contener $80/month
        cy.get('h4.et_pb_pricing_title').eq(1).contains('Basic')
        cy.get('h4.et_pb_pricing_title').eq(1).closest('div').parent().should('contain.text', '$80/month')

        // Step 5: Aserción para plan Enterprise - debe contener $900/month
        cy.get('h4.et_pb_pricing_title').eq(2).contains('Enterprise')
        cy.get('h4.et_pb_pricing_title').eq(2).closest('div').parent().should('contain.text', '$900/month')

        // Step 6: Aserción para el botón de cada plan
        cy.get('h4.et_pb_pricing_title').eq(1).closest('div').parent().find('a').should('contain.text', 'Purchase')

        // Step 7: Click en el botón del plan Enterprise
        cy.get('h4.et_pb_pricing_title').eq(2).closest('div').parent().find('a').click()
    })
});