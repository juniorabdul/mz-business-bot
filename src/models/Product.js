const fs = require("fs");
const path = require("path");

const file = path.join(__dirname, "../database/products.json");

function read() {
    return JSON.parse(fs.readFileSync(file));
}

function write(data) {
    fs.writeFileSync(file, JSON.stringify(data, null, 4));
}

function getAll(callback) {
    callback(null, read());
}

function getById(id, callback) {
    const product = read().find(p => p.id == id);
    callback(null, product);
}

function create(name, price, stock, callback) {
    const products = read();

    products.push({
        id: Date.now(),
        name,
        price,
        stock,
        createdAt: new Date().toISOString()
    });

    write(products);

    callback();
}

function update(id, name, price, stock, callback) {
    const products = read();

    const index = products.findIndex(p => p.id == id);

    if (index === -1) return callback();

    products[index] = {
        ...products[index],
        name,
        price,
        stock,
        updatedAt: new Date().toISOString()
    };

    write(products);

    callback();
}

function remove(id, callback) {
    write(read().filter(p => p.id != id));
    callback();
}

function count() {
    return read().length;
}
function decreaseStock(productName, quantity, callback) {

    const products = read();

    const product = products.find(p => p.name === productName);

    if (product) {

        product.stock = Math.max(
            0,
            Number(product.stock) - Number(quantity)
        );

        write(products);
    }

    callback();
}
module.exports = {
    getAll,
    getById,
    create,
    update,
    remove,
    decreaseStock,
    count
};
