import request from 'supertest'
import app from '../src/app'

describe('POST /api/auth/register', () => {
  it('creates a new user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Test User',
        email: 'test-user@example.com',
        password: 'secret-pass',
      })

    expect(res.status).toBe(201)
    expect(res.body.email).toBe('test-user@example.com')
  })

  it('rejects duplicate emails', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Test User',
        email: 'test-user@example.com',
        password: 'secret-pass',
      })

    expect(res.status).toBe(400)
  })
})
