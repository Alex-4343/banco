const getConnection = require("../../bd_conection/bd");

class tipoDocumentoDomain {
  // Obtener todos los tipos de documentos
  async getAll() {
    try {
      const connection = await getConnection;
      const [rows] = await connection.query(
        'SELECT IdTipoDocumento, Descripcion FROM tipoDocumento ORDER BY IdTipoDocumento'
      );

      return {
        flag: true,
        status: 200,
        message: "Tipos de documentos obtenidos exitosamente",
        data: rows
      };
    } catch (error) {
      console.error("Error en tipoDocumentoDomain.getAll:", error);
      return {
        flag: false,
        status: 500,
        message: "Error interno del servidor",
        data: null
      };
    }
  }

  // Obtener un tipo de documento por ID
  async getById(idTipoDocumento) {
    try {
      const connection = await getConnection;
      const [rows] = await connection.query(
        'SELECT IdTipoDocumento, Descripcion FROM tipoDocumento WHERE IdTipoDocumento = ?',
        [idTipoDocumento]
      );

      if (rows.length === 0) {
        return {
          flag: false,
          status: 404,
          message: "Tipo de documento no encontrado",
          data: null
        };
      }

      return {
        flag: true,
        status: 200,
        message: "Tipo de documento encontrado",
        data: rows[0]
      };
    } catch (error) {
      console.error("Error en tipoDocumentoDomain.getById:", error);
      return {
        flag: false,
        status: 500,
        message: "Error interno del servidor",
        data: null
      };
    }
  }

  // Crear un nuevo tipo de documento
  async create(data) {
    try {
      const connection = await getConnection;
      const { Descripcion } = data;
      console.log('+++++++++++++++++', data);
      console.log('+++++++++++++++++');

      // Validar que Descripcion no sea null, undefined o vacía
      if (!Descripcion || typeof Descripcion !== 'string' || Descripcion.trim() === '') {
        return {
          flag: false,
          status: 400,
          message: "La descripción es requerida y no puede estar vacía",
          data: null
        };
      }

      // Insertar el nuevo tipo de documento
      const [result] = await connection.query(
        'INSERT INTO tipoDocumento (Descripcion) VALUES (?)',
        [Descripcion.trim()]
      );
      console.log('result:', result);
      if (result.affectedRows === 0) {
        return {
          flag: false,
          status: 400,
          message: "No se pudo crear el tipo de documento",
          data: null
        };
      }

      return {
        flag: true,
        status: 201,
        message: "Tipo de documento creado exitosamente",
        data: {
          IdTipoDocumento: result.insertId,
          Descripcion: Descripcion
        }
      };
    } catch (error) {
      console.error("Error en tipoDocumentoDomain.create:", error);
      return {
        flag: false,
        status: 500,
        message: "Error interno del servidor",
        data: null
      };
    }
  }

  // Actualizar un tipo de documento
  async update(idTipoDocumento, data) {
    try {
      const connection = await getConnection;
      const { Descripcion } = data;

      // Validar que Descripcion no sea null, undefined o vacía
      if (!Descripcion || typeof Descripcion !== 'string' || Descripcion.trim() === '') {
        return {
          flag: false,
          status: 400,
          message: "La descripción es requerida y no puede estar vacía",
          data: null
        };
      }

      // Verificar que existe el tipo de documento
      const [existingRows] = await connection.query(
        'SELECT 1 FROM tipoDocumento WHERE IdTipoDocumento = ?',
        [idTipoDocumento]
      );

      if (existingRows.length === 0) {
        return {
          flag: false,
          status: 404,
          message: "Tipo de documento no encontrado",
          data: null
        };
      }

      // Actualizar el tipo de documento
      const [result] = await connection.query(
        'UPDATE tipoDocumento SET Descripcion = ? WHERE IdTipoDocumento = ?',
        [Descripcion.trim(), idTipoDocumento]
      );

      if (result.affectedRows === 0) {
        return {
          flag: false,
          status: 400,
          message: "No se pudo actualizar el tipo de documento",
          data: null
        };
      }

      return {
        flag: true,
        status: 200,
        message: "Tipo de documento actualizado exitosamente",
        data: {
          IdTipoDocumento: idTipoDocumento,
          Descripcion: Descripcion.trim()
        }
      };
    } catch (error) {
      console.error("Error en tipoDocumentoDomain.update:", error);
      return {
        flag: false,
        status: 500,
        message: "Error interno del servidor",
        data: null
      };
    }
  }

  // Eliminar un tipo de documento
  async delete(idTipoDocumento) {
    try {
      const connection = await getConnection;

      // Verificar que existe el tipo de documento
      const [existingRows] = await connection.query(
        'SELECT 1 FROM tipoDocumento WHERE IdTipoDocumento = ?',
        [idTipoDocumento]
      );

      if (existingRows.length === 0) {
        return {
          flag: false,
          status: 404,
          message: "Tipo de documento no encontrado",
          data: null
        };
      }

      // Verificar que no esté siendo usado por algún titular
      const [usedRows] = await connection.query(
        'SELECT 1 FROM titular WHERE IdTipoDocumento = ? LIMIT 1',
        [idTipoDocumento]
      );

      if (usedRows.length > 0) {
        return {
          flag: false,
          status: 409,
          message: "No se puede eliminar el tipo de documento porque está siendo utilizado",
          data: null
        };
      }

      // Eliminar el tipo de documento
      const [result] = await connection.query(
        'DELETE FROM tipoDocumento WHERE IdTipoDocumento = ?',
        [idTipoDocumento]
      );

      if (result.affectedRows === 0) {
        return {
          flag: false,
          status: 400,
          message: "No se pudo eliminar el tipo de documento",
          data: null
        };
      }

      return {
        flag: true,
        status: 200,
        message: "Tipo de documento eliminado exitosamente",
        data: null
      };
    } catch (error) {
      console.error("Error en tipoDocumentoDomain.delete:", error);
      return {
        flag: false,
        status: 500,
        message: "Error interno del servidor",
        data: null
      };
    }
  }
}

module.exports = tipoDocumentoDomain;