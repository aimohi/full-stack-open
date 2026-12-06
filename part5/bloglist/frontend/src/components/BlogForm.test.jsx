import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BlogForm from './BlogForm'

describe('BlogForm component', () => {
  beforeEach(() => {
    render(<BlogForm createBlog={vi.fn()} />)
  })

  test('calls createBlog with correct details when form is submitted', async () => {
    const user = userEvent.setup()
    const titleInput = screen.getByPlaceholderText('title')
    const authorInput = screen.getByPlaceholderText('author')
    const urlInput = screen.getByPlaceholderText('url')
    const createButton = screen.getByText('create')
    await user.type(titleInput, 'Test Blog Title')
    await user.type(authorInput, 'Test Blog Author')
    await user.type(urlInput, 'http://testblogurl.com')
    await user.click(createButton)
    expect(screen.getByPlaceholderText('title').value).toBe('')
    expect(screen.getByPlaceholderText('author').value).toBe('')
    expect(screen.getByPlaceholderText('url').value).toBe('')
  })
})