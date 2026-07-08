const venom = require("venom-bot");

let client = null;

venom
.create({
    session: "mz-business-bot"
})
.then((bot) => {

    client = bot;

    console.log("✅ WhatsApp conectado.");

})
.catch(console.error);

function getClient() {
    return client;
}

module.exports = {
    getClient
};
