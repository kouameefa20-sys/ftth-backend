const express = require("express");
const router = express.Router();

const clientController = require("../controllers/clients.controller");

router.get("/clients", clientController.getClients);
router.post("/clients", clientController.addClient);

module.exports = router;