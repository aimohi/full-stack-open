import { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'
import numberService from './services/numbers'
import Notification from './components/Notification'
const baseUrl = '/api/persons'

const Filter = ({ handleSearchChange }) => {
    return (
        <div>
            Filter shown with <input placeholder="Search..."
                onChange={handleSearchChange}
            />
        </div>
    )
}

const PersonForm = ({ addName, newName, handleNameChange, newNumber, handleNumberChange }) => {
    return (
        <form onSubmit={addName}>
            name: <input
                value={newName}
                onChange={handleNameChange}
            />
            <div>
                number: <input
                    value={newNumber}
                    onChange={handleNumberChange}
                />
            </div>
            <div>
                <button type="submit">add</button>
            </div>
        </form>
    )
}

const Persons = ({ filteredPersons, setFilteredPersons, setErrorMessage }) => {
    const Person = ({ person }) => {
        return (
            <div>
                {person.name} {person.number} 
                <button onClick={() => {
                    if (window.confirm(`Delete ${person.name}?`)) {
                        numberService
                            .remove(person.id)
                            .then(() => {
                                setFilteredPersons(prevPersons => prevPersons.filter(p => p.id !== person.id))
                                setErrorMessage(`Deleted ${person.name}`)
                                setTimeout(() => {
                                    setErrorMessage(null)
                                }, 5000)
                            })
                            .catch(error => {
                                console.error('Error deleting person:', error)
                                setErrorMessage(`Information of ${person.name} has already been removed from server`)
                                setTimeout(() => {
                                    setErrorMessage(null)
                                }, 5000)
                            });
                    }
                }
                }>Delete</button>

            </div>
        )
    }
    return (
        <div>
            {filteredPersons.map(person =>
                <Person key={person.name} person={person} />
            )}
        </div>
    )
}

const App = () => {
    const [persons, setPersons] = useState([])
    const [newName, setNewName] = useState('')
    const [newNumber, setNewNumber] = useState('')
    const [filteredPersons, setFilteredPersons] = useState(persons)
    const [errorMessage, setErrorMessage] = useState(null)

    useEffect(() => {
        console.log('effect')
        axios
            .get(baseUrl)
            .then(response => {
                setPersons(response.data)
                setFilteredPersons(response.data)
            })
    }, [])

    const addName = (event) => {
        event.preventDefault()
        if (checkIfNameExists(newName)) {
            confirm(`${newName} is already added to phonebook, replace the old number with a new one?`)

            const existingPerson = persons.find(person => person.name === newName)
            const updatedPerson = { ...existingPerson, number: newNumber }
            numberService
                .update(existingPerson.id, updatedPerson)
                .then(returnedPerson => {
                    setPersons(persons.map(person => person.id !== existingPerson.id ? person : returnedPerson))
                    setFilteredPersons(persons.map(person => person.id !== existingPerson.id ? person : returnedPerson))
                    setErrorMessage(`Updated ${returnedPerson.name}'s number`)
                    setTimeout(() => {
                        setErrorMessage(null)
                    }, 5000)
                })
                .catch(error => {
                    console.error('Error updating person:', error)
                    setErrorMessage(`Failed to update ${existingPerson.name}'s number`)
                    setTimeout(() => {
                        setErrorMessage(null)
                    }, 5000)
                })

            return

        }
        const nameObject = {
            name: newName,
            number: newNumber
        }
        numberService
            .create(nameObject)
            .then(returnedPerson => {
                setPersons(persons.concat(returnedPerson))
                setFilteredPersons(persons.concat(returnedPerson))
                setErrorMessage(`Added ${returnedPerson.name}`)
                setTimeout(() => {
                    setErrorMessage(null)
                }, 5000)
            })
            .catch(error => {
                console.error('Error adding person:', error)
                setErrorMessage(`Failed to add ${newName}`)
                setTimeout(() => {
                    setErrorMessage(null)
                }, 5000)
            })

        setNewName('')
        setNewNumber('')
    }

    const handleNameChange = (event) => {
        setNewName(event.target.value)
    }

    const handleNumberChange = (event) => {
        setNewNumber(event.target.value)
    }

    const checkIfNameExists = (name) => {
        return persons.some(person => person.name === name)
    }

    const handleSearchChange = (event) => {
        const searchTerm = event.target.value.toLowerCase()
        const filteredPersons = persons.filter(person =>
            person.name.toLowerCase().includes(searchTerm)
        )
        setFilteredPersons(filteredPersons)
    }

    return (
        <div>
            <h2>Phonebook</h2>
            <Notification message={errorMessage} />
            <Filter handleSearchChange={handleSearchChange} />
            <h2>Add a new</h2>
            <PersonForm addName={addName} newName={newName} handleNameChange={handleNameChange} newNumber={newNumber} handleNumberChange={handleNumberChange} />
            <h2>Numbers</h2>
            <Persons filteredPersons={filteredPersons} setFilteredPersons={setFilteredPersons} setErrorMessage={setErrorMessage } />
        </div>
    )

}

export default App