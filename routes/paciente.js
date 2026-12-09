
const express = require("express");
const router = express.Router();

const controller = require("../controllers/pacienteController");

const sanitizarDados = require("../middlewares/sanitizarDados");
const validarCampos = require("../middlewares/validarCampos");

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
