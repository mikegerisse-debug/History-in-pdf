const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Configurer Multer pour stocker les fichiers dans /uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });

app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));

// Endpoint pour uploader les fichiers PDF
app.post('/upload', upload.single('pdf'), (req, res) => {
  res.redirect('/');
});

// Endpoint pour lister tous les PDF
app.get('/pdfs', (req, res) => {
  fs.readdir('uploads/', (err, files) => {
    if (err) return res.status(500).send('Erreur serveur');
    const pdfs = files.filter(f => f.endsWith('.pdf'));
    res.json(pdfs);
  });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
