import { useDispatch } from "react-redux"
import { createAnecdote } from "../reducers/anecdoteReducer"
import anecdotesService from "../services/anecdotes"

const AnecdoteForm = () => {
  const dispatch = useDispatch()

  const handleNewAnecdote = async (event) => {
    event.preventDefault()
    const newAnecdote = event.target.anecdote.value
    event.target.anecdote.value = ''
    // Exercise 6.15
    const newlyCreatedAnecdote = await anecdotesService.createAnecdote(newAnecdote)
    dispatch(createAnecdote(newlyCreatedAnecdote))
  }
  return (
    <>
      <h2>create new</h2>
      <form onSubmit={handleNewAnecdote}>
        <div>
          <input name='anecdote' />
        </div>
        <button type='submit'>create</button>
      </form>    
    </>
  )
}

export default AnecdoteForm
