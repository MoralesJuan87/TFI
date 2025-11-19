const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/auth");

// Ruta para validar token
router.get("/validate", verifyToken, (req, res) => {
  return res.json({
    valid: true,
    usuario: req.usuario
  });
});

module.exports = router;
