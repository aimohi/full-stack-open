import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import blogService from '../services/blogs'
import styled from 'styled-components'

const Button = styled.button`
        background: Bisque;
        border: none;
        color: Brown;
        padding: 5px 10px;
        text-align: center;
        text-decoration: none;
        display: inline-block;
        font-size: 16px;
        margin: 4px 2px;
        cursor: pointer;
        `

const RemoveButton = styled.button`
        background: Brown;
        border: none;
        color: Bisque;
        padding: 5px 10px;
        text-align: center;
        text-decoration: none;
        display: inline-block;
        font-size: 16px;
        margin: 4px 2px;
        cursor: pointer;
        `

const BlogContainer = styled.div`
        padding: 10px;
        margin-bottom: 10px;
        border: 1px solid #ccc;
        border-radius: 5px;
        font-family: Arial, sans-serif;
        `

const AuthorStyle = styled.div`
        font-style: italic;
        `

const BlogView = () => {
    const { id } = useParams()
    const [blog, setBlog] = useState(null)
    const [likes, setLikes] = useState(0)
    const navigate = useNavigate()

    useEffect(() => {
        const fetchBlog = async () => {
            const fetchedBlog = await blogService.getById(id)
            setBlog(fetchedBlog)
            setLikes(fetchedBlog.likes)
        }
        fetchBlog()
    }, [id])

    if (!blog) {
        return <div>Loading...</div>
    }

    const user = JSON.parse(window.localStorage.getItem('loggedUserJSON'))
    const isUser = user && blog.user && user.username === blog.user.username

    const sendLike = async () => {
        const updatedBlog = {
            ...blog,
            likes: blog.likes + 1
        }
        await blogService.update(blog.id, updatedBlog)
        setLikes(updatedBlog.likes)
        setBlog(updatedBlog)
    }

    const handleRemove = async () => {
        if (window.confirm(`Remove blog ${blog.title} by ${blog.author}?`)) {
            await blogService.remove(blog.id)
            navigate('/')
        }
    }

    return (
        <BlogContainer>
            <h2>{blog.title}</h2>
            <AuthorStyle>by {blog.author}</AuthorStyle>
            <div>{blog.url}</div>
            <div>
                Likes {likes}
                {user && (
                    <Button onClick={sendLike}>Like</Button>
                )}
            </div>
            <div>{blog.user?.name}</div>
            {isUser && (
                <RemoveButton onClick={handleRemove}>remove</RemoveButton>
            )}
        </BlogContainer>
    )
}

export default BlogView