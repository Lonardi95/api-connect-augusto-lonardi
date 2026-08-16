const express = require('express');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Carrega as rotas da API
app.use(userRoutes);

app.get('/', (req, res) => {
  return res.status(200).json({
    status: 'success',
    message: 'API Connect rodando com sucesso!'
  });
});

app.listen(PORT, () => {
  console.log(`[SERVER] Servidor rodando com sucesso na porta ${PORT}`);
  console.log(`[SERVER] Acesse: http://localhost:${PORT}`);
});