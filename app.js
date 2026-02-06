// 1. Importar Express
const express = require('express');

// 2. Crear la instancia de la aplicación
const app = express();

// 3. Definir el puerto
const PORT = 3000;

// 4. Definir la ruta raíz (GET /)
app.get('/', (req, res) => {
    res.send('¡Hola Mundo con Express! lala🚀');
});

// 5. Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor Express funcionando en http://localhost:${PORT}`);
    console.log('Nodemon está vigilando tus cambios...');
});