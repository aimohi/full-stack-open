const dummy = (blogs) => {
    return 1
}

const totalLikes = (blogs) => {
    return blogs.reduce((sum, blog) => sum + blog.likes, 0)
}

const favoriteBlog = (blogs) => {
    return blogs.reduce((favorite, blog) => {
        return (favorite.likes > blog.likes) ? favorite : blog
    }, { likes: -1 })
}

const mostBlogs = (blogs) => {
    const authorCount = {}
    blogs.forEach(blog => {
        authorCount[blog.author] = (authorCount[blog.author] || 0) + 1
    })
    let maxBlogs = 0
    let topAuthor = null
    for (const author in authorCount) {
        if (authorCount[author] > maxBlogs) {
            maxBlogs = authorCount[author]
            topAuthor = author
        }
    }
    return { author: topAuthor, blogs: maxBlogs }
}

const mostLikes = (blogs) => {
    const authorLikes = {}
    blogs.forEach(blog => {
        authorLikes[blog.author] = (authorLikes[blog.author] || 0) + blog.likes
    })
    let maxLikes = 0
    let topAuthor = null
    for (const author in authorLikes) {
        if (authorLikes[author] > maxLikes) {
            maxLikes = authorLikes[author]
            topAuthor = author
        }
    }
    return { author: topAuthor, likes: maxLikes }
}

module.exports = {
    dummy,
    totalLikes,
    favoriteBlog,
    mostBlogs,
    mostLikes
}