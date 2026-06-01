import request from 'supertest'
import app from '../src/app'

describe('GET /api/users', () => {
  it('does not leak password hashes', async () => {
    const login = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'test-user@example.com',
        password: 'secret-pass',
      })

    const token = login.body.token

    const res = await request(app)
      .get('/api/users')
      .set('Authorization', `Bearer ${token}`)

    expect(res.status).toBe(200)
    expect(res.body[0].password).toBeUndefined()
  })
})
