class ParqueaderoPooModelo {
    constructor() {
        if (!ParqueaderoPooModelo.instance) {
            this.parqueaderos = [];
            ParqueaderoPooModelo.instance = this;
        }
        return ParqueaderoPooModelo.instance
    }

    getAllParqueaderos() {
        return this.parqueaderos;
    }

    getParqueaderoById(idParqueo) {
        return this.parqueaderos.find(p => p.idParqueo === idParqueo);
    }

    getParqueaderoByPlaca(placa) {
        return this.parqueaderos.find(p => p.placa === placa);
    }

    getParqueaderoByNombres(nombresPropietario) {
        return this.parqueaderos.find(p => p.nombresPropietario === nombresPropietario);
    }

    getParqueaderoByApto(apartamento) {
        return this.parqueaderos.find(p => p.apartamento === apartamento);
    }

    addParqueadero(parqueadero) {
        this.parqueaderos.push(parqueadero);
        return parqueadero;
    }

    updateParqueadero(idParqueo, data) {
        const index = this.parqueaderos.findIndex(p => p.idParqueo === idParqueo);
        if (index === -1) return null;

        this.parqueaderos[index] = { ...this.parqueaderos[index], ...data };
        return this.parqueaderos[index];
    }

    deleteParqueadero(idParqueo) {
        const index = this.parqueaderos.findIndex(p => p.idParqueo === idParqueo);
        if (index === -1) return null;

        const eliminado = this.parqueaderos.splice(index , 1);
        return eliminado[0];
    }
}


const instance = new ParqueaderoPooModelo();
Object.freeze(instance); 

module.exports = instance;