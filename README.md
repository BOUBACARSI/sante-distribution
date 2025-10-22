# 🩺 Système de Distribution de Santé

## 📖 Description
Application web destinée à optimiser la répartition des ressources médicales et la gestion des approvisionnements dans les centres de santé.  
Elle facilite le partage des patients entres les unités médicales via des fichiers JSON partageables, la distribution équitable des médicaments et le suivi des besoins sanitaires.  

## 🚀 Technologies utilisées
- **HTML5 / CSS3**
- **Bootstrap**
- **JavaScript**
- **Node.js**
- **JSON** (stockage local)

## 📊 Avancement du projet
**Progression : 85%**

## 🧩 Fonctionnalités prévues
- Gestion des ressources médicales (médicaments, équipements)
- Suivi des patients (Diagnostique)
- Suivi des audits (Ajout, Modification, Suppression par l'admin et les medecins
- Partage des partients entre les unités médicales (Hostipaux, Cliniques et Centres de Santé) à travers un fichier JSON
- Enrégistrement d'un patient à travers un fichier
- Interface simple et responsive
- Synchronisation des patients
- Sauvegarde locale des données avec JSON
- Contact pour plus d'informations


## ⚙️ Installation
1. Clonez le dépôt :
   ```bash
   git clone https://github.com/ton-nom-utilisateur/sante-distribution.git
   
2.Accédez au dossier du projet :
   cd sante-distribution
3. Installez les dépendances :
   npm install
4.Démarrez les serveurs :
  Pour le patient : accéder au dossier : cd patient-service 
    npx nodemon index.js
    
  Pour l'authentification : accéder au dossier : cd auth-service 
    npx nodemon index.js
    
  Pour la synchronisation : accéder au dossier : cd syc-service 
    npx nodemon index.js
    
  Pour l'envoi de mail : accéder au dossier : cd email-service 
    npx nodemon index.js

Plus d'infos : elabubakr1161@gmail.Com 


