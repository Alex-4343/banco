const express = require("express");
const CiudadesDomain = require("../domains/ciudades");

class CiudadesController {
  constructor(ciudadesDomain) {
    this.ciudadesDomain = ciudadesDomain;
    this.router = express.Router();
    this.initializeRoutes();
  }

  initializeRoutes() {
    const ciudadesRoutes = express.Router();
    ciudadesRoutes.get("/registrarCiudad", this.registrarCiudad.bind(this));
    this.router.use("/ciudades", ciudadesRoutes);
  }
  async registrarCiudad(req, res) {
    try {
      const data = await this.loginDomain.registrarCiudad(req.body); // llamar register según tu dominio

      if (!data.flag) {
        return res.status(404).json({
          success: false,
          message: data.message,
        });
      }

      return res.status(200).json({
        success: true,
        message: data.message,
        data: data.data,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "server error, contact administrator",
      });
    }
  }
}
module.exports = CiudadesController;