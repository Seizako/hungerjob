const express = require('express');
const router = express.Router();
const peopleController = require('../controllers/peopleController');
const upload = require('../middlewares/uploadPeopleFiles'); 

router.post(
  '/register',
  upload.fields([
    { name: 'resume', maxCount: 1 },
    { name: 'cover_letter', maxCount: 1 }
  ]),
  peopleController.postNewPeople
);

router.post("/login", peopleController.loginUser);

module.exports = router;
