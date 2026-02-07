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
    body: JSON.stringify({ content, vote: 0 })
  })

  if (!response.ok) {
    throw new Error('Failed to create new anecdote')
  }

  return await response.json()
}

export default { getAll, createAnecdote }
