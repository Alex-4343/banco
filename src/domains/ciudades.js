
const getConnection = require("../../bd_conection/bd");

class CiudadesDomain {
  // Obtener todas las ciudades
  async getAll() {
    try {
      const connection = await getConnection;
      const [rows] = await connection.query(
        'SELECT IdCiudad, Nombre FROM ciudad ORDER BY Nombre'
      );

      return {
        flag: true,
        status: 200,
        message: "Ciudades obtenidas exitosamente",
        data: rows
      };
    } catch (error) {
      console.error("Error en CiudadesDomain.getAll:", error);
      return {
        flag: false,
        status: 500,
        message: "Error interno del servidor",
        data: null
      };
    }
  }

  // Obtener una ciudad por ID
  async getById(idCiudad) {
    try {
      const connection = await getConnection;
      const [rows] = await connection.query(
        'SELECT IdCiudad, Nombre FROM ciudad WHERE IdCiudad = ?',
        [idCiudad]
      );

      if (rows.length === 0) {
        return {
          flag: false,
          status: 404,
          message: "Ciudad no encontrada",
          data: null
        };
      }

      return {
        flag: true,
        status: 200,
        message: "Ciudad encontrada",
        data: rows[0]
      };
    } catch (error) {
      console.error("Error en CiudadesDomain.getById:", error);
      return {
        flag: false,
        status: 500,
        message: "Error interno del servidor",
        data: null
      };
    }
  }

  // Crear una nueva ciudad
  async create(data) {
    try {
      const connection = await getConnection;
      const { Nombre } = data;

      // Validar que Nombre no sea null, undefined o vacío
      if (!Nombre || typeof Nombre !== 'string' || Nombre.trim() === '') {
        return {
          flag: false,
          status: 400,
          message: "El nombre de la ciudad es requerido y no puede estar vacío",
          data: null
        };
      } 

      // Validar que no exista una ciudad con el mismo nombre
      const [existingRows] = await connection.query(
        'SELECT 1 FROM ciudad WHERE LOWER(Nombre) = LOWER(?)',
        [Nombre.trim()]
      );

      if (existingRows.length > 0) {
        return {
          flag: false,
          status: 409,
          message: "Ya existe una ciudad con ese nombre",
          data: null
        };
      }

      // Insertar la nueva ciudad
      const [result] = await connection.query(
        'INSERT INTO ciudad (Nombre) VALUES (?)',
        [Nombre.trim()]
      );

      if (result.affectedRows === 0) {
        return {
          flag: false,
          status: 400,
          message: "No se pudo crear la ciudad",
          data: null
        };
      }

      return {
        flag: true,
        status: 201,
        message: "Ciudad creada exitosamente",
        data: {
          IdCiudad: result.insertId,
          Nombre: Nombre.trim()
        }
      };
    } catch (error) {
      console.error("Error en CiudadesDomain.create:", error);
      return {
        flag: false,
        status: 500,
        message: "Error interno del servidor",
        data: null
      };
    }
  }

  // Actualizar una ciudad
  async update(idCiudad, data) {
    try {
      const connection = await getConnection;
      const { Nombre } = data;

      // Validar que Nombre no sea null, undefined o vacío
      if (!Nombre || typeof Nombre !== 'string' || Nombre.trim() === '') {
        return {
          flag: false,
          status: 400,
          message: "El nombre de la ciudad es requerido y no puede estar vacío",
          data: null
        };
      }

      // Verificar que existe la ciudad
      const [existingRows] = await connection.query(
        'SELECT 1 FROM ciudad WHERE IdCiudad = ?',
        [idCiudad]
      );

      if (existingRows.length === 0) {
        return {
          flag: false,
          status: 404,
          message: "Ciudad no encontrada",
          data: null
        };
      }

      // Verificar que no exista otra ciudad con el mismo nombre
      const [duplicateRows] = await connection.query(
        'SELECT 1 FROM ciudad WHERE LOWER(Nombre) = LOWER(?) AND IdCiudad != ?',
        [Nombre.trim(), idCiudad]
      );

      if (duplicateRows.length > 0) {
        return {
          flag: false,
          status: 409,
          message: "Ya existe otra ciudad con ese nombre",
          data: null
        };
      }

      // Actualizar la ciudad
      const [result] = await connection.query(
        'UPDATE ciudad SET Nombre = ? WHERE IdCiudad = ?',
        [Nombre.trim(), idCiudad]
      );

      if (result.affectedRows === 0) {
        return {
          flag: false,
          status: 400,
          message: "No se pudo actualizar la ciudad",
          data: null
        };
      }

      return {
        flag: true,
        status: 200,
        message: "Ciudad actualizada exitosamente",
        data: {
          IdCiudad: idCiudad,
          Nombre: Nombre.trim()
        }
      };
    } catch (error) {
      console.error("Error en CiudadesDomain.update:", error);
      return {
        flag: false,
        status: 500,
        message: "Error interno del servidor",
        data: null
      };
    }
  }

  // Eliminar una ciudad
  async delete(idCiudad) {
    try {
      const connection = await getConnection;

      // Verificar que existe la ciudad
      const [existingRows] = await connection.query(
        'SELECT 1 FROM ciudad WHERE IdCiudad = ?',
        [idCiudad]
      );

      if (existingRows.length === 0) {
        return {
          flag: false,
          status: 404,
          message: "Ciudad no encontrada",
          data: null
        };
      }

      // Verificar que no esté siendo usada por alguna sucursal
      const [usedRows] = await connection.query(
        'SELECT 1 FROM sucursal WHERE IdCiudad = ? LIMIT 1',
        [idCiudad]
      );

      if (usedRows.length > 0) {
        return {
          flag: false,
          status: 409,
          message: "No se puede eliminar la ciudad porque está siendo utilizada por sucursales",
          data: null
        };
      }

      // Eliminar la ciudad
      const [result] = await connection.query(
        'DELETE FROM ciudad WHERE IdCiudad = ?',
        [idCiudad]
      );

      if (result.affectedRows === 0) {
        return {
          flag: false,
          status: 400,
          message: "No se pudo eliminar la ciudad",
          data: null
        };
      }

      return {
        flag: true,
        status: 200,
        message: "Ciudad eliminada exitosamente",
        data: null
      };
    } catch (error) {
      console.error("Error en CiudadesDomain.delete:", error);
      return {
        flag: false,
        status: 500,
        message: "Error interno del servidor",
        data: null
      };
    }
  }
}

module.exports = CiudadesDomain;
