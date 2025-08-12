class dealService {
    constructor(dealModel, contactModel) {
        this.dealModel = dealModel
        this.contactModel = contactModel
    }

    async createDeal(data) {
        try{
            console.log('dealService сработал', data.leads.add)
            
            if (!await this.contactModel.findContactById(data.account_id)) {
                const contactResult = await this.contactModel.create(data)
                data.leads.add[0].account_id = contactResult.insertId
            }

            const isExist = await this.dealModel.findDeal(data.leads.add)

            if(isExist.length != 0) {
                return { status: 'exist', message: 'Сделка уже существует'}
            }

            const id = this.dealModel.create(data.leads.add[0])

        } catch(err){
            console.error(err)
        }        
    }
}

module.exports = dealService