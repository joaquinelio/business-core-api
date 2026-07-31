
import { Customer } from "./domain/customer.js"
import { CustomerRepository } from "./repositories/customer-repository.js"

const repository = new CustomerRepository()

const customer = new Customer({ 
    name: "John Doe"
})
const customer2 = new Customer({
    name: "Jane Doe",
    email: "jd@mail.com"
})
const customer3 = new Customer({
    name: "coco",
    email: "aaa@bbb.com"
})

repository.insert(customer)
repository.insert(customer2)
repository.insert(customer3)

console.log(repository.findAll())

const customer22 = repository.findById(2)
customer22.name = "Jane Doe Updated"


repository.update(customer22)

console.log(repository.findAll())
