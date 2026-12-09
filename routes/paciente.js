const express = require('express');
const router = express.Router();

const sanitizarDados = require("./middlewares/sanitizarDados");
const validarCampos = require("./middlewares/validarCampos");

router.post(
    "/",
    sanitizarDados,
    validarCampos,
    controller.cadastrarPaciente
);

        const paciente = req.body;

        console.log("Paciente recebido:", paciente);

        res.json({
            mensagem: "Paciente cadastrado com sucesso",
            dados: paciente
        });
    }
);

module.exports = router;
