
const connection = require("../../bd_conection/bd");

class loginDomain {
  async register(data) {
    try {
      console.log("Registro de usuario en el dominio");
      const {
        Nombre,
        IdTipoDocumento,
        Documento,
        Direccion,
        Telefono,
        IdCiudad,
        Clave
      } = data;

      const sqlInsert = `
        INSERT INTO cuentahabiente
        (nombre, id_tipo_documento, documento, direccion, telefono, id_ciudad, clave)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `;

      const [result] = await connection.query(sqlInsert, [
        Nombre,
        IdTipoDocumento,
        Documento,
        Direccion,
        Telefono,
        IdCiudad,
        Clave
      ]);

      if (!result || result.affectedRows === 0) {
        return {
          flag: false,
          status: 404,
          message: "No se pudo registrar el usuario",
          data: null,
        };
      }

      return {
        flag: true,
        status: 200,
        message: "Usuario registrado exitosamente",
        data: { insertId: result.insertId }
      };
    } catch (error) {
      console.error("Error en loginDomain.register:", error);
      return {
        flag: false,
        status: 500,
        message: "Error interno en el dominio",
        data: null,
      };
    }
  }
}

module.exports = loginDomain;
