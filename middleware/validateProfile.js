function validateProfile(req, res, next) {
    const { name, email, title, biography } = req.body;

    if (!name || !email || !title || !biography) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof title !== "string" ||
        typeof biography !== "string"
    ) {
        return res.status(400).json({
            success: false,
            message: "All fields must be strings"
        });
    }

    if (
        !name.trim() ||
        !email.trim() ||
        !title.trim() ||
        !biography.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: "Fields cannot be empty"
        });
    }

    if (!email.includes("@")) {
        return res.status(400).json({
            success: false,
            message: "Invalid email address"
        });
    }

    next();
}

module.exports = validateProfile;
