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
      accountType,
      company_name,
      company_sector,
      company_website,
      company_description
    } = req.body;

    if (!firstname || !lastname || !email || !password) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const [existing] = await db.promise().query('SELECT id FROM people WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(409).json({ error: 'Email already in use' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    let peopleId = null;
    let companyId = null;

    if (accountType === "professional") {
      const [companyResult] = await db.promise().query(
        `INSERT INTO companies (name, sector, website, address, description)
         VALUES (?, ?, ?, ?, ?)`,
        [
          company_name || null,
          company_sector || null,
          company_website || null,
          address || null,
          company_description || null,
        ]
      );
      companyId = companyResult.insertId;
      console.log("Company created with id:", companyId);
    }

    const [result] = await db.promise().query(
      `INSERT INTO people 
        (firstName, lastName, email, password, phone, address, birthdate, sex, intro, description, role, companie_id)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        firstname,
        lastname,
        email,
        hashedPassword,
        phone,
        address,
        birthdate,
        sex,
        intro || null,
        description || null,
        accountType, 
        companyId,
      ]
    );

    peopleId = result.insertId;
    console.log(`User ${peopleId} created (${accountType})`);

    if (accountType !== "professional") {
      const resumeFile = req.files?.['resume']?.[0];
      const coverLetterFile = req.files?.['cover_letter']?.[0];

      let resumeBuffer = null;
      let coverLetterBuffer = null;

      if (resumeFile) resumeBuffer = fs.readFileSync(resumeFile.path);
      if (coverLetterFile) coverLetterBuffer = fs.readFileSync(coverLetterFile.path);

      await db.promise().query(
        `INSERT INTO documents (people_id, resume, cover_letter)
         VALUES (?, ?, ?)`,
        [peopleId, resumeBuffer, coverLetterBuffer]
      );

      console.log(`Documents saved for user ${peopleId}`);
    }

    return res.status(201).json({
      success: true,
      message:
        accountType === "professional"
          ? "Professional account and company created successfully!"
          : "User created successfully",
      userId: peopleId,
      companyId: companyId || null,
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

    const [docs] = await db.promise().query(
      `SELECT resume, cover_letter FROM documents WHERE people_id = ?`,
      [user.id]
    );

    const hasResume = docs.length > 0 && docs[0].resume !== null;
    const hasCoverLetter = docs.length > 0 && docs[0].cover_letter !== null;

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
        phone: user.phone,
        address: user.address,
        intro: user.intro,
        description: user.description,
        role: user.role,
        sex: user.sex,
        birthdate: user.birthdate,
        hasResume,
        hasCoverLetter,
        company_id: user.companie_id || null
      },
    });

  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.updatePeople = async (req, res) => {
  try {
    const userId = req.params.id;
    const {
      firstName,
      lastName,
      email,
      phone,
      address,
      intro,
      description,
      password
    } = req.body;

    const resumeFile = req.files?.['resume']?.[0];
    const coverLetterFile = req.files?.['cover_letter']?.[0];

    let resumeBuffer = null;
    let coverLetterBuffer = null;

    if (resumeFile) resumeBuffer = fs.readFileSync(resumeFile.path);
    if (coverLetterFile) coverLetterBuffer = fs.readFileSync(coverLetterFile.path);

    let updateQuery = `
      UPDATE people
      SET firstName=?, lastName=?, email=?, phone=?, address=?, intro=?, description=?`;
    const params = [firstName, lastName, email, phone, address, intro, description];

    if (password && password.trim() !== "") {
      const hashedPassword = await bcrypt.hash(password, 10);
      updateQuery += `, password=?`;
      params.push(hashedPassword);
    }

    updateQuery += ` WHERE id=?`;
    params.push(userId);

    await db.promise().query(updateQuery, params);

    if (resumeBuffer || coverLetterBuffer) {
      const [existingDocs] = await db
        .promise()
        .query("SELECT id FROM documents WHERE people_id = ?", [userId]);

      if (existingDocs.length > 0) {
        await db.promise().query(
          `UPDATE documents
           SET resume = COALESCE(?, resume),
               cover_letter = COALESCE(?, cover_letter)
           WHERE people_id = ?`,
          [resumeBuffer, coverLetterBuffer, userId]
        );
      } else {
        await db.promise().query(
          `INSERT INTO documents (people_id, resume, cover_letter)
           VALUES (?, ?, ?)`,
          [userId, resumeBuffer, coverLetterBuffer]
        );
      }
    }

    console.log(`User ${userId} updated successfully.`);
    res.status(200).json({
      message: "User updated successfully",
      success: true,
    });
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.deletePeople = async (req, res) => {
  try {
    const userId = req.params.id;

    if (req.user.id !== parseInt(userId)) {
      return res.status(403).json({ error: "Unauthorized request" });
    }

    await db.promise().query("DELETE FROM information WHERE people_id = ?", [userId]);
    await db.promise().query("DELETE FROM documents WHERE people_id = ?", [userId]);

    await db.promise().query("DELETE FROM people WHERE id = ?", [userId]);

    console.log(`User ${userId} and all related data deleted successfully.`);
    res.status(200).json({
      success: true,
      message: "User and all related data deleted successfully",
    });

  } catch (err) {
    console.error("Delete error:", err);
    res.status(500).json({ error: "Server error during deletion" });
  }
};
