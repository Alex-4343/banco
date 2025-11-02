// ...existing code...
const express = require('express');
const LoginDomain = require('../domains/login'); // CORRECCIÓN: desde src/routes a src/domains es ../domains

class LoginController {
    constructor(loginDomain) {
        this.loginDomain = loginDomain;
        this.router = express.Router();
        this.initializeRoutes();
    }

    initializeRoutes() {
        const loginRoutes = express.Router();
        loginRoutes.post('/register', this.registerUser.bind(this)); // bind para mantener `this`
        this.router.use('/user', loginRoutes);
    }

    async registerUser(req, res) {
        try {
            const data = await this.loginDomain.register(req.body); // llamar register según tu dominio

            if (!data.flag) {
                return res.status(404).json({
                    success: false,
                    message: data.message
                });
            }

            return res.status(200).json({
                success: true,
                message: data.message,
                data: data.data
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "server error, contact administrator",
            });
        }
    }
}

module.exports = { LoginController };
// ...existing code...