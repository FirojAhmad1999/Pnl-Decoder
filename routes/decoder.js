const express = require('express');
const router = express.Router();
const { decodePNL, decodeADL } = require('../utils/typeBDecoder');

/**
 * @swagger
 * /decode/pnl:
 *   post:
 *     summary: Decode a PNL Type-B message
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: string
 *                 example: "PNL\nAI101/21JAN DELBOM\n1.SMITH/JOHN MR HK1 12A"
 *     responses:
 *       200:
 *         description: JSON decoded PNL
 *       400:
 *         description: Invalid message
 */
router.post('/pnl', (req, res) => {
  try {
    const json = decodePNL(req.body.message);
    res.json(json);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/**
 * @swagger
 * /decode/adl:
 *   post:
 *     summary: Decode an ADL Type-B message
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: string
 *                 example: "ADL\nDEL 1.SMITH/JOHN MR HK1 12A\nADD 2.DOE/JANE MS HK1 14C"
 *     responses:
 *       200:
 *         description: JSON decoded ADL
 *       400:
 *         description: Invalid message
 */
router.post('/adl', (req, res) => {
  try {
    const json = decodeADL(req.body.message);
    res.json(json);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
