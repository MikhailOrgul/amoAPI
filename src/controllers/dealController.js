class dealController {
    constructor(dealService){
        this.dealService = dealService
    }

    async createDeal(req, res) {
        try{
            console.log('dealController сработал')
            const result = await this.dealService.createDeal(req.body)
            res.status(200).json(result)
        } catch(err) {
            res.status(500).json({ error: err.message })
        }
    }
}

module.exports = dealController