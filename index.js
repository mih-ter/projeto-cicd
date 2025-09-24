const express = require('express');
const app = express();

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

module.exports = app;

if (require.main === module) {
  app.listen(3000, () => console.log('API rodando na porta 3000'));
}
