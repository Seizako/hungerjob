const express = require('express');
const router = express.Router();
const informationController = require('../controllers/informationController');

router.get('/getAllInformation', informationController.getAllInformation);

router.get('/getInformationById', informationController.getInformationById);

router.post('/createInformation', informationController.createInformation);

router.put('/updateInformation/:id', informationController.updateInformation);

router.patch('/patchInformation/:id', informationController.patchInformation);

router.delete('/deleteInformation/:id', informationController.deleteInformation);

module.exports = router;