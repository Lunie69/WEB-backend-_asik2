const express = require("express");
const router = express.Router();
const profileController = require("../controllers/profileController");
const validateProfile = require("../middleware/validateProfile");

//all profiles
router.get("/", profileController.getAllProfiles);

//profile by ID
router.get("/:id", profileController.getProfileById);

//create
router.post("/", validateProfile, profileController.createProfile);

//update
router.put("/:id", validateProfile, profileController.updateProfile);

//delete
router.delete("/:id", profileController.deleteProfile);

module.exports = router;
