const express = require("express");
const CiudadesDomain = require("../domains/ciudades");

class CiudadesController {
    constructor() {
        this.ciudadesDomain = new CiudadesDomain();
        this.router = express.Router();
        this.initializeRoutes();
        console.log("CiudadesController initialized");
    }

    initializeRoutes() {
        // Rutas para ciudades
        const ciudadesRoutes = express.Router();
        ciudadesRoutes.get('/', this.getAllCiudades.bind(this));
        ciudadesRoutes.get('/:id', this.getCiudadById.bind(this));
        ciudadesRoutes.post('/', this.createCiudad.bind(this));
        ciudadesRoutes.put('/:id', this.updateCiudad.bind(this));
        ciudadesRoutes.delete('/:id', this.deleteCiudad.bind(this));
        this.router.use('/ciudades', ciudadesRoutes);
    }

    // Obtener todas las ciudades
    async getAllCiudades(req, res) {
        try {
            const result = await this.ciudadesDomain.getAll();

            if (!result.flag) {
                return res.status(result.status).json({
                    success: false,
                    message: result.message,
                    data: result.data
                });
            }

            return res.status(result.status).json({
                success: true,
                message: result.message,
                data: result.data
            });
        } catch (error) {
            console.error("Error en CiudadesController.getAllCiudades:", error);
            return res.status(500).json({
                success: false,
                message: "Error interno del servidor",
                data: null
            });
        }
    }

    // Obtener ciudad por ID
    async getCiudadById(req, res) {
        try {
            const { id } = req.params;
            
            if (!id || isNaN(id)) {
                return res.status(400).json({
                    success: false,
                    message: "ID de ciudad inválido",
                    data: null
                });
            }

            const result = await this.ciudadesDomain.getById(parseInt(id));

            if (!result.flag) {
                return res.status(result.status).json({
                    success: false,
                    message: result.message,
                    data: result.data
                });
            }

            return res.status(result.status).json({
                success: true,
                message: result.message,
                data: result.data
            });
        } catch (error) {
            console.error("Error en CiudadesController.getCiudadById:", error);
            return res.status(500).json({
                success: false,
                message: "Error interno del servidor",
                data: null
            });
        }
    }

    // Crear nueva ciudad
    async createCiudad(req, res) {
        try {
            const { Nombre } = req.body;

            // Validaciones básicas en el controlador
            if (!Nombre || typeof Nombre !== 'string' || Nombre.trim().length == 0) {
                return res.status(400).json({
                    success: false,
                    message: "El nombre de la ciudad es requerido y no puede estar vacío",
                    data: null
                });
            }

            const result = await this.ciudadesDomain.create(req.body);

            if (!result.flag) {
                return res.status(result.status).json({
                    success: false,
                    message: result.message,
                    data: result.data
                });
            }

            return res.status(result.status).json({
                success: true,
                message: result.message,
                data: result.data
            });
        } catch (error) {
            console.error("Error en CiudadesController.createCiudad:", error);
            return res.status(500).json({
                success: false,
                message: "Error interno del servidor",
                data: null
            });
        }
    }

    // Actualizar ciudad
    async updateCiudad(req, res) {
        try {
            const { id } = req.params;
            const { Nombre } = req.body;

            // Validaciones básicas
            if (!id || isNaN(id)) {
                return res.status(400).json({
                    success: false,
                    message: "ID de ciudad inválido",
                    data: null
                });
            }

            if (!Nombre || typeof Nombre !== 'string' || Nombre.trim().length < 2) {
                return res.status(400).json({
                    success: false,
                    message: "El nombre de la ciudad es requerido y debe tener al menos 2 caracteres",
                    data: null
                });
            }

            const result = await this.ciudadesDomain.update(parseInt(id), {
                Nombre: Nombre.trim()
            });

            if (!result.flag) {
                return res.status(result.status).json({
                    success: false,
                    message: result.message,
                    data: result.data
                });
            }

            return res.status(result.status).json({
                success: true,
                message: result.message,
                data: result.data
            });
        } catch (error) {
            console.error("Error en CiudadesController.updateCiudad:", error);
            return res.status(500).json({
                success: false,
                message: "Error interno del servidor",
                data: null
            });
        }
    }

    // Eliminar ciudad
    async deleteCiudad(req, res) {
        try {
            const { id } = req.params;

            if (!id || isNaN(id)) {
                return res.status(400).json({
                    success: false,
                    message: "ID de ciudad inválido",
                    data: null
                });
            }

            const result = await this.ciudadesDomain.delete(parseInt(id));

            if (!result.flag) {
                return res.status(result.status).json({
                    success: false,
                    message: result.message,
                    data: result.data
                });
            }

            return res.status(result.status).json({
                success: true,
                message: result.message,
                data: result.data
            });
        } catch (error) {
            console.error("Error en CiudadesController.deleteCiudad:", error);
            return res.status(500).json({
                success: false,
                message: "Error interno del servidor",
                data: null
            });
        }
    }

    getRoutes() {
        return this.router;
    }
}

module.exports = CiudadesController;