const { users, generateNextId } = require('../data/usersData');

const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const getAllUsers = (req, res) => {
  return res.status(200).json({
    status: 'success',
    results: users.length,
    data: users
  });
};

const getUserById = (req, res) => {
  const userId = parseInt(req.params.id, 10);

  if (isNaN(userId)) {
    return res.status(400).json({
      status: 'error',
      code: 400,
      error: { message: 'O parâmetro ID deve ser um número inteiro válido.' }
    });
  }

  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(404).json({
      status: 'fail',
      message: `Usuário com o ID ${userId} não foi encontrado.`
    });
  }

  return res.status(200).json({
    status: 'success',
    data: user
  });
};

const createUser = (req, res) => {
  const { nome, email } = req.body;

  if (!nome || typeof nome !== 'string' || nome.trim() === '') {
    return res.status(400).json({
      status: 'error',
      code: 400,
      error: { message: 'O campo "nome" é obrigatório e deve ser um texto válido.', field: 'nome' }
    });
  }

  if (!email || typeof email !== 'string' || email.trim() === '') {
    return res.status(400).json({
      status: 'error',
      code: 400,
      error: { message: 'O campo "email" é obrigatório.', field: 'email' }
    });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({
      status: 'error',
      code: 400,
      error: { message: 'O e-mail fornecido possui um formato inválido.', field: 'email' }
    });
  }

  const newUser = {
    id: generateNextId(),
    nome: nome.trim(),
    email: email.trim().toLowerCase(),
    ativo: true,
    criadoEm: new Date().toISOString()
  };

  users.push(newUser);

  return res.status(201).json({
    status: 'success',
    code: 201,
    data: newUser
  });
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser
};