const express = require('express');
const router = express.Router();
const advertisementsController = require('../controllers/advertisementsController');

router.get('/getAllAdvertisements', advertisementsController.getAllAdvertisements);

router.get('/getAdvertisementById', advertisementsController.getAdvertisementById);

module.exports = router;