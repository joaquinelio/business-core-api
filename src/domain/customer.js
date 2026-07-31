
export class Customer {
    constructor({ name, email = null }) {
        if (!name?.trim())
            throw new Error("Name is required")

        this.id = null
        this.name = name.trim()
        this.email = email   

    }
}

/*export function createCustomer({ name, email = null }) {
    
if (!name.trim())
        throw new Error("Name is required")

    return {
        name: name.trim(),
        email
    }

}
*/