const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// Ruta principal
app.get('/', (req, res) => {
  res.send('¡Hola, mundo! Esta es mi API sencilla.');
});

// Ejemplo de ruta de API
app.get('/api/saludo', (req, res) => {
  res.json({ mensaje: 'Hola desde la API!' });
});

// Arrancamos el servidor
app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});

