const Anecdote = ({ anecdote, handleVote, disabled }) => {
  return (
    <div key={anecdote.id}>
      <div>{anecdote.content}</div>
      <div>
        has {anecdote.votes}
        {disabled 
          ? <button onClick={handleVote} disabled>vote</button> 
          : <button onClick={handleVote}>vote</button>}
      </div>
    </div>
  )
}

export default Anecdote