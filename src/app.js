const express = require("express");
const path = require("path");
const session = require("express-session");


const auth = require("./middleware/auth");
const authController = require("./controllers/authController");

const productRoutes = require("./routes/productRoutes");
const clientRoutes = require("./routes/clientRoutes");
const orderRoutes = require("./routes/orderRoutes");

const Product = require("./models/Product");
const Client = require("./models/Client");
const Order = require("./models/Order");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: "mz-business-bot-secret",
    resave: false,
    saveUninitialized: false
}));

app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use("/products", productRoutes);
app.use("/clients", clientRoutes);
app.use("/orders", orderRoutes);

app.get("/", (req, res) => {
    res.redirect("/login");
});

app.get("/login", (req, res) => {
    res.render("auth/login", {
        error: null
    });
});

app.post("/login", authController.login);

app.get("/dashboard", auth, (req, res) => {

    res.render("dashboard/index", {
        user: req.session.user,
        totalProducts: Product.count(),
        totalClients: Client.count(),
        totalOrders: Order.count()
    });

});

app.get("/logout", authController.logout);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 MZ Business Bot iniciado na porta ${PORT}`);
});
