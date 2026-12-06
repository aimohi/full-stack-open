import styled from 'styled-components'

const NotificationContainer = styled.div`
    color: Brown;
    background: lightred;
    border-style: solid;
    border-radius: 5px;
    font-size: 20px;
    padding: 10px;
    margin-bottom: 10px;
        `

const Notification = ({ message }) => {
  /*const notificationStyle = {
    color: 'red',
    background: 'lightgrey',
    fontSize: 20,
    borderStyle: 'solid',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10
  }*/

  if (message === null) {
    return null
  }

  return (
    <NotificationContainer className="error">
      {message}
    </NotificationContainer>
  )
}

export default Notification