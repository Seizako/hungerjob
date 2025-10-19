const db = require('../db/db');
const bcrypt = require('bcrypt');
const fs = require('fs');
const jwt = require("jsonwebtoken");
const SECRET_KEY = process.env.JWT_SECRET || "supersecretkey";

exports.postNewPeople = async (req, res) => {
  try {
    const {
      firstname,
      lastname,
      email,
      password,
      phone,
      address,
      birthdate,
      sex,
      intro,
      description,
      accountType
    } = req.body;

    if (!firstname || !lastname || !email || !password) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const [existing] = await db.promise().query('SELECT id FROM people WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(409).json({ error: 'Email already in use' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await db.promise().query(
      `INSERT INTO people 
        (firstName, lastName, email, password, phone, address, birthdate, sex, intro, description, role)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [firstname, lastname, email, hashedPassword, phone, address, birthdate, sex, intro, description, accountType]
    );

    const peopleId = result.insertId;

    const resumeFile = req.files?.['resume']?.[0];
    const coverLetterFile = req.files?.['cover_letter']?.[0];

    let resumeBuffer = null;
    let coverLetterBuffer = null;

    if (resumeFile) {
      resumeBuffer = fs.readFileSync(resumeFile.path);
    }
    if (coverLetterFile) {
      coverLetterBuffer = fs.readFileSync(coverLetterFile.path);
    }
    await db.promise().query(
      `INSERT INTO documents (people_id, resume, cover_letter)
       VALUES (?, ?, ?)`,
      [peopleId, resumeBuffer, coverLetterBuffer]
    );

    console.log(`User ${peopleId} created with documents stored in BLOBs.`);
    console.log("Sending JSON response now");
    res.setHeader('Content-Type', 'application/json');
    return res.status(201).json({
      success: true,
      message: "User created successfully",
      userId: peopleId
    });
  } catch (err) {
    console.error('SQL error:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Missing email or password" });
    }

    const [rows] = await db.promise().query("SELECT * FROM people WHERE email = ?", [email]);
    const user = rows[0];

    if (!user) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role, email: user.email },
      SECRET_KEY,
      { expiresIn: "2h" }
    );

    console.log(`User ${user.email} logged in successfully.`);
    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Server error" });
  }
};
