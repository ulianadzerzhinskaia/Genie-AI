const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});

const dotenv = require('dotenv');

// Load environment variables from .env file
dotenv.config();

module.exports = {
  e2e: {
    setupNodeEvents(on, config) {
      // You can modify the config here if needed
      config.env.BASE_URL = process.env.CYPRESS_BASE_URL;
      config.env.API_KEY = process.env.CYPRESS_API_KEY;
      return config;
    },
    // Other Cypress configurations...
  }
};  
