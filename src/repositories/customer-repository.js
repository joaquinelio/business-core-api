export class CustomerRepository {
   
    #nextId = 1
    #customers = []
     
    insert(customer) {
        if (!customer) {
            throw new Error("Customer is required")
        } 
        if (customer.id !== null) {
            throw new Error("cannot insert. Customer already has an id")
        }

        customer.id = this.#nextId++    
        this.#customers.push(customer)
        return customer
    }

    update(customer) {

        requireId(customer?.id)
        if (!customer) {
            throw new Error("Customer is required")
        }  

        const index = this.#customers.findIndex(c => c.id === customer.id)
        if (index === -1) {
            throw new Error("Customer not found")
        }
        
        this.#customers[index] = customer 
        return customer
    } 
    
    findById(id) {
        requireId(id)
        return this.#customers.find(c => c.id === id) ?? null
    }

    findAll() {
        return [...this.#customers]
    }

    delete(id) {
        requireId(id)

        const index = this.#customers.findIndex(c => c.id === id)
        if (index === -1) {
            throw new Error("Customer not found")
        }
        customer = this.#customers[index]
        this.#customers.splice(index, 1)
    }
}


function requireId(id) {
    if (id == null) {
        throw new Error("Id is required")
    }
}
