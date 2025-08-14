const gamerController = require('../controllers/GamerController.js');
const express = require('express');

const router = express.Router();

//para pegar todos os gamer (rs)
router.get('/', gamerController.getAllGamers);
//para criar o gamer
router.get('/create', gamerController.createGamer);
//para pegar o id do gamer
router.get('/id', gamerController.getGamerById);
//para atualizar o gamer pelo id
router.put('/id', gamerController.updateGamer);
//para deletar o gamer pelo id
router.delete('/id', gamerController.deleteGamer);

module.exports = router;