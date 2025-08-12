const mysql = require('mysql2/promise')
const path = require('path')
require('dotenv').config({path: path.resolve(__dirname, '../../.env')});

const pool = mysql.createPool   ({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_USER_PASSWORD,
    database: process.env.DB_NAME,
})

module.exports = pool