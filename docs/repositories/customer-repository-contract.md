## CustomerRepository

insert(customer)

Requires
- customer != null
- customer.id == null

Ensures
- returns customer
- customer.id assigned
- customer stored

----------------------------

update(customer)

Requires
- customer != null
- customer.id != null

Ensures
- customer stored customer matches supplied customer

----------------------------

findById(id)

Requires
- id not null

Returns
- Customer
- null

----------------------------

findAll()
 
Returns
- customer array


----------------------------

delete(id)

Requires
- id != null

Returns 
- removed customer

ensures
- customer removed
- customer count decreased by one
- findById(id) returns null
