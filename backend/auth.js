
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("./db");

async function login(email, password) {
    const result = await db.query(
        "SELECT * FROM users WHERE email = $1",
        [email]
    );

    const user = result.rows[0];

    if (!user) {
        return null;
    }

    const validPassword = await bcrypt.compare(
        password,
        user.password_hash
    );

    if (!validPassword) {
        return null;
    }

    const memberships = await db.query(
        "SELECT organization_id, role FROM organization_members WHERE user_id = $1",
        [user.id]
    );

    const token = jwt.sign(
        {
            userId: user.id,
            tokenVersion: user.token_version
        },
        process.env.JWT_SECRET,
        {
            algorithm: "HS256",
            expiresIn: "1h"
        }
    );

    return {
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            memberships: memberships.rows
        }
    };
}

async function authenticate(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Authentication required"
        });
    }

    let decoded;

    try {
        const token = authHeader.split(" ")[1];

        decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ["HS256"] }
        );
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }

    try {
        const result = await db.query(
            "SELECT token_version FROM users WHERE id = $1",
            [decoded.userId]
        );

        const user = result.rows[0];

        if (!user || decoded.tokenVersion !== user.token_version) {
            return res.status(401).json({
                message: "Session expired. Please login again."
            });
        }

        req.user = decoded;
        next();

    } catch (error) {
        console.error("Authentication database error");

        return res.status(500).json({
            message: "Authentication service unavailable"
        });
    }
}

module.exports = {
    login,
    authenticate
};
