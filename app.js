const prompt = require('prompt-sync')();
const dotenv = require("dotenv");
dotenv.config();
const mongoose = require("mongoose");

// Import the models we want to use 
const Customer = require("./model.js");


const connect = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Connected to MongoDB");
  await runQueries();
  await mongoose.disconnect();
  console.log("Disconnected from MongoDB");
};


const showMenu = () => {
  console.log(`
Welcome to the CRM

What would you like to do?

  1. Create a customer
  2. View all customers
  3. Update a customer
  4. Delete a customer
  5. Quit
`)
}

// CRUD FUNCTIONS

const createCustomer = async () => {
  const name = prompt('Customer name: ')
  const age = Number(prompt('Customer age: '))
  await Customer.create({ name, age })
  console.log('Customer created!')
}

const viewCustomers = async () => {
  const customers = await Customer.find({})
  if (customers.length === 0) {
    console.log('No customers found.')
    return
  }
  customers.forEach((c) => {
    console.log(`id: ${c._id} -- Name: ${c.name}, Age: ${c.age}`)
  })
}


const updateCustomer = async () => {
  try {
    console.log('Below is a list of customers:')
    await viewCustomers()
    const id = prompt('Copy and paste the id of the customer you would like to update here: ')
    const name = prompt('What is the customers new name? ')
    const age = Number(prompt('What is the customers new age? '))
    const updated = await Customer.findByIdAndUpdate(
      id,
      { name, age },
      { new: true }
    )
    if (!updated) {
      console.log('No customer found with that id.')
    } else {
      console.log('Customer updated!')
    }
  } catch (err) {
    console.log('Something went wrong updating the customer.')
  }
}


const deleteCustomer = async () => {
  try {
    console.log('Below is a list of customers:')
    await viewCustomers()
    const id = prompt('Copy and paste the id of the customer you would like to delete here: ')
    const deleted = await Customer.findByIdAndDelete(id)
    if (!deleted) {
      console.log('No customer found with that id.')
    } else {
      console.log('Customer deleted!')
    }
  } catch (err) {
    console.log('Something went wrong deleting the customer.')
  }
}


//FINAL MENU LOOP

const runQueries = async () => {
  showMenu()
  const number = prompt('Number of action to run: ')

  if (number === '1') {
    await createCustomer()
  } else if (number === '2') {
    await viewCustomers()
  } else if (number === '3') {
    await updateCustomer()
  } else if (number === '4') {
    await deleteCustomer()
  } else if (number === '5') {
    console.log('exiting...')
    // connect() will disconnect after this returns
    return
  } else {
    console.log('Please enter a number 1-5.')
  }

  return runQueries()
}



connect()
