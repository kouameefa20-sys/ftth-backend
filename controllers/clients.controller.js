const Client = require("../models/clients.model");

exports.getClients = (req, res) => {
  Client.getAll((err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
};

exports.addClient = (req, res) => {
  Client.create(req.body, (err, result) => {
    if (err) return res.status(500).send(err);
    res.send("Client ajouté");
  });
};