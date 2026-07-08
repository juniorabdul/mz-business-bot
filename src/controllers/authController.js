const bcrypt = require("bcryptjs");

const admin = {
    username: "admin",
    passwordHash: bcrypt.hashSync("123456", 10)
};

function login(req, res) {
    console.log("=================================");
    console.log("POST /login recebido");
    console.log("Dados:", req.body);
    console.log("=================================");

    const { username, password } = req.body;

    if (username !== admin.username) {
        console.log("Usuário incorreto");
        return res.render("auth/login", {
            error: "Usuário ou senha inválidos."
        });
    }

    const ok = bcrypt.compareSync(password, admin.passwordHash);

    if (!ok) {
        console.log("Senha incorreta");
        return res.render("auth/login", {
            error: "Usuário ou senha inválidos."
        });
    }

    req.session.user = {
        username: admin.username
    };

    console.log("Login realizado com sucesso!");

    res.redirect("/dashboard");
}

function logout(req, res) {
    req.session.destroy(() => {
        res.redirect("/login");
    });
}

module.exports = {
    login,
    logout
};
