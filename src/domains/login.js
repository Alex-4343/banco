const getConnection = require("../../bd_conection/bd");

class loginDomain {
  async register(data) {
    try {
      const connection = await getConnection;
      console.log("Registro de usuario en el dominio");
      const {
        Nombre,
        Apellido,
        IdTipoDocumento,
        Documento,
        Direccion,
        Telefono,
        IdCiudad,
        Clave
      } = data;

      // Validar tipo de documento
      const [tipoDocRows] = await connection.query(
        'SELECT 1 FROM tipoDocumento WHERE IdTipoDocumento = ?',
        [IdTipoDocumento]
      );

      if (tipoDocRows.length === 0) {
        return {
          flag: false,
          status: 400,
          message: "El tipo de documento no existe",
          data: null
        };
      }

      // Validar ciudad
      const [ciudadRows] = await connection.query(
        'SELECT 1 FROM ciudad WHERE IdCiudad = ?',
        [IdCiudad]
      );

      if (ciudadRows.length === 0) {
        return {
          flag: false,
          status: 400,
          message: "La ciudad especificada no existe",
          data: null
        };
      }

      // Por ahora usaremos un valor por defecto para IdCantidadHabitante
      const IdCantidadHabitante = 1; // Valor por defecto: 1-2 habitantes

      // Validar que existe el IdCantidadHabitante
      const [cantidadRows] = await connection.query(
        'SELECT 1 FROM cantidadHabitante WHERE IdCantidadHabitante = ?',
        [IdCantidadHabitante]
      );

      if (cantidadRows.length === 0) {
        return {
          flag: false,
          status: 400,
          message: "Error de configuración: No existen datos de cantidad de habitantes",
          data: null
        };
      }

      const sqlInsert = `
        INSERT INTO titular 
        (Nombre, Apellido, IdTipoDocumento, NumeroDocumento, IdCantidadHabitante)
        VALUES (?, ?, ?, ?, ?)
      `;

      const [result] = await connection.query(sqlInsert, [
        Nombre,
        Apellido,
        IdTipoDocumento,
        Documento,
        IdCantidadHabitante
      ]);

      if (!result || result.affectedRows === 0) {
        return {
          flag: false,
          status: 404,
          message: "No se pudo registrar el titular",
          data: null,
        };
      }

      return {
        flag: true,
        status: 200,
        message: "Titular registrado exitosamente",
        data: { insertId: result.insertId }
      };

    } catch (error) {
      console.error("Error en loginDomain.register:", error);
      return {
        flag: false,
        status: 500,
        message: "Error interno en el dominio: " + error.message,
        data: null,
      };
    }
  }
}

module.exports = loginDomain;