import { createSlice } from "@reduxjs/toolkit"
import anecdotesService from "../services/anecdotes"

// const anecdotesAtStart = [
//   'If it hurts, do it more often',
//   'Adding manpower to a late software project makes it later!',
//   'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
//   'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
//   'Premature optimization is the root of all evil.',
//   'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.'
// ]

// const getId = () => (100000 * Math.random()).toFixed(0)

// const asObject = anecdote => {
//   return {
//     content: anecdote,
//     id: getId(),
//     votes: 0
//   }
// }

// const initialState = anecdotesAtStart.map(asObject)

// function incrementVoteByAnecdote(state, payload) {
//   const targetAnecdote = state.find(anecdote => payload.id === anecdote.id)
//   console.log(payload.id)
//   targetAnecdote.votes += 1
//   return state.map(anecdote => payload.id !== anecdote.id ? anecdote : targetAnecdote)
// }

// export const createAnecdote = anecdote => {
//   return {
//     type: 'NEW_ANECDOTE',
//     payload: {
//       content: anecdote,
//       votes: 0
//     }
//   }
// }

// export const castAVote = id => {
//   return {
//     type: 'VOTE',
//     payload: {
//       id,
//     }
//   }
// }

// const reducer = (state = initialState, action) => {
//   // console.log('anecdote state: ', state)
//   // console.log('anecdote action', action)
//   switch (action.type) {
//     // Exercise 6.3: Add the handling of action type for voting
//     case 'VOTE':
//       return incrementVoteByAnecdote(state, action.payload)
//     // Exercise 6.4: Add the handling of action type for creating new anecdote
//     case 'NEW_ANECDOTE':
//       return state.concat({ id: getId(), ...action.payload })
//     default:
//       return state
//   }
// }

// Exercise 6.10: Create a slice for anecdotes
const anecdoteSlice = createSlice({
  name: 'anecdote',
  initialState: [],
  reducers: {
    castAVote(state, action) {
      const targetAnecdote = state.find(anecdote => action.payload === anecdote.id)
      targetAnecdote.votes += 1
      state.map(anecdote => action.payload !== anecdote.id ? anecdote : targetAnecdote)
    },
    createAnecdote(state, action) {
      state.push(action.payload)
    },
    // Exercise 6.14
    setAnecdotes(state, action) {
      return action.payload
    }
  }
})

// Exercise 6.16: Separate setAnecdotes for initialization
const { setAnecdotes, createAnecdote, castAVote } = anecdoteSlice.actions

export const initializeAnecdotes = () => {
  return async (dispatch) => {
    const anecdotes = await anecdotesService.getAll()
    dispatch(setAnecdotes(anecdotes))
  }
}

export const createNewAnecdote = (content) => {
  return async (dispatch) => {
    const anecdote = await anecdotesService.createAnecdote(content)
    dispatch(createAnecdote(anecdote))
  }
}

export const castVoteToAnecdote = (id) => {
  return async (dispatch) => {
    await anecdotesService.voteAnecdote(id)
    dispatch(castAVote(id))
  }
}

// Exercise 6.11: Clone existing actions from the slice
export default anecdoteSlice.reducer
