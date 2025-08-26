const express = require('express');
const cors = require('cors');
const app = express();
const parqueaderorutas = require('./vista/PooParqueaderoRutas');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/parqueaderos', parqueaderorutas);

app.listen(3000, () => {
  console.log('Servidor escuchando en http://localhost:3000');
});