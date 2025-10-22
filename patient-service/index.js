const express = require('express');
const cors = require('cors');
const fs = require('fs');
const app = express();


const PORT = 3002;


app.use(cors());
app.use(express.json());

// ------------------------ PATIENTS ------------------------

let patients = [];
let id = 1;
const dataFile = './patients.json';

if (fs.existsSync(dataFile)) {
  const rawData = fs.readFileSync(dataFile);
  patients = JSON.parse(rawData);
  id = patients.length > 0 ? patients[patients.length - 1].id + 1 : 1;
}

function savePatients() {
  fs.writeFileSync(dataFile, JSON.stringify(patients, null, 2));
}

// ------------------------ LOGS ------------------------

const logFile = './logs.json';
let logs = [];

if (fs.existsSync(logFile)) {
  const rawLogData = fs.readFileSync(logFile);
  logs = JSON.parse(rawLogData);
}

function saveLogs() {
  fs.writeFileSync(logFile, JSON.stringify(logs, null, 2));
}

function createLog(action, details, user = "admin") {
  const normalizedUser = user.trim().toLowerCase();
  const log = {
    action,
    details,
    timestamp: new Date(),
    user: user.trim() 
  };
  logs.push(log);
  saveLogs();
}


// ------------------------ ROUTES PATIENT ------------------------

app.post('/patients', (req, res) => {
  const patient = { id: id++, ...req.body };
  patients.push(patient);
  savePatients();
  createLog("Ajout", `Patient ajouté : ${patient.nom}`, req.body.utilisateur || "admin");
  res.status(201).json(patient);
});

app.get('/patients', (req, res) => {
  res.json(patients);
});

app.delete('/patients/:id', (req, res) => {
  const patientId = parseInt(req.params.id);
  const patient = patients.find(p => p.id === patientId);
  if (patient) {
    patients = patients.filter(p => p.id !== patientId);
    savePatients();
    createLog("Suppression", `Patient supprimé : ${patient.nom}`, req.body.utilisateur || "admin");
    res.sendStatus(200);
  } else {
    res.sendStatus(404);
  }
});

app.put('/patients/:id', (req, res) => {
  const patientId = parseInt(req.params.id);
  const index = patients.findIndex(p => p.id === patientId);

  if (index !== -1) {
    patients[index] = { id: patientId, ...req.body };
    savePatients();
    createLog("Modification", `Patient modifié : ${req.body.nom}`, req.body.utilisateur || "admin");
    res.sendStatus(200);
  } else {
    res.sendStatus(404);
  }
});


// ------------------------ ROUTE LOGS ------------------------

app.get('/logs', (req, res) => {
  const userQuery = req.query.user;

  let filteredLogs = logs;

  if (userQuery) {
    const normalizedQuery = userQuery.trim().toLowerCase();
    filteredLogs = logs.filter(log => log.user?.trim().toLowerCase() === normalizedQuery);
  }

  res.json(filteredLogs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)));
});


// ------------------------ VIDER LE JOURNAL ------------------------

app.delete('/logs/vider', (req, res) => {
  logs = []; // on vide le tableau
  saveLogs(); // on sauvegarde le fichier vide
  createLog("Vidage", "Journal d’actions vidé manuellement", req.body.utilisateur || "admin");
  res.status(200).json({ message: 'Journal d’actions vidé avec succès.' });
});




// Nouvelle route pour le formulaire de contact
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;

  // Envoyer à l'email-service
  const response = await fetch('http://localhost:3004/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      to: 'elabubakr1161@gmail.com',  // Email où vous voulez recevoir les messages
      subject: `Nouveau message de ${name}: ${subject}`,
      html: `
        <p><strong>De:</strong> ${name} (${email})</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `
    })
  });

  const result = await response.json();
  res.json(result);
});

// Gardez le reste de votre configuration existante
//app.listen(3001, () => console.log('Patient service on port 3001'));



// ------------------------ Fonction de démarrage ------------------------

app.listen(PORT, () => {
  console.log(`✅ Patient-Service lancé sur http://localhost:${PORT}`);
});
