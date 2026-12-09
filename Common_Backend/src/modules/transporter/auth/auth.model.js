const connection = require("../../../config/db.config");

const registerTransporterModel = (data, cbfn) => {
    const query = `INSERT INTO transporters (transporter_id , transporter_name, email, mobile_number, password) VALUES (?, ?, ?, ?, ?)`;
    connection.query(query, data, cbfn);
};

const loginTransporterModel = (email, cbfn) => {
    const query = `SELECT t.* , tp.profile_image FROM transporters AS t JOIN transporter_profile AS tp ON t.transporter_id = tp.transporter_id WHERE email = ? `;
    connection.query(query, [email], cbfn)
}


module.exports = { registerTransporterModel, loginTransporterModel };
