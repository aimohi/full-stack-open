import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from './Blog'
import BlogView from './BlogView'

vi.mock('../services/blogs', () => ({
  default: {
    update: vi.fn().mockResolvedValue({}),
    remove: vi.fn().mockResolvedValue({}),
    setToken: vi.fn(),
    getAll: vi.fn(),
    create: vi.fn()
  }
}))
import blogService from '../services/blogs'

describe('Blog component', () => {
  beforeEach(() => {
    render(<Blog blog={{ title: 'Test Blog', author: 'Test Author', url: 'http://testurl.com', likes: 0, user: { username: 'testuser', name: 'test user' } }} />)
  })

    test('renders blog but no buttons', () => {
        expect(screen.getByText('Test Blog Test Author')).toBeInTheDocument()
        expect(screen.queryByText('view')).not.toBeInTheDocument()
    }

  /*test('renders title and author', () => {
    expect(screen.getByText('Test Blog Test Author')).toBeInTheDocument()
  })

  test('does not render url and likes by default', () => {
    expect(screen.queryByText('http://testurl.com')).not.toBeInTheDocument()
    expect(screen.queryByText('Likes 0')).not.toBeInTheDocument()
  })

  test('renders url, likes and user when view button is clicked', async () => {
    const user = userEvent.setup()
    const viewButton = screen.getByText('view')
    await user.click(viewButton)
    expect(screen.getByText('http://testurl.com')).toBeInTheDocument()
    expect(screen.getByText('Likes 0')).toBeInTheDocument()
    expect(screen.getByText('test user')).toBeInTheDocument()
  })

  test('like button calls event handler twice when clicked twice', async () => {
    const user = userEvent.setup()
    const viewButton = screen.getByText('view')
    await user.click(viewButton)
    const likeButton = screen.getByText('like')
    await user.click(likeButton)
    await user.click(likeButton)
    expect(blogService.update).toHaveBeenCalledTimes(2)
  })*/
})