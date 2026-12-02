const express = require('express')
const morgan = require('morgan')
const app = express()

app.use(express.json())
app.use(morgan('tiny'))
app.use(express.static('dist'))

let personslist = [
    {
        "name": "Arto Hellas",
        "number": "040-123456",
        "id": "1"
    },
    {
        "name": "Ada Lovelace",
        "number": "39-44-5323523",
        "id": "2"
    },
    {
        "name": "Dan Abramov",
        "number": "12-43-234345",
        "id": "3"
    },
    {
        "name": "Mary Poppendieck",
        "number": "39-23-6423122",
        "id": "4"
    }
]

app.get('/api/persons', (request, response) => {
    response.json(personslist)
})

app.get('/api/persons/:id', (request, response) => {
    const id = request.params.id
    const person = personslist.find(person => person.id === id)
    if (person) {
        response.json(person)
    } else {
        response.status(404).end()
    }
})

app.delete('/api/persons/:id', (request, response) => {
    const id = request.params.id
    personslist = personslist.filter(person => person.id !== id)
    response.status(204).end()
})

app.post('/api/persons', morgan(':method :url :status :res[content-length] - :response-time ms :body'), (request, response) => {  
   const body = request.body  
   if (!body.name || !body.number) {  
       return response.status(400).json({  
           error: 'name or number is missing'  
       })  
   }  
   const existingPerson = personslist.find(person => person.name === body.name)  
   if (existingPerson) {  
       return response.status(400).json({  
           error: 'name must be unique'  
       })  
   }  
   const newPerson = {  
       name: body.name,  
       number: body.number,  
       id: String(Math.floor(Math.random() * 1000000))  
   }  
   personslist = personslist.concat(newPerson)  
   response.json(newPerson)  
})  

morgan.token('body', (req) => JSON.stringify(req.body))

app.get('/info', (request, response) => {
    const date = new Date()
    response.send(`<p>Phonebook has info for ${personslist.length} people</p><p>${date}</p>`)
})


const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})