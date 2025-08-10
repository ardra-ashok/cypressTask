import { locators } from '../locators/locators'
import  testData from '../fixtures/testData.json'

describe('Freely App Purchase flow scenarios', () => {
  beforeEach(() => {
     cy.visit(Cypress.env('url'))
    
  })

  it('1. Enter valid details and get a quote', function getQuote() {
  cy.url().should('include', locators.urlContent)
    cy.get(locators.countrySelectBtn, { timeout: 10000 }).click()
    cy.contains(
      locators.locationSelectTitle,
      locators.locationSelectExpectedTitle
    ).should('be.visible')
    cy.contains('button', testData.location, { timeout: 20000 }).click()
    cy.get(locators.destinationSelectNextBtn).click()

    cy.get(locators.monthYearSelect).then(($label) => {
      if (!$label.text().includes(testData.travelMonthYear)) {
        cy.get(locators.calendarNext).click()
      }
    })
    cy.get(locators.datesSelect).contains(testData.travelDates[0]).click()
    cy.get(locators.datesSelect).contains(testData.travelDates[1]).click()
    cy.get(locators.buttonTravelDatesNext).click()

    cy.get(locators.dateOfBirthInputField).clear()
    cy.get(locators.dateOfBirthInputField).type(testData.dateOfBirth)
    cy.get(locators.residencyStatusCheck).click()
    cy.get(locators.getQuoteBtn).click()

    cy.contains(locators.loader, locators.loaderComment)

    cy.get(locators.quotePageTitle, { timeout: 180000 }).should('exist')
    // cy.get(locators.quotePageTitle, { timeout: 20000 }).should('exist')
    cy.get(locators.quotePageLocation,{timeout:2000}).should('contain.text',testData.location)

  })

  it('2. Search using invalid destination - seeing "No results found" ', () => {
    cy.get(locators.countrySelectBtn, { timeout: 10000 }).click()
    cy.contains(
      locators.locationSelectTitle,
      locators.locationSelectExpectedTitle
    ).should('be.visible')
    cy.get(locators.countrySelectDropDown).type(testData.invalidLocation)
    cy.get(locators.noResultsFound).contains('No results found')
  })

  it('3. Empty date of birth - returns a "Date of birth" required message" ', () => {
    cy.get(locators.countrySelectBtn, { timeout: 10000 }).click()
    cy.contains(
      locators.locationSelectTitle,
      locators.locationSelectExpectedTitle
    ).should('be.visible')
    cy.contains('button', testData.location, { timeout: 10000 }).click()
    cy.get(locators.destinationSelectNextBtn).click()

    cy.get(locators.monthYearSelect).then(($label) => {
      if (!$label.text().includes(testData.travelMonthYear)) {
        cy.get(locators.calendarNext).click()
      }
    })
    cy.get(locators.datesSelect).contains(testData.travelDates[0]).click()
    cy.get(locators.datesSelect).contains(testData.travelDates[1]).click()
    cy.get(locators.buttonTravelDatesNext).click()

    cy.get(locators.dateOfBirthInputField).clear()
    cy.get(locators.residencyStatusCheck).click()
    cy.get(locators.getQuoteBtn).click()
    cy.contains(locators.dobRequiredMsg).should('be.visible')
  })

})
