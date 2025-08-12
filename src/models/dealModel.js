class dealModel {
    constructor(db) {
        this.db = db
    }

    async findDeal(data) {
        try{
            console.log('findDeal сработал', data)
            const [rows] = await this.db.execute('SELECT * FROM deals WHERE id = ?', [data.id || null])
            return rows
        } catch(err) {
            console.error(err)
        }   
    }

    async create(data) {
        const statusCodes = {
            '79104514': 'Первичный контакт',
            '79104518': 'Переговоры',
            '79104522': 'Принимают решение',
            '79104526': 'Согласование договора',
            '142': 'Успешно реализованно',
            '143': 'Закрыто и не реализованно'
        }

        const statusName = statusCodes[data.status_id]

        try {
            const result = await this.db.execute(
                'INSERT INTO deals (responsible, budget, contact_id, status) VALUES (?, ?, ?, ?)',
                [data.responsible_user_id || '', data.price || null, data.account_id || null, statusName || '']
            )
            return result
        } catch(err){
            console.error(err)
        }
    }
}

module.exports = dealModel