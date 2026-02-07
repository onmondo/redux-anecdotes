import { useDispatch } from "react-redux"
import { submitFilter } from "../reducers/filterReducer"

export const FilterAnecdoteForm = () => {
  const dispatch = useDispatch()

  const handleSubmitFilter = (event) => {
    event.preventDefault()
    const filter = event.target.filter.value
    event.target.filter.value = ''
    dispatch(submitFilter(filter))
  }
  
  return (
    <form onSubmit={handleSubmitFilter}>
      <input type="text" name="filter" />
    </form>    
  )
}