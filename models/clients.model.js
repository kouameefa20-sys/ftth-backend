const db = require("../db/db");

const Client = {
  getAll: (callback) => {
    db.query("SELECT * FROM clients", callback);
  },

  create: (data, callback) => {
    db.query(
      "INSERT INTO clients (nom, telephone, latitude, longitude) VALUES (?, ?, ?, ?)",
      [data.nom, data.telephone, data.latitude, data.longitude],
      callback
    );
  }
};

module.exports = Client;