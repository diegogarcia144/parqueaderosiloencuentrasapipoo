const parqueaderoService = require('../modelo/ParqueaderoPooModelo');

class ParqueaderoPooControlador {
    obtenerParqueaderos(req, res) {
        const parqueaderos = parqueaderoService.getAllParqueaderos();
        res.json(parqueaderos);
    }

    obtenerParqueaderoPorId(req, res) {
    const { id } = req.params;
    const parqueadero = parqueaderoService.getParqueaderoById(id);
    if (!parqueadero) {
        return res.status(404).json({ error: 'Parqueadero no encontrado' });
    }
    res.json(parqueadero);
}

    obtenerParqueaderoPorPlaca(req, res) {
        const { placa } = req.params;
        const parqueadero = parqueaderoService.getParqueaderoByPlaca(placa);
        if (!parqueadero) {
            return res.status(404).json({ error: 'Parqueadero no encontrado' });
        }
        res.json(parqueadero);
    }

    obtenerParqueaderoPorNombres(req, res) {
        const { nombres } = req.params;
        const parqueadero = parqueaderoService.getParqueaderoByNombres(nombres);
        if (!parqueadero) {
            return res.status(404).json({ error: 'Parqueadero no encontrado' });
        }
        res.json(parqueadero);
    }

    obtenerParqueaderoPorApto(req, res) {
        const { apto } = req.params;
        const parqueadero = parqueaderoService.getParqueaderoByApto(apto);
        if (!parqueadero) {
            return res.status(404).json({ error: 'Parqueadero no encontrado' });
        }
        res.json(parqueadero);
    }


    crearParqueadero(req, res) {
        const { t1 :idParqueo, t2 :placa, t3 :nombresPropietario,t4 :apartamento, t5 : celdaparqueo } = req.body;

        if (parqueaderoService.getParqueaderoById(idParqueo)) {
            return res.status(400).json({ error: 'El parqueadero ya existe'});
        }

        const nuevo = {
            idParqueo,
            placa,
            nombresPropietario,
            apartamento,
            celdaparqueo
        };

        const parqueaderoCreado = parqueaderoService.addParqueadero(nuevo);
        res.status(201).json(parqueaderoCreado);
    }

    actualizarParqueadero(req, res) {
        const id = req.params.id;
        const data = req.body;
        
        const actualizado = parqueaderoService.updateParqueadero(id, data);
        if (!actualizado) {
            return res.status(404).json({ error: 'Parqueadero no encontrado' });
        }
        
        res.json(actualizado);
    }

    eliminarParqueadero(req, res) {
        const id = req.params.id;
        const eliminado = parqueaderoService.deleteParqueadero(id);

        if (!eliminado) {
            return res.status(404).json({ error: 'Parqueadero no encontrado' });
        }
    
        res.json({ mensaje: 'Parqueadero eliminado', parqueaderos: eliminado });
    }
}

module.exports = new ParqueaderoPooControlador();