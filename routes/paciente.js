
const express = require("express");
const router = express.Router();

// Controller
const controller = require("../controllers/pacienteController");

// Middlewares
const sanitizarDados = require("../middlewares/sanitizarDados");
const validarCampos = require("../middlewares/validarCampos");

// Rota de cadastro de paciente
router.post(
    "/",
    sanitizarDados,
    validarCampos,
    controller.cadastrarPaciente
);

module.exports = router;

        const paciente = req.body;

        console.log("Paciente recebido:", paciente);

        res.json({
            mensagem: "Paciente cadastrado com sucesso",
            dados: paciente
        });
    }
);

module.exports = router;
