let users = [
  {
    id: 1,
    nome: "Augusto Lonardi",
    email: "augusto.lonardi@email.com",
    ativo: true,
    criadoEm: "2026-08-16T10:00:00.000Z"
  },
  {
    id: 2,
    nome: "Ana Silva",
    email: "ana.silva@email.com",
    ativo: true,
    criadoEm: "2026-08-16T10:05:00.000Z"
  }
];

let currentId = users.length > 0 ? Math.max(...users.map(u => u.id)) : 0;

const generateNextId = () => {
  currentId += 1;
  return currentId;
};

module.exports = {
  users,
  generateNextId
};