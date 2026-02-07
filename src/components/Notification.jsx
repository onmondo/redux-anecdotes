import { useSelector } from "react-redux"

// Exercise 6.13: Create notifications upon voting
const Notification = () => {
  const style = {
    border: 'solid',
    padding: 10,
    borderWidth: 1,
    marginBottom: 10
  }

  const notification = useSelector(state => state.notification)
  return <div style={style}>{notification.message}</div>
}

export default Notification
