module.exports = function (req, res, next) {
    const cpf = req.body?.cpf;

    if (typeof cpf !== "string" || !/^\d{11}$/.test(cpf)) {
        return res.status(400).json({ erro: "CPF inválido" });
    }

    next();
};
