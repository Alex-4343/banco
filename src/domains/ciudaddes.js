
const connection = require("../../bd_conection/bd");

class CiudadesDomain {
  async register(data) {
    try {
      
    } catch (error) {
      console.error("Error en CiudadesDomain.register:", error);
      return {
        flag: false,
        status: 500,
        message: "Error interno en el dominio",
        data: null,
      };
    }
  }
}

module.exports = CiudadesDomain;
