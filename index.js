const express = require('express')
const cors = require('cors')

const app = express()
const logger = require('./loggerMiddleware') 


app.use(cors())
app.use(express.json())

app.use(logger)

let notes = [
  {
    id: 1,
    content: "HTML is easy",
    important: true
  },
  {
    id: 2,
    content: "Browser can execute only JavaScript",
    important: false
  },
  {
    id: 3,
    content: "GET and POST are the most important methods of HTTP protocol",
    important: true
  },
  {
    id: 4,
    content: "POST is used to add data to REST api",
    important: true,
  },
  {
    id: 5,
    content: "Network tab of devtool is most benefical",
    important: false
  }
]

app.get('/', (request, response) => {
  response.send('<h1>Hello World!</h1>')
})

app.get('/api/notes', (request, response) => {
  response.json(notes)
})

app.get('/api/notes/:id', (request, response) => {
  const id = Number(request.params.id);
  const note = notes.find(note => note.id === id)

  if (note) {
    response.json(note)
  } else {
    response.status(404).end()
  }
})

app.delete('/api/notes/:id', (request, response) => {
  const id = Number(request.params.id);
  notes = notes.filter(note => note.id !== id)

  response.status(204).end()
})

app.patch('/api/notes/:id', (request, response) => {
  const id = Number(request.params.id);
  const body = request.body

  const note = notes.find(note => note.id === id)
  if (!note) return response.status(404).end()

  const updatedNote = { ...note, ...body }
  notes = notes.map(note => note.id === id ? updatedNote : note)
  
  response.json(updatedNote)
})

const genereateId = () => {
  const maxId = notes.length > 0
    ? Math.max(...notes.map(n => n.id)) 
    : 0;
  return maxId + 1
}

app.post('/api/notes', (request, response) => {
  const body = request.body

  if (!body.content) {
    return response.status(400).json({
      error: 'content missing'
    })
  }

  const note = {
    content: body.content,
    important: Boolean(body.important) || false,
    id: genereateId(),
  }

  notes = notes.concat(note)

  response.json(note)
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})