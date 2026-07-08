const Client = require("../models/Client");

function index(req, res) {

    const search = (req.query.search || "").toLowerCase();

    Client.getAll((err, clients) => {

        if (search) {
            clients = clients.filter(client =>
                client.name.toLowerCase().includes(search)
            );
        }

        res.render("clients/index", {
            clients,
            search
        });

    });

}

function create(req, res) {

    const { name, phone, email } = req.body;

    Client.create(name, phone, email, () => {
        res.redirect("/clients");
    });

}

function edit(req, res) {

    Client.getById(req.params.id, (err, client) => {

        res.render("clients/edit", {
            client
        });

    });

}

function update(req, res) {

    const { name, phone, email } = req.body;

    Client.update(
        req.params.id,
        name,
        phone,
        email,
        () => {
            res.redirect("/clients");
        }
    );

}

function destroy(req, res) {

    Client.remove(req.params.id, () => {
        res.redirect("/clients");
    });

}

module.exports = {
    index,
    create,
    edit,
    update,
    destroy
};
