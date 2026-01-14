// config/swagger.js
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "PNL & ADL Decoder API",
      version: "1.0.0",
      description: "Decode airline PNL and ADL Type-B messages into JSON"
    }
  },
  apis: ["./routes/*.js"] // Path to your route files with Swagger comments
};

const specs = swaggerJsdoc(options);

module.exports = (app) => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));
};
