// ...existing code...
const express = require('express');
const app = express();
const port = 3000;
// Ajusta a './bd_conection/bd' si tu carpeta realmente no tiene la segunda 'n'

const path = require('path');
app.use(express.json());

// importar dominio y controlador
const LoginDomain = require('./src/domains/login');
const CiudadesDomain = require('./src/domains/ciudades'); // corregido: "ciudades"

// importar controladores (ajusta si exportan named exports)
const { LoginController } = require('./src/routes/loginController');
const CiudadesControllerClass = require('./src/routes/ciudadesController');
const TipoDocumentoControllerClass = require('./src/routes/tipoDocumentoController');

// instancias de dominio
const loginDomain = new LoginDomain();

// instancias de controlador
const loginController = new LoginController(loginDomain);
const ciudadesController = new CiudadesControllerClass();
const tipoDocumentoController = new TipoDocumentoControllerClass();

// rutas
app.use('/api', loginController.router);
app.use('/api', ciudadesController.getRoutes());
app.use('/api', tipoDocumentoController.getRoutes());



app.post('/pruebaIngreso', (req, res) => {
  res.send('Hello World!');
  console.log('Entro correctamente');
});



app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/`);
});
// ...existing code...