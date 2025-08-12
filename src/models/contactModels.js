class contactModel {
    constructor(db) {
        this.db = db
    }

    async findContact(contact) {
        try{
            console.log('findContact сработал')
            const [rows] = await this.db.execute('SELECT * FROM contacts WHERE phoneNumber = ? OR name = ?', [
                contact.custom_fields?.find(x => x.code === 'PHONE')?.values[0]?.value || '', contact.name || ''
            ])
            return rows
        }catch(err) {
            console.error(err)
        }     
    }

    async findContactById(contactID){
        try{
            const [rows] = await this.db.execute('SELECT * FROM contacts WHERE id = ?',
                [contactID || null]
            )
            if(rows.length > 0) return rows
            else return false
        }catch(err) {
            console.error(err)
        } 
    }

    async create(contact) {
        try{
            const contactData = contact?.contacts?.add 
            
            const contactPosition = contactData?.[0]?.custom_fields?.find(x => x.code === 'POSITION')?.values[0]?.value
            const contactPhoneNumber = contactData?.[0]?.custom_fields?.find(x => x.code === 'PHONE')?.values[0]?.value
            const contactEmail = contactData?.[0]?.custom_fields?.find(x => x.code === 'EMAIL')?.values[0]?.value
        
            const [result] = await this.db.execute(
                'INSERT INTO contacts (name, position, phoneNumber, email, amoID) VALUES (?, ?, ?, ?, ?)',
                [contactData?.name || '', contactPosition || '', contactPhoneNumber || '', contactEmail || '', contactData?.[0].account_id || null]
            )
            return result
        } catch (err) {
            console.error(err)
        }
    }
}

module.exports = contactModel 