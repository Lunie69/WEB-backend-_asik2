const profileModel = require("../models/profileModel");
/* 
Getters:
1 - Retrieve all profiles
2 - Retrieve one profile

post 3 - Create a new profile

put 4 - Update an existing profile

del 5 - Delete a profile
*/
//1
function getAllProfiles(req, res) {
    const profiles = profileModel.getAllProfiles();

    res.status(200).json({
        success: true,
        data: profiles
    });
}

// 2
function getProfileById(req, res) {
    const id = Number(req.params.id);

    const profile = profileModel.getProfileById(id);

    if (!profile) {
        return res.status(404).json({
            success: false,
            message: "Profile not found"
        });
    }

    res.status(200).json({
        success: true,
        data: profile
    });
}

// 3
function createProfile(req, res) {
    const profiles = profileModel.getAllProfiles();

    const newProfile = {
        id: profiles.length > 0
            ? Math.max(...profiles.map(profile => profile.id)) + 1
            : 1,
        name: req.body.name,
        email: req.body.email,
        title: req.body.title,
        biography: req.body.biography
    };

    profileModel.createProfile(newProfile);

    res.status(201).json({
        success: true,
        message: "Profile created successfully",
        data: newProfile
    });
}

// 4
function updateProfile(req, res) {
    const id = Number(req.params.id);

    const updatedProfile = profileModel.updateProfile(
        id,
        req.body
    );

    if (!updatedProfile) {
        return res.status(404).json({
            success: false,
            message: "Profile not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "Profile updated successfully",
        data: updatedProfile
    });
}

// 5
function deleteProfile(req, res) {
    const id = Number(req.params.id);

    const deletedProfile = profileModel.deleteProfile(id);

    if (!deletedProfile) {
        return res.status(404).json({
            success: false,
            message: "Profile not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "Profile deleted successfully",
        data: deletedProfile
    });
}

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};
