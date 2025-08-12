class contactService {
    constructor(contactModel) {
        this.contactModel = contactModel
    }

    async createContact(data) {
        console.log('contactService сработал')
        const isExist = await this.contactModel.findContact(data.contacts.add[0])

        if(isExist.length != 0) {
            return { status: 'exist', message: 'Контакт уже существует'}
        }

        const id = await this.contactModel.create(data)

        return { status: 'created', message: 'Контакт создан', rows: id }
    }
}

module.exports = contactService