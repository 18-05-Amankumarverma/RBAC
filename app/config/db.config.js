const mongoose = require("mongoose")

async function databaseConnection() {
    try {
        const connect = await mongoose.connect('mongodb://127.0.0.1:27017/RBAC');
        // console.log(connect)
        console.log(
            `Database connected : ${connect.connection.host}, ${connect.connection.name}  `
        )
    }
    catch (err) {
        console.log(err)
        process.exit(1)
    }
}

module.exports = {
    databaseConnection
}