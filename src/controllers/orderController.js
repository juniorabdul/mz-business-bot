const Order = require("../models/Order");
const Product = require("../models/Product");
const Client = require("../models/Client");

function index(req, res) {

    Product.getAll((err, products) => {

        Client.getAll((err, clients) => {

            Order.getAll((err, orders) => {

                let totalSales = 0;

                orders.forEach(order => {
                    if (order.status === "Concluído") {
                        totalSales += Number(order.total || 0);
                    }
                });

                res.render("orders/index", {
                    products,
                    clients,
                    orders,
                    totalSales
                });

            });

        });

    });

}

function create(req, res) {

    const { client, product, quantity } = req.body;

    Order.create(client, product, quantity, () => {
        res.redirect("/orders");
    });

}

function finish(req, res) {

    Order.getById(req.params.id, (err, order) => {

        if (!order) {
            return res.redirect("/orders");
        }

        Product.decreaseStock(
            order.product,
            order.quantity,
            () => {

                Order.updateStatus(
                    req.params.id,
                    "Concluído",
                    () => {
                        res.redirect("/orders");
                    }
                );

            }
        );

    });

}

function destroy(req, res) {

    Order.remove(req.params.id, () => {
        res.redirect("/orders");
    });

}

module.exports = {
    index,
    create,
    finish,
    destroy
};
