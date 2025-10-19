const express = require('express');
const router = express.Router();
const companiesController = require('../controllers/companiesController');

router.get('/getAllCompanies', companiesController.getAllCompanies);

router.get('/getCompaniesById', companiesController.getCompaniesById);

router.post('/createCompanies', companiesController.createCompanies);

router.put('/updateCompanies/:id', companiesController.updateCompanies);

router.patch('/patchCompanies/:id', companiesController.patchCompanies);

router.delete('/deleteCompanies/:id', companiesController.deleteCompanies);

module.exports = router;