import db from "../config/db.js";

export const createCustomerTable = async () => {
  const customerQuery = `
     CREATE EXTENSION IF NOT EXISTS "pgcrypto";
     CREATE TYPE customer_type as ENUM ('importer','exporter');
    CREATE TABLE IF NOT EXISTS customers(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    email VARCHAR(200) UNIQUE NOT NULL,
    gstin VARCHAR(15) UNIQUE NOT NULL,
    type customer_type NOT NULL,
    broker_id UUID REFERENCES brokers(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    `;
  try {
    await db.query(customerQuery);
    console.log("customer table created");
  } catch (error) {
    console.log(error);
  }
};

export const createCustomerByBroker = async (
  name,
  email,
  gstin,
  type,
  brokerId
) => {
  const customerQuery = `
    INSERT INTO customers(name,email,gstin,type, broker_id)
    VALUES($1, $2, $3, $4, $5)
    RETURNING *
    `;
  const values = [name, email, gstin, type, brokerId];
  try {
    const result = await db.query(customerQuery, values);
    return result.rows[0] || null;
  } catch (error) {
    console.log(error);
  }
};

export const getCustomerByBroker = async (brokerId, page = 1, limit = 10) => {
  const offset = (page - 1) * limit;
  const customerQuery = `
    SELECT * FROM customers
    WHERE broker_id = $1
    ORDER BY created_at DESC
    LIMIT $2 OFFSET $3
  `;
  const countQuery = `
    SELECT COUNT(*) FROM customers
    WHERE broker_id = $1
  `;
  try {
    const result = await db.query(customerQuery, [brokerId, limit, offset]);
    const countResult = await db.query(countQuery, [brokerId]);
    const totalCount = parseInt(countResult.rows[0].count, 10);
    return {
      customers: result.rows || [],
      totalCount,
    };
  } catch (error) {
    console.log(error);
    return {
      customers: [],
      totalCount: 0,
    };
  }
};

export const getCustomerByIdAndBroker = async (customerId, brokerId) => {
  const query = `
    SELECT * FROM customers
    WHERE id = $1 AND broker_id = $2
  `;
  try {
    const result = await db.query(query, [customerId, brokerId]);
    return result.rows[0] || null;
  } catch (error) {
    console.error("Error fetching customer:", error);
    return null;
  }
};
