const express = require('express')
const routers = require('./src/routes/routes');
require('dotenv').config();
const app = express()

const pool = require('./src/config/db')

const ContactService = require('./src/services/contactService')
const ContactModel = require('./src/models/contactModels')
const ContactController = require('./src/controllers/contactController')

const contactModel = new ContactModel(pool)
const contactService = new ContactService(contactModel)
const contactController = new ContactController(contactService)

const DealModel = require('./src/models/dealModel')
const DealService = require('./src/services/dealService')
const DealController = require('./src/controllers/dealController')

const dealModel = new DealModel(pool)
const dealService = new DealService(dealModel, contactModel)
const dealController = new DealController(dealService)

app.use(express.json())
app.use(express.urlencoded({ extended: true }));

app.use('/', (req, res, next) => {
        console.log(`URL: ${req.originalUrl}`) 
        next()
    }
)

app.use('/', routers(contactController, dealController))

app.listen(process.env.PORT, () => {
    console.log(`Сервер запущен на http://${process.env.HOST}:${process.env.PORT}`)
})