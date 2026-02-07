const baseUrl = 'http://localhost:3001/anecdotes'

// Exercise 6.14
const getAll = async () => {
  const response = await fetch(baseUrl)

  if (!response.ok) {
    throw new Error('Failed to fetch all anecdotes')
  }

  return await response.json()
}

// Exercise 6.15
const createAnecdote = async (content) => {
  const response = await fetch(baseUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content, votes: 0 })
  })

  if (!response.ok) {
    throw new Error('Failed to create new anecdote')
  }

  return await response.json()
}

const getById = async (id) => {
  const response = await fetch(`${baseUrl}/${id}`)

  if (!response.ok) {
    throw new Error(`Failed to fetch anecdote with an id of ${id}`)
  }

  return await response.json()
}

const voteAnecdote = async (id) => {
  const anecdote = await getById(id);
  const votes = anecdote.votes += 1
  const response = await fetch(`${baseUrl}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ votes })
  })

  if (!response.ok) {
    throw new Error(`Failed to update anecdote's votes with an ${id}`)
  }

  // return await response.json()
}

export default { getAll, createAnecdote, voteAnecdote }
