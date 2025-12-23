// swagger.js
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Savings App API',
      version: '1.0.0',
      description: 'A comprehensive savings application API with payment integration',
      contact: {
        name: 'API Support',
        email: 'support@savingsapp.com'
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT'
      }
    },
    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Development server'
      },
      {
        url: 'https://api.savingsapp.com',
        description: 'Production server'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      },
      schemas: {
        User: {
          type: 'object',
          required: ['firstName', 'lastName', 'email', 'password', 'phone'],
          properties: {
            firstName: {
              type: 'string',
              description: 'User first name'
            },
            lastName: {
              type: 'string',
              description: 'User last name'
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'User email address'
            },
            password: {
              type: 'string',
              format: 'password',
              description: 'User password (min 6 characters)'
            },
            phone: {
              type: 'string',
              description: 'User phone number'
            }
          }
        },
        SavingsPlan: {
          type: 'object',
          required: ['title', 'targetAmount', 'monthlyAmount', 'durationMonths'],
          properties: {
            title: {
              type: 'string',
              description: 'Plan title'
            },
            description: {
              type: 'string',
              description: 'Plan description (optional)'
            },
            targetAmount: {
              type: 'number',
              minimum: 100,
              description: 'Target savings amount (minimum: 100)'
            },
            monthlyAmount: {
              type: 'number',
              minimum: 50,
              description: 'Monthly savings amount (minimum: 50)'
            },
            durationMonths: {
              type: 'integer',
              minimum: 3,
              maximum: 36,
              description: 'Duration in months (3-36)'
            },
            paymentType: {
              type: 'string',
              enum: ['one-time', 'recurring'],
              default: 'one-time'
            },
            recurrence: {
              type: 'string',
              enum: ['daily', 'weekly', 'monthly'],
              default: 'monthly'
            },
            autoDebit: {
              type: 'boolean',
              default: false
            }
          }
        },
        PaymentInitialization: {
          type: 'object',
          properties: {
            savingsPlanId: {
              type: 'string',
              description: 'Savings plan ID'
            },
            amount: {
              type: 'number',
              description: 'Payment amount (optional, defaults to monthlyAmount)'
            }
          }
        },
        Error: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false
            },
            message: {
              type: 'string'
            },
            errors: {
              type: 'array',
              items: {
                type: 'string'
              }
            }
          }
        }
      },
      responses: {
        UnauthorizedError: {
          description: 'Access token is missing or invalid'
        },
        ValidationError: {
          description: 'Validation error occurred'
        }
      }
    },
    tags: [
      {
        name: 'Authentication',
        description: 'User registration and authentication endpoints'
      },
      {
        name: 'Savings',
        description: 'Savings plan management endpoints'
      },
      {
        name: 'Payments',
        description: 'Payment processing and transaction endpoints'
      }
    ]
  },
  apis: ['./routes/*.js', './controllers/*.js'] // files containing annotations
};

const swaggerSpec = swaggerJsdoc(options);

const swaggerDocs = (app) => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  
  app.get('/api-docs.json', (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(swaggerSpec);
  });
  
  console.log(`📚 Swagger docs available at http://localhost:${process.env.PORT || 5000}/api-docs`);
};

module.exports = swaggerDocs;