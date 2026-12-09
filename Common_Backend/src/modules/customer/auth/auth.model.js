const connection = require("../../../config/db.config");

const registerCustomerModel = (data) => connection.promise().query(
  `INSERT INTO customers (customer_id, customer_name, email, mobile_number, password)
VALUES (?, ?, ?, ?, ?)`, data
);
const loginCustomerModel = async (email) => {
  const [rows] = await connection.promise().query(
    `SELECT customer_id, customer_name, email, mobile_number, password, account_status FROM customers WHERE email = ? LIMIT 1`, [email]
  );
  return rows[0] || null;
};
module.exports = { registerCustomerModel, loginCustomerModel };
