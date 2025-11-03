const express = require('express');
const TipoDocumentoDomain = require('../domains/tipoDocumento');

class TipoDocumentoController {
    constructor() {
        this.tipoDocumentoDomain = new TipoDocumentoDomain();
        this.router = express.Router();
        this.initializeRoutes();
        console.log('TipoDocumentoController initialized');
    }

    initializeRoutes() {
        // Rutas para tipos de documentos
        const tipoDocumentoRoutes = express.Router();
        tipoDocumentoRoutes.get('/', this.getAllTiposDocumento.bind(this));
        tipoDocumentoRoutes.get('/:id', this.getTipoDocumentoById.bind(this));
        tipoDocumentoRoutes.post('/', this.createTipoDocumento.bind(this));
        tipoDocumentoRoutes.put('/:id', this.updateTipoDocumento.bind(this));
        tipoDocumentoRoutes.delete('/:id', this.deleteTipoDocumento.bind(this));
        this.router.use('/tipoDocumento', tipoDocumentoRoutes);

    }

    // Obtener todos los tipos de documentos
    async getAllTiposDocumento(req, res) {
        try {
            const result = await this.tipoDocumentoDomain.getAll();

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
            console.error("Error en TipoDocumentoController.getAllTiposDocumento:", error);
            return res.status(500).json({
                success: false,
                message: "Error interno del servidor",
                data: null
            });
        }
    }

    // Obtener tipo de documento por ID
    async getTipoDocumentoById(req, res) {
        try {
            const { id } = req.params;
            
            if (!id || isNaN(id)) {
                return res.status(400).json({
                    success: false,
                    message: "ID de tipo de documento inválido",
                    data: null
                });
            }

            const result = await this.tipoDocumentoDomain.getById(parseInt(id));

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
            console.error("Error en TipoDocumentoController.getTipoDocumentoById:", error);
            return res.status(500).json({
                success: false,
                message: "Error interno del servidor",
                data: null
            });
        }
    }

    // Crear nuevo tipo de documento
    async createTipoDocumento(req, res) {
        try {
            const { Descripcion } = req.body;

            // Validaciones básicas en el controlador
            if (!Descripcion || typeof Descripcion !== 'string' || Descripcion.trim().length == 0) {
                return res.status(400).json({
                    success: false,
                    message: "La descripción es requerida y no puede estar vacía",
                    data: null
                });
            }

            const result = await this.tipoDocumentoDomain.create(req.body);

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
            console.error("Error en TipoDocumentoController.createTipoDocumento:", error);
            return res.status(500).json({
                success: false,
                message: "Error interno del servidor",
                data: null
            });
        }
    }

    // Actualizar tipo de documento
    async updateTipoDocumento(req, res) {
        try {
            const { id } = req.params;
            const { Descripcion } = req.body;

            // Validaciones básicas
            if (!id || isNaN(id)) {
                return res.status(400).json({
                    success: false,
                    message: "ID de tipo de documento inválido",
                    data: null
                });
            }

            if (!Descripcion) {
                return res.status(400).json({
                    success: false,
                    message: "La descripción es requerida",
                    data: null
                });
            }

            if (Descripcion.trim().length < 3) {
                return res.status(400).json({
                    success: false,
                    message: "La descripción debe tener al menos 3 caracteres",
                    data: null
                });
            }

            const result = await this.tipoDocumentoDomain.update(parseInt(id), {
                Descripcion: Descripcion.trim()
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
            console.error("Error en TipoDocumentoController.updateTipoDocumento:", error);
            return res.status(500).json({
                success: false,
                message: "Error interno del servidor",
                data: null
            });
        }
    }

    // Eliminar tipo de documento
    async deleteTipoDocumento(req, res) {
        try {
            const { id } = req.params;

            if (!id || isNaN(id)) {
                return res.status(400).json({
                    success: false,
                    message: "ID de tipo de documento inválido",
                    data: null
                });
            }

            const result = await this.tipoDocumentoDomain.delete(parseInt(id));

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
            console.error("Error en TipoDocumentoController.deleteTipoDocumento:", error);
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

module.exports = TipoDocumentoController;