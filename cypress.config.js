const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      on('before:browser:launch', (browser = {}, launchOptions) => {
        if (browser.name === 'chrome') {
          launchOptions.args.push('--no-sandbox')
          launchOptions.args.push('--disable-gpu')
        }

        return launchOptions
      })
    },
    env: {
      url: 'https://app.freely.me/',
    },
    specPattern: 'cypress/tests/*.js',
  },
})
