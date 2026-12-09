
const connection = require("../../../config/db.config");


const addTransporterModel = (data, cbfn) =>
    connection.query(
        `INSERT INTO transporters
        (transporter_id, transporter_name, email, mobile_number, password, account_status)
        VALUES (?, ?, ?, ?, ?, ?)`,
        data, cbfn
    );


const allTransportersModel = (cbfn) => {

    const sql = `
        SELECT
            transporter_id,
            transporter_name,
            email,
            mobile_number,
            account_status,
            profile_status,
            profile_rejection_reason,
            created_at
        FROM transporters
    `;

    connection.query(sql, cbfn);
};


const transporterStatsModel = (cbfn) =>
    connection.query(
        `SELECT
            COUNT(*) AS totalTransporters,
            COALESCE(SUM(account_status = 'ACTIVE'), 0) AS activeTransporters,
            COALESCE(SUM(account_status = 'INACTIVE'), 0) AS inactiveTransporters
        FROM transporters`,
        cbfn
    );


const updateTransporterModel = (data, cbfn) =>
    connection.query(
        `UPDATE transporters
        SET transporter_name = ?, email = ?, mobile_number = ?
        WHERE transporter_id = ?`,
        data, cbfn
    );


const updateTransporterStatusModel = (data, cbfn) =>
    connection.query(
        `UPDATE transporters
        SET account_status = ?
        WHERE transporter_id = ?`,
        data, cbfn
    );


// Approve Transporter Profile
const approveProfileModel = (transporterId, cbfn) =>
    connection.query(
        `UPDATE transporters
        SET profile_status = 'APPROVED',
            profile_rejection_reason = NULL
        WHERE transporter_id = ?
        AND profile_status = 'PENDING'`,
        [transporterId], cbfn
    );


// Reject Transporter Profile
const rejectProfileModel = (data, cbfn) =>
    connection.query(
        `UPDATE transporters
        SET profile_status = 'REJECTED',
            profile_rejection_reason = ?
        WHERE transporter_id = ?
        AND profile_status = 'PENDING'`,
        data, cbfn
    );


// Get Complete Transporter Profile
const getTransporterProfileDetailsModel = (id, cbfn) => {

    const sql = `
        SELECT
            t.transporter_id,
            t.transporter_name,
            t.email,
            t.mobile_number,
            t.account_status,
            t.profile_status,
            t.profile_rejection_reason,

            tp.profile_id,
            tp.company_name,
            tp.owner_name,
            tp.profile_image,
            tp.profile_image_public_id,
            tp.aadhar_image,
            tp.aadhar_image_public_id,
            tp.pancard_image,
            tp.pancard_image_public_id,

            tp.address,
            tp.landmark,
            tp.city,
            tp.state,
            tp.pincode

        FROM transporters t

        INNER JOIN transporter_profile tp
            ON t.transporter_id = tp.transporter_id

        WHERE t.transporter_id = ?
    `;

    connection.query(sql, [id], cbfn);
};


module.exports = {
    addTransporterModel,
    allTransportersModel,
    transporterStatsModel,
    updateTransporterModel,
    updateTransporterStatusModel,
    approveProfileModel,
    rejectProfileModel,
    getTransporterProfileDetailsModel
};
