const express = require('express')
const router = express.Router()

module.exports = (contactController, dealController) => {
    router.post('/addContact', (req, res) => {
        console.log(req.body.contacts.add)
        contactController.createContact(req, res)
    })

    router.post('/changeContact', (req, res) => {
        console.log(req.body.contacts.add)
    })


    router.post('/addDeal', (req, res) => {
        console.log(req.body.leads.add)
        dealController.createDeal(req, res)
    })

    router.post('/changeDeal', (req, res) => {
        console.log(req.body.leads.add)
        res.sendStatus(200)
    })
    return router
}
