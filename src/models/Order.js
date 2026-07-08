const fs = require("fs");
const path = require("path");

const file = path.join(__dirname, "../database/orders.json");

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
    const order = read().find(o => o.id == id);
    callback(null, order);
}

function create(client, product, quantity, callback) {

    const Product = require("./Product");

    Product.getAll((err, products) => {

        const prod = products.find(p => p.name === product);

        const total = prod
            ? Number(prod.price) * Number(quantity)
            : 0;

        const orders = read();

        orders.push({
            id: Date.now(),
            client,
            product,
            quantity: Number(quantity),
            total,
            status: "Pendente",
            createdAt: new Date().toISOString()
        });

        write(orders);

        callback();

    });

}

function updateStatus(id, status, callback) {

    const orders = read();

    const index = orders.findIndex(o => o.id == id);

    if (index === -1) return callback();

    orders[index].status = status;

    write(orders);

    callback();

}

function remove(id, callback) {

    write(read().filter(o => o.id != id));

    callback();

}

function count() {
    return read().length;
}

module.exports = {
    getAll,
    getById,
    create,
    updateStatus,
    remove,
    count
};
