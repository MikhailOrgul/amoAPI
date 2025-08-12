class contactController {
    constructor(contactService){
        this.contactService = contactService
    }

    async createContact(req, res) {
        try{
            console.log('contactController сработал')
            const result = await this.contactService.createContact(req.body)
            res.status(200).json(result)
        } catch(err) {
            res.status(500).json({ error: err.message })
        }
    }
}

module.exports = contactController