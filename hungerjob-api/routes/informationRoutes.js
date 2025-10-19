const express = require('express');
const router = express.Router();
const informationController = require('../controllers/informationController');
const multer = require('multer');

const upload = multer({ dest: "uploads/" });

router.post(
  "/createInformation",
  upload.fields([
    { name: "resume", maxCount: 1 },
    { name: "cover_letter", maxCount: 1 },
  ]),
  informationController.createInformation
);

router.get('/getAllInformation', informationController.getAllInformation);
router.get('/getInformationById', informationController.getInformationById);
router.put('/updateInformation/:id', informationController.updateInformation);
router.patch('/patchInformation/:id', informationController.patchInformation);
router.delete('/deleteInformation/:id', informationController.deleteInformation);

module.exports = router;
