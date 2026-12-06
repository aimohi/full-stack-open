import { useState, useEffect } from 'react'
import Blog from './components/Blog'
import blogService from './services/blogs'
import loginService from './services/login'
import Notification from './components/Notification'
import Toggleable from './components/Toggleable'
import BlogForm from './components/BlogForm'
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom'
import BlogView from './components/BlogView'
import styled from 'styled-components'

const Button = styled.button`
        background: Brown;
        border: none;
        color: Bisque;
        padding: 10px 20px;
        text-align: center;
        text-decoration: none;
        display: inline-block;
        font-size: 16px;
        margin: 4px 2px;
        cursor: pointer;
        `

const Input = styled.input`
        padding: 10px;
        margin: 5px;
        border: 1px solid #ccc;
        border-radius: 4px;
        `

const Navigation = styled.div`
    background-color: Burlywood;
    padding: 10px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-family: Arial, sans-serif;
        `

const LinkButton = styled(Link)`
    border: none;
    color: Bisque;
    padding: 10px 20px;
    text-align: center;
    text-decoration: none;
    display: inline-block;
        `

const Header = styled.h2`
    color: Bisque;
        `

const NotificationContainer = styled.div`
    color: red;
    background: lightgrey;
    font-size: 20px;
    border-style: solid;
    border-radius: 5px;
    padding: 10px;
    margin-bottom: 10px;
        `

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(null)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
    const [errorMessage, setErrorMessage] = useState(null)
    const navigate = useNavigate()

  useEffect(() => {
    blogService.getAll().then(blogs =>
      setBlogs(blogs)
    )
  }, [])

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedUserJSON')
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON)
      setUser(user)
      blogService.setToken(user.token)
    }
  }
  , [])

  const handleLogin = async (event) => {
    event.preventDefault()
    try {
      const user = await loginService.login({
        username, password,
      })
      window.localStorage.setItem(
        'loggedUserJSON', JSON.stringify(user)
      )
        blogService.setToken(user.token)
        navigate('/')
      setUser(user)
      setUsername('')
      setPassword('')
      setErrorMessage('Logged in')
      setTimeout(() => {
        setErrorMessage(null)
      }, 5000)
    }
    catch {
      setErrorMessage('Wrong credentials')
      setTimeout(() => {
        setErrorMessage(null)
      }, 5000)
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedUserJSON')
    setUser(null)
    blogService.setToken(null)
    setErrorMessage('Logged out')
    setTimeout(() => {
      setErrorMessage(null)
    }, 5000)
  }

  const addBlog = (blogObject) => {
      blogService
          .create(blogObject)
          .then(() => {
              blogService.getAll().then(blogs => setBlogs(blogs))
              setErrorMessage(`A new blog ${blogObject.title} by ${blogObject.author} added`)
              setTimeout(() => {
                  setErrorMessage(null)
              }, 5000)
      })
  }

  const loginForm = () => (
    <div>
      <form onSubmit={handleLogin}>
        <div>
          <label>
            <Input
              type="text"
              value={username}
                          onChange={({ target }) => setUsername(target.value)}
                          placeholder="username"
            />
          </label>
        </div>
        <div>
          <label>
            <Input
              type="password"
              value={password}
                          onChange={({ target }) => setPassword(target.value)}
                          placeholder="password"
            />
          </label>
        </div>
        <Button type="submit">login</Button>
      </form>
    </div>
  )


    const padding = {
        padding: 5
    }

    return (
        <div>
            <Navigation>
                <div>
                    <Header>
                        Blog App
                    </Header>
                </div>
                <div>
            <LinkButton style={padding} to="/">blogs</LinkButton>
            {user === null ? null : <LinkButton style={padding} to="/create">create new blog</LinkButton>}
                    {user === null ? <LinkButton style={padding} to="/login">login</LinkButton> : <Button onClick={handleLogout}>logout</Button>}
                </div>
            </Navigation>
            <Notification message={errorMessage} />
            {user === null ? null : user.name}

            <Routes>
                <Route
                    path="/"
                    element={
                        <>
                            <h2>blogs</h2>
                            {blogs.sort((a, b) => b.likes - a.likes).map(blog =>
                                <Blog key={blog.id} blog={blog} />
                            )}
                        </>
                    }
                />
                <Route
                    path="/login"
                    element={
                        <>
                            <h2>Log in to application</h2>
                            {loginForm()}
                        </>
                        }
                />
                <Route
                    path="/blogs/:id"
                    element={<BlogView />}
                />
                <Route
                    path="/create"
                    element={
                        <>
                           <BlogForm createBlog={addBlog} />
                        </>
                    }
                />
            </Routes>
        </div>
  )
}

export default App