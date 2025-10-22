const express = require('express');
const app = express();
const port = 3001;
app.use(express.json());

// Liste simulée des utilisateurs avec rôles
const users = [
  { id: 1, username: 'medecin1', role: 'medecin' },
  { id: 2, username: 'infirmier1', role: 'infirmier' },
  { id: 3, username: 'admin1', role: 'admin' }
];

// Route de connexion
app.post('/login', (req, res) => {
  const { username } = req.body;
  const user = users.find(u => u.username === username);
  if (user) {
    res.json(user);
  } else {
    res.status(401).json({ message: 'Utilisateur non trouvé' });
  }
});

app.listen(port, () => {
  console.log(`✅ Auth-Service lancé sur http://localhost:${port}`);
});
