var express = require("express");
var app = express();

require('dotenv').config();

var port = process.env.PORT || 3000;

app.get('/', (req, res, next) => {
    res.json('Seja bem vindo.')
})

app.listen(port, '0.0.0.0', () => {
    console.log('Servidor rodando ...');
});

