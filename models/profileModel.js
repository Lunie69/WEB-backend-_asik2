let profiles = [
    {
        id: 1,
        name: "Shakhriyar Nurlanov",
        email: "shax@gmail.com",
        title: "Web Developer",
        biography: "Sigma, very sigma"
    },
    {
        id: 2,
        name: "Zhansir Sergeyev",
        email: "zhans@gmail.com",
        title: "Software Engineer",
        biography: "Like my little ponies"
    }
];

function getAllProfiles() {
    return profiles;
}

function getProfileById(id) {
    return profiles.find(profile => profile.id === id);
}

function createProfile(profile) {
    profiles.push(profile);
    return profile;
}

function updateProfile(id, updatedData) {
    let profile = getProfileById(id);

    if (!profile) {
        return null;
    }

    profile.name = updatedData.name;
    profile.email = updatedData.email;
    profile.title = updatedData.title;
    profile.biography = updatedData.biography;

    return profile;
}

function deleteProfile(id) {
    let index = profiles.findIndex(profile => profile.id === id);

    if (index === -1) {
        return null;
    }

    return profiles.splice(index, 1)[0];
}

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};
