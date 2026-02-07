import { useDispatch, useSelector } from "react-redux"
import Anecdote from "./Anecdote"
import { castVoteToAnecdote, initializeAnecdotes } from "../reducers/anecdoteReducer"
import Notification from "./Notification"
import { toggleNotification } from "../reducers/notificationReducer"
import { useEffect } from "react"

export const Anecdotes = () => {
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(initializeAnecdotes())
  }, [dispatch])

  const { anecdotes, filter, notification } = useSelector(state => state)

  const vote = id => {
    dispatch(castVoteToAnecdote(id))
    const votedAnecdote = anecdotes.find(anecdote => anecdote.id === id)
    dispatch(toggleNotification(`You voted ${votedAnecdote.content}`))
    setTimeout(() => {
      dispatch(toggleNotification(''))
    }, 3000)
  }
  
  // Exercise 6.9: Filter anecdotes
  let filteredAnecdotes = undefined
  if (filter && filter !== '') {
    filteredAnecdotes = anecdotes
      .filter(anecdote => anecdote.content.toLowerCase().includes(filter))
  }

  // Exercise 6.5: Sort anecdotes in descending order by number of votes
  // const sortedAnecdotes = (filteredAnecdotes || anecdotes)
  //   .sort((anecdoteA, anecdoteB) => anecdoteB.votes - anecdoteA.votes)

  return (
    <>
      <h2>Anecdotes</h2>
      {notification.show && <Notification />}
      {(filteredAnecdotes || anecdotes).map(anecdote => (
        <Anecdote 
          key={anecdote.id}
          anecdote={anecdote} 
          handleVote={() => vote(anecdote.id)}
          disabled={notification.show} 
        />
      ))}    
    </>    
  )
}