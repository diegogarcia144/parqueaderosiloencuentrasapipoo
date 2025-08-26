const express = require('express');
const router = express.Router();
const parqueaderocontrolador = require('../controlador/ParqueaderoPooControlador');

router.get('/', parqueaderocontrolador.obtenerParqueaderos);
router.get('/id/:id', parqueaderocontrolador.obtenerParqueaderoPorId);
router.get('/placa/:placa', parqueaderocontrolador.obtenerParqueaderoPorPlaca);
router.get('/nombres/:nombres', parqueaderocontrolador.obtenerParqueaderoPorNombres);
router.get('/apartamento/:apto', parqueaderocontrolador.obtenerParqueaderoPorApto);
router.post('/guardar', parqueaderocontrolador.crearParqueadero);
router.put('/:id', parqueaderocontrolador.actualizarParqueadero);
router.delete('/:id', parqueaderocontrolador.eliminarParqueadero);

module.exports = router;