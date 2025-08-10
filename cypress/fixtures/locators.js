export const locators = {
  urlContent: 'freely.me',
  countrySelectBtn: "[data-testid='select-country-button-Australia']",
  countrySelectDropDown: '[data-testid="dropdown-input"]',
  locationSelectTitle: 'h2',
  locationSelectExpectedTitle: 'Where are you going?',
  destinationSelectNextBtn:
    "[data-testid='country-destination-select-next-button']",

  calendarNext: "[data-testid='btn-calendar-next']",
  monthYearSelect: '.react-calendar__navigation__label__labelText',
  datesSelect: '.react-calendar__month-view__days',

  buttonTravelDatesNext: '[data-testid="btn-travel-dates-next"]',
  dateOfBirthInputField: '[data-testid="input-primary-traveller-dob"]',
  residencyStatusCheck: "[data-testid='checkbox']",

  getQuoteBtn: '[data-testid="btn-get-a-quote"]',
  loaderComment: 'Building your quote',
  loader: '.flex-col',
  quoteResultExpectedTitle: 'You’re going to France',
  quotePageTitle: '.space-y-3',

  continueBtn: '[data-testid="text_buy_now_button"]',
  addOnPopupContinue: '.mt-4 > :nth-child(1) > :nth-child(1) > .px-s24',

  firstNameInputField: '[data-testid="input-first-name"]',
  lastNameInputField: '[data-testid="input-last-name"]',
  addressField: '[data-testid="dropdown-input"]',
}