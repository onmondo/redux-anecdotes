import AnecdoteForm from './components/AnecdoteForm'
import { Anecdotes } from './components/Anecdotes'
import { FilterAnecdoteForm } from './components/FilterAnecdoteForm'

const App = () => {
  // Exercise 6.6-6.8: Refactor to individual components
  return (
    <div>
      {/* Exercise 6.9: Filter component */}
      <FilterAnecdoteForm />
      <Anecdotes />
      <AnecdoteForm />
    </div>
  )
}

export default App
