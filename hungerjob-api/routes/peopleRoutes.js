const express = require('express');
const router = express.Router();
const peopleController = require('../controllers/peopleController');
const upload = require('../middlewares/uploadPeopleFiles'); 
const authenticateToken = require("../middlewares/authenticateToken");

router.post(
  '/register',
  upload.fields([
    { name: 'resume', maxCount: 1 },
    { name: 'cover_letter', maxCount: 1 }
  ]),
  peopleController.postNewPeople
);

router.put(
  '/:id',
  upload.fields([
    { name: 'resume', maxCount: 1 },
    { name: 'cover_letter', maxCount: 1 }
  ]),
  peopleController.updatePeople
);

router.post("/login", peopleController.loginUser);

router.delete("/:id", authenticateToken, peopleController.deletePeople);

module.exports = router;
