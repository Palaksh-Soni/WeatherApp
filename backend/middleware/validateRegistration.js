export default function validateRegistration(req, res, next) {
    const { name, email, password } = req.body;
    // check values exist
    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof password !== "string" ||
        !name.trim() ||
        !email.trim() ||
        password.length === 0
    ) {
        return res.status(400).json({
            message: "Name, email and password are required"
        });
    }

    // email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
        return res.status(400).json({
            message: "Invalid email address"
        });
    }

    // password validation
    if (password.length < 8 || password.length > 128) {
        return res.status(400).json({
            message: "Password must be between 8 and 128 characters"
        });
    }

    next();
}