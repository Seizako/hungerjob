const db = require('../db/db');

exports.getAllInformation = async (req, res) => {
  try {
    const [rows] = await db.promise().query(`
      SELECT 
        i.id AS data_index,
        i.advertissements_id,
        i.people_id,
        i.motivation_text,
        i.candidate_date,
        i.is_accepted,
        i.status,
        a.title AS advertisement_title,
        c.name AS company_name
      FROM information i
      LEFT JOIN advertisements a ON a.id = i.advertissements_id
      LEFT JOIN companies c ON c.id = a.companie_id
      ORDER BY i.candidate_date DESC;
    `);
    res.json(rows);
  } catch (err) {
    console.error('SQL error :', err);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getInformationById = async (req, res) => {
  try {
    const data_index = req.query.data_index;
    const [information] = await db.promise().query(`
      SELECT 
        i.id AS data_index,
        i.advertissements_id,
        i.people_id,
        i.motivation_text,
        i.candidate_date,
        i.is_accepted,
        i.status,
        a.title AS advertisement_title,
        a.description AS advertisement_description,
        a.salary AS advertisement_salary,
        a.contract_type AS advertisement_contract_type,
        c.name AS company_name,
        c.address AS company_address,
        c.sector AS company_sector
      FROM information i
      LEFT JOIN advertisements a ON a.id = i.advertissements_id
      LEFT JOIN companies c ON c.id = a.companie_id
      WHERE i.id = ${data_index}
      LIMIT 1;
    `);
    
    if (information.length === 0) {
      return res.status(404).json({ error: 'Information not found' });
    }
    res.json(information[0]);
  } catch (err) {
    console.error('SQL error :', err);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.createInformation = async (req, res) => {
  try {
    const {
      advertissements_id,
      people_id,
      motivation_text = null,
      candidate_date = new Date().toISOString().split('T')[0],
      is_accepted = 0,
      status = 'IN PROGRESS',
      firstName,
      lastName,
      email,
      phone,
      address,
      birthdate,
      sex,
      intro,
      description
    } = req.body;

    let finalPeopleId = people_id;

    if (!finalPeopleId && email) {
      const [existing] = await db.promise().query(
        'SELECT id FROM people WHERE email = ?',
        [email]
      );

      if (existing.length > 0) {
        finalPeopleId = existing[0].id;
      } else {
        const [insertResult] = await db.promise().query(
          `
          INSERT INTO people 
          (role, firstName, lastName, email, phone, address, birthdate, sex, intro, description)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          `,
          [
            'VISITOR',
            firstName || null,
            lastName || null,
            email || null,
            phone || null,
            address || null,
            birthdate || null,
            sex || null,
            intro || null,
            description || null,
          ]
        );

        finalPeopleId = insertResult.insertId;
      }
    }

    const [result] = await db.promise().query(
      `
      INSERT INTO information 
      (advertissements_id, people_id, motivation_text, candidate_date, is_accepted, status)
      VALUES (?, ?, ?, ?, ?, ?)
      `,
      [advertissements_id, finalPeopleId, motivation_text, candidate_date, is_accepted, status]
    );

    res.status(201).json({
      message: 'Application created successfully',
      id: result.insertId,
      people_id: finalPeopleId,
    });
  } catch (err) {
    console.error('SQL error :', err);
    res.status(500).json({ error: 'Server error' });
  }
};


exports.updateInformation = async (req, res) => {
  try {
    const data_index = req.params.id;
    const {
      advertissements_id,
      people_id,
      motivation_text,
      candidate_date,
      is_accepted,
      status
    } = req.body;

    const [result] = await db.promise().query(`
      UPDATE information 
      SET advertissements_id = ?,
          people_id = ?,
          motivation_text = ?,
          candidate_date = ?,
          is_accepted = ?,
          status = ?
      WHERE id = ?
    `, [advertissements_id, people_id, motivation_text, candidate_date, is_accepted, status, data_index]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Application not found' });
    }

    res.json({ message: 'Application updated successfully' });
  } catch (err) {
    console.error('SQL error :', err);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.patchInformation = async (req, res) => {
  try {
    const data_index = req.params.id;
    const updates = req.body;

    const fields = Object.keys(updates);
    if (fields.length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    const setClause = fields.map(field => `${field} = ?`).join(', ');
    const values = [...Object.values(updates), data_index];

    const [result] = await db.promise().query(
      `UPDATE information SET ${setClause} WHERE id = ?`,
      values
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Application not found' });
    }

    res.json({ message: 'Application partially updated successfully' });
  } catch (err) {
    console.error('SQL error :', err);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.deleteInformation = async (req, res) => {
  try {
    const data_index = req.params.id;

    const [result] = await db.promise().query(
      'DELETE FROM information WHERE id = ?',
      [data_index]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Application not found' });
    }

    res.json({ message: 'Application deleted successfully' });
  } catch (err) {
    console.error('SQL error :', err);
    res.status(500).json({ error: 'Server error' });
  }
};