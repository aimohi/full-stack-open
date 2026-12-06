import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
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

const BlogForm = ({ createBlog }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
    const [url, setUrl] = useState('')
    const navigate = useNavigate()

  const addBlog = (event) => {
    event.preventDefault()
    createBlog({
      title,
      author,
      url
    })
      navigate('/')
    setTitle('')
    setAuthor('')
    setUrl('')
  }

  return (
    <div>
      <h2>create new</h2>
      <form onSubmit={addBlog}>
        <div>
          <label>
            <Input
              value={title}
              onChange={event => setTitle(event.target.value)}
              placeholder="title"
              type="text"
              name="title"
            />
          </label>
        </div>
        <div>
          <label>
            <Input
              value={author}
              onChange={event => setAuthor(event.target.value)}
              placeholder="author"
              type="text"
              name="author"
            />
          </label>
        </div>
        <div>
          <label>
            <Input
              value={url}
              onChange={event => setUrl(event.target.value)}
              placeholder="url"
              type="text"
              name="url"
            />
          </label>
        </div>
        <Button type="submit">create</Button>
      </form>
    </div>
  )
}

export default BlogForm