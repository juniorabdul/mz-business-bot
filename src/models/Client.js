const fs = require("fs");
const path = require("path");

const file = path.join(__dirname, "../database/clients.json");

function read() {
    if (!fs.existsSync(file)) {
        fs.writeFileSync(file, "[]");
    }
    return JSON.parse(fs.readFileSync(file));
}

function write(data) {
    fs.writeFileSync(file, JSON.stringify(data, null, 4));
}

function getAll(callback) {
    callback(null, read());
}

function getById(id, callback) {
    callback(null, read().find(c => c.id == id));
}

function create(name, phone, email, callback) {
    const clients = read();

    clients.push({
        id: Date.now(),
        name,
        phone,
        email,
        createdAt: new Date().toISOString()
    });

    write(clients);
    callback();
}

function update(id, name, phone, email, callback) {

    const clients = read();

    const index = clients.findIndex(c => c.id == id);

    if (index !== -1) {
        clients[index].name = name;
        clients[index].phone = phone;
        clients[index].email = email;
    }

    write(clients);
    callback();
}

function remove(id, callback) {
    write(read().filter(c => c.id != id));
    callback();
}

function count() {
    return read().length;
}

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove,
    count
};
