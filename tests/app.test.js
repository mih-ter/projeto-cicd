const request = require('supertest');
const app = require('../index');

test('GET /health deve retornar status ok', async () => {
  const res = await request(app).get('/health');
  expect(res.statusCode).toBe(200);
  expect(res.body).toEqual({ status: 'ok' });
});
