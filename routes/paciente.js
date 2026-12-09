
const express = require("express");
const router = express.Router();

// Middlewares
const sanitizarDados = require("../middlewares/sanitizarDados");
const validarCampos = require("../middlewares/validarCampos");
const validarCpf = require("../middlewares/validarCpf");

router.post(
    "/",
    sanitizarDados,
    validarCampos,
    validarCpf,
    (req, res) => {
        const paciente = req.body;

        console.log("Paciente recebido:", paciente);

        return res.status(201).json({
            sucesso: true,
            mensagem: "Paciente cadastrado com sucesso!",
            dados: paciente
        });
    }
);

module.exports = router;
