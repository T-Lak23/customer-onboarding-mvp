import db from "../config/db.js";

export const createBrokerTable = async () => {
  const createExtension = `
    CREATE EXTENSION IF NOT EXISTS "pgcrypto";
  `;

  //   const brokerQuery = `
  //     CREATE TABLE IF NOT EXISTS brokers (
  //       id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  //       name VARCHAR(60) NOT NULL,
  //       email VARCHAR(100) NOT NULL,
  //       password VARCHAR(30) NOT NULL,
  //       isVerified BOOLEAN DEFAULT FALSE,
  //       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  //       updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  //     );
  //   `;
  const brokerQuery = `
  ALTER TABLE brokers ADD COLUMN role VARCHAR(20) DEFAULT 'broker';
  `;

  const createEnum = `
  CREATE TYPE broker_role AS ENUM ('admin','broker')
  `;
  const creaeteNewColumn = `
  ALTER TABLE brokers ADD COLUMN role broker_role DEFAULT 'broker';
  `;
  const deleteUser = `
DELETE FROM brokers
WHERE email = 'tggamerytc@gmail.com';
  `;
  // const brokerQuery = `
  // ALTER TABLE brokers ADD CONSTRAINT unique_email UNIQUE (email);
  // `;

  try {
    // await db.query(createExtension);
    // await db.query(createEnum);
    // await db.query(creaeteNewColumn);
    await db.query(deleteUser);
    // await db.query(brokerQuery);
    console.log("Constraint added");
    // console.log("Broker table created");
  } catch (error) {
    console.error("Error creating broker table:", error);
  }
};

export const registerBroker = async (name, email, password) => {
  const brokerQuery = `
    INSERT INTO brokers(name,email,password)
    VALUES($1,$2,$3)
    RETURNING *
    `;
  try {
    const result = await db.query(brokerQuery, [name, email, password]);
    if (result.rows.length > 0) return result.rows[0];
    else console.log("Nothing to insert");
  } catch (error) {
    console.log("Error inserting broker table", error);
  }
};

export const existingUser = async ({ email, id }) => {
  let brokerQuery = "";
  let values = [];
  if (email) {
    brokerQuery = `
    SELECT * FROM brokers where email=$1
    `;
    values.push(email);
  } else if (id) {
    brokerQuery = `
    SELECT * FROM brokers where id=$1
    `;
    values.push(id);
  } else {
    throw new Error("Email or ID must be provided");
  }
  try {
    const result = await db.query(brokerQuery, values);
    return result.rows[0] || null;
  } catch (error) {
    console.error("Error checking user:", error);
    throw error;
  }
};

export const verifyAccount = async (id) => {
  const brokerQuery = `
    UPDATE brokers
    SET isverified = true
    WHERE id = $1
    RETURNING *
  `;
  try {
    const result = await db.query(brokerQuery, [id]);
    return result.rows[0] || null;
  } catch (error) {
    console.error("Error verifying account:", error);
    throw error;
  }
};

export const getAllUsers = async () => {
  const brokerQuery = `
 SELECT 
  b.id AS broker_id,
  b.name AS broker_name,
  b.email AS broker_email,
  COALESCE(
    JSON_AGG(
      DISTINCT JSONB_BUILD_OBJECT(
        'id', c.id,
        'name', c.name,
        'email', c.email,
        'gstin', c.gstin,
        'type', c.type,
        'created_at', c.created_at
      )
    ) FILTER (WHERE c.id IS NOT NULL),
    '[]'
  ) AS customers
FROM brokers b
LEFT JOIN customers c ON c.broker_id = b.id
GROUP BY b.id, b.name, b.email
ORDER BY b.name;
  `;
  //   const brokerQuery = `
  //   SELECT
  //   b.id AS broker_id,
  //   b.name AS broker_name,
  //   b.email AS broker_email,
  //   COUNT(c.id) AS customer_count
  // FROM brokers b
  // LEFT JOIN customers c ON c.broker_id = b.id
  // GROUP BY b.id
  // ORDER BY customer_count DESC;
  //   `;
  try {
    const result = await db.query(brokerQuery);
    return result.rows || [];
  } catch (error) {
    console.log(error);
    return [];
  }
};
