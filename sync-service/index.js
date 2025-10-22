const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3003;

let patientsSynchronises = []; // Mémoire temporaire

// Endpoint pour synchroniser un patient
app.post('/sync', (req, res) => {
  const patient = req.body;
  console.log('🔄 Synchronisation reçue :', patient);

  // Ajouter le patient au tableau
  patientsSynchronises.push(patient);

  res.status(200).json({ message: 'Patient synchronisé', patient });
});

// Endpoint pour obtenir tous les patients synchronisés
app.get('/sync-patients', (req, res) => {
  res.status(200).json(patientsSynchronises);
});

app.listen(PORT, () => {
  console.log(`✅ Sync-Service lancé sur http://localhost:${PORT}`);
});
