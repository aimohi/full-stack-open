const { test, expect, beforeEach, describe } = require('@playwright/test')
const { loginWith, createBlog, createBlogNoButton } = require('./helper')

describe('Blog app', () => {
    beforeEach(async ({ page, request }) => {
        await request.post('http://localhost:3003/api/testing/reset')
        await request.post('http://localhost:3003/api/users', {
            data: {
                name: 'Matti Luukkainen',
                username: 'mluukkai',
                password: 'salainen'
            }
        })

        await page.goto('http://localhost:5173')
    })

    test('Login form is shown', async ({ page }) => {
        const locator = page.getByText('log in to application')
        await expect(locator).toBeVisible()
        const usernameInput = page.getByLabel('username')
        await expect(usernameInput).toBeVisible()
        const passwordInput = page.getByLabel('password')
        await expect(passwordInput).toBeVisible()

    })

    describe('Login', () => {
        test('succeeds with correct credentials', async ({ page }) => {
            await loginWith(page, 'mluukkai', 'salainen')
            const locator = page.getByText('Matti Luukkainen logged in')
            await expect(locator).toBeVisible()
        })
        test('fails with wrong credentials', async ({ page }) => {
            await loginWith(page, 'mluukkai', 'wrong')
            const errorMessage = page.getByText('Wrong credentials')
            await expect(errorMessage).toBeVisible()
            await expect(errorMessage).toHaveCSS('color', 'rgb(255, 0, 0)')
            await expect(errorMessage).toHaveCSS('border-style', 'solid')
        })
    })

    describe('When logged in', () => {
        beforeEach(async ({ page }) => {
            await loginWith(page, 'mluukkai', 'salainen')
        })
        test('a new blog can be created', async ({ page }) => {
            await createBlog(page, 'a blog created by playwright', 'playwright', 'https://playwright.dev')
            const locator = page.getByText('a blog created by playwright playwright')
            await expect(locator).toBeVisible()
        })

        test('a blog can be liked', async ({ page }) => {
            await createBlog(page, 'a blog created by playwright', 'playwright', 'https://playwright.dev')
            await page.getByRole('button', { name: 'view' }).click()
            await page.getByRole('button', { name: 'like' }).click()
            const likes = page.getByText('likes 1')
            await expect(likes).toBeVisible()
        })

        test('a blog can be deleted', async ({ page }) => {
            await createBlog(page, 'a blog created by playwright', 'playwright', 'https://playwright.dev')
            await expect(page.getByText('a blog created by playwright playwright')).toBeVisible()
            await page.getByRole('button', { name: 'view' }).click()
            await expect(page.getByRole('button', { name: 'remove' })).toBeVisible()

            page.on('dialog', dialog => dialog.accept())
            await page.getByRole('button', { name: 'remove' }).click()

            const locator = page.getByText('a blog created by playwright playwright')
            await expect(locator).not.toBeVisible()
        })

        test('only the user who created a blog can see the delete button', async ({ page, request }) => {
            await createBlog(page, 'a blog created by playwright', 'playwright', 'https://playwright.dev')
            await expect(page.getByText('a blog created by playwright playwright')).toBeVisible()
            await page.getByRole('button', { name: 'view' }).click()
            await expect(page.getByRole('button', { name: 'remove' })).toBeVisible()

            await page.getByRole('button', { name: 'logout' }).click()
            await expect(page.getByText('log in to application')).toBeVisible()

            await request.post('http://localhost:3003/api/users', {
                data: {
                    name: 'test 2',
                    username: 'test2',
                    password: 'password'
                }
            })

            await loginWith(page, 'test2', 'password')
            await expect(page.getByText('test 2 logged in')).toBeVisible()

            await page.getByRole('button', { name: 'view' }).click()
            const removeButton = page.getByRole('button', { name: 'remove' })
            await expect(removeButton).not.toBeVisible()
        })

        test('blogs are ordered according to likes', async ({ page }) => {
            await createBlog(page, 'first blog', 'author1', 'https://example.com/1')
            await expect(page.getByText('first blog author1')).toBeVisible()
            await createBlogNoButton(page, 'second blog', 'author2', 'https://example.com/2')
            await expect(page.getByText('second blog author2')).toBeVisible()
            await createBlogNoButton(page, 'third blog', 'author3', 'https://example.com/3')
            await expect(page.getByText('third blog author3')).toBeVisible()

            await page.getByRole('button', { name: 'view' }).first().click()
            await page.getByRole('button', { name: 'like' }).first().click()

            await page.getByRole('button', { name: 'view' }).nth(1).click()
            await page.getByRole('button', { name: 'like' }).nth(1).click()
            await page.getByRole('button', { name: 'like' }).nth(1).click()

            const blogs = await page.locator('div').filter({ hasText: 'likes' }).all()

            const likes = await Promise.all(blogs.map(async (blog) => {
                const text = await blog.textContent()
                const match = text.match(/likes (\d+)/)
                return match ? parseInt(match[1]) : 0
            }))

            const sortedLikes = [...likes].sort((a, b) => b - a)
            expect(likes).toEqual(sortedLikes)
        })
    })
})