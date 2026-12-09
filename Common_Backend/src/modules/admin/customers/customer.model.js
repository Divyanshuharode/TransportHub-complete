
const connection = require("../../../config/db.config");

const getCustomersModel = (cbfn) => {
    const query = "SELECT * FROM customers";
    connection.query(query, cbfn);
};

const totalCustomersModel = (cbfn) => {
    const query = "SELECT COUNT(*) AS totalCustomer FROM customers";
    connection.query(query, cbfn);
};

const activeCustomersModel = (cbfn) => {
    const query = "SELECT COUNT(*) AS activeCustomers FROM customers WHERE account_status = ?";
    connection.query(query, ["ACTIVE"], cbfn);
};

const inActiveCustomersModel = (cbfn) => {
    const query = "SELECT COUNT(*) AS inActiveCustomer FROM customers WHERE account_status = ?";
    connection.query(query, ["INACTIVE"], cbfn);
};

const addCustomerModel = (data, cbfn) => {
    const query = `
        INSERT INTO customers
        (customer_id, customer_name, email, mobile_number, password)
        VALUES (?, ?, ?, ?, ?)
    `;

    connection.query(query, [
        data.customer_id,
        data.customer_name,
        data.email,
        data.mobile_number,
        data.password
    ], cbfn);
};

const getCustomerStatusModel = (customer_id, cbfn) => {
    const query = `
        SELECT customer_name, email, account_status
        FROM customers
        WHERE customer_id = ?
    `;

    connection.query(query, [customer_id], cbfn);
};

const updateCustomerModel = (customer_id, data, cbfn) => {
    const query = `
        UPDATE customers
        SET customer_name = ?, email = ?, mobile_number = ?, account_status = ?
        WHERE customer_id = ?
    `;

    connection.query(query, [
        data.customer_name,
        data.email,
        data.mobile_number,
        data.account_status,
        customer_id
    ], cbfn);
};

const deleteCustomerModel = (customer_id, cbfn) => {
    const query = "DELETE FROM customers WHERE customer_id = ?";
    connection.query(query, [customer_id], cbfn);
};

module.exports = {
    getCustomersModel,
    totalCustomersModel,
    activeCustomersModel,
    inActiveCustomersModel,
    addCustomerModel,
    getCustomerStatusModel,
    updateCustomerModel,
    deleteCustomerModel
};
