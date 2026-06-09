'use strict';

const exportController = require('./server/controllers/export');
const routes = require('./server/routes');

module.exports = {
  controllers: {
    export: exportController,
  },
  routes,
};
