const express = require('express');
const router = express.Router();
const advertisementsController = require('../controllers/advertisementsController');

router.get('/getAllAdvertisements', advertisementsController.getAllAdvertisements);

router.get('/getAdvertisementById', advertisementsController.getAdvertisementById);

router.post('/createAdvertisement', advertisementsController.createAdvertisement);

router.put('/updateAdvertisement/:id', advertisementsController.updateAdvertisement);

router.patch('/patchAdvertisement/:id', advertisementsController.patchAdvertisement);

router.delete('/deleteAdvertisement/:id', advertisementsController.deleteAdvertisement);

router.get("/getAdvertisementsByCompany/:companyId", advertisementsController.getAdvertisementsByCompany);

module.exports = router;