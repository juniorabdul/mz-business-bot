const Product = require("../models/Product");

function index(req, res) {

    const search = (req.query.search || "").toLowerCase();

    Product.getAll((err, products) => {

        if (search) {
            products = products.filter(product =>
                product.name.toLowerCase().includes(search)
            );
        }

        res.render("products/index", {
            products,
            search
        });

    });

}

function create(req, res) {

    const { name, price, stock } = req.body;

    Product.create(name, price, stock, () => {
        res.redirect("/products");
    });

}

function edit(req, res) {

    Product.getById(req.params.id, (err, product) => {
        res.render("products/edit", {
            product
        });
    });

}

function update(req, res) {

    const { name, price, stock } = req.body;

    Product.update(
        req.params.id,
        name,
        price,
        stock,
        () => {
            res.redirect("/products");
        }
    );

}

function destroy(req, res) {

    Product.remove(req.params.id, () => {
        res.redirect("/products");
    });

}

module.exports = {
    index,
    create,
    edit,
    update,
    destroy
};
