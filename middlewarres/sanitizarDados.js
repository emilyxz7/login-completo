
module.exports = function (req, res, next) {

    if (!req.body || typeof req.body !== "object") {
        return res.status(400).json({
            erro: "Dados da requisição inválidos"
        });
    }

    const campos = ["nome", "email", "cpf", "telefone"];

    campos.forEach(campo => {
        if (typeof req.body[campo] === "string") {
            req.body[campo] = req.body[campo].trim();
        }
    });

    if (typeof req.body.email === "string") {
        req.body.email = req.body.email.toLowerCase();
    }

    next();
};
