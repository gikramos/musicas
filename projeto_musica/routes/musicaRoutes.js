const express = require('express');
const router = express.Router();
const musicaController = require('../controllers/musicaController');

router.get('/', musicaController.listarMusicas);
router.get('/:id', musicaController.buscarPorId);
router.post('/', musicaController.adicionarMusica);
router.put('/:id', musicaController.atualizarMusica);
router.delete('/:id', musicaController.removerMusica);

module.exports = router;