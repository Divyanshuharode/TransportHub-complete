
const connection = require("../../../config/db.config");

const checkProfileExistModel = async (transporterId) => {
    const [result] = await connection.promise().query(
        `SELECT profile_id FROM transporter_profile WHERE transporter_id = ?`,
        [transporterId]
    );

    return result.length > 0;
};


const saveProfileDetealModel = async (data) => {

    const { profile, address } = data;
    const conn = await connection.promise().getConnection();

    try {
        await conn.beginTransaction();

        await conn.query(
            `INSERT INTO transporter_profile
            (
                profile_id, transporter_id, company_name, owner_name,
                profile_image, profile_image_public_id,
                aadhar_image, aadhar_image_public_id,
                pancard_image, pancard_image_public_id,
                address, landmark, city, state, pincode
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                profile.profile_id,
                profile.transporter_id,
                profile.company_name,
                profile.owner_name,
                profile.profile_image,
                profile.profile_image_public_id,
                profile.aadhar_image,
                profile.aadhar_image_public_id,
                profile.pancard_image,
                profile.pancard_image_public_id,
                address.address,
                address.landmark,
                address.city,
                address.state,
                address.pincode
            ]
        );

        await conn.query(
            `UPDATE transporters
            SET profile_status = 'PENDING',
                profile_rejection_reason = NULL
            WHERE transporter_id = ?`,
            [profile.transporter_id]
        );

        await conn.commit();
        return true;

    } catch (error) {
        await conn.rollback();
        throw error;
    } finally {
        conn.release();
    }
};


const getProfileDetealModel = async (transporterId) => {

    const [result] = await connection.promise().query(
        `SELECT
            tp.profile_id, tp.transporter_id, tp.company_name, tp.owner_name,
            tp.profile_image, tp.profile_image_public_id,
            tp.aadhar_image, tp.aadhar_image_public_id,
            tp.pancard_image, tp.pancard_image_public_id,
            tp.address, tp.landmark, tp.city, tp.state, tp.pincode,
            t.email, t.mobile_number, t.profile_status, t.profile_rejection_reason
        FROM transporter_profile tp
        INNER JOIN transporters t
        ON tp.transporter_id = t.transporter_id
        WHERE tp.transporter_id = ?`,
        [transporterId]
    );

    return result[0] || null;
};


const getTransporterProfileStatusModel = (transporterId) => {

    return new Promise((resolve, reject) => {
        connection.query(
            "SELECT profile_status FROM transporters WHERE transporter_id = ?",
            [transporterId],
            (error, result) => {
                if (error) return reject(error);
                resolve(result[0]);
            }
        );
    });
};


const updateProfileModel = async (transporterId, data) => {

    const conn = await connection.promise().getConnection();

    try {
        await conn.beginTransaction();

        await conn.query(
            `UPDATE transporter_profile
            SET
                company_name = ?, owner_name = ?,
                profile_image = ?, profile_image_public_id = ?,
                aadhar_image = ?, aadhar_image_public_id = ?,
                pancard_image = ?, pancard_image_public_id = ?,
                address = ?, landmark = ?, city = ?, state = ?, pincode = ?
            WHERE transporter_id = ?`,
            [
                data.company_name,
                data.owner_name,
                data.profile_image,
                data.profile_image_public_id,
                data.aadhar_image,
                data.aadhar_image_public_id,
                data.pancard_image,
                data.pancard_image_public_id,
                data.address,
                data.landmark,
                data.city,
                data.state,
                data.pincode,
                transporterId
            ]
        );

        // Sirf rejected profile dobara approval ke liye jayegi
        if (data.profile_status === "REJECTED") {
            await conn.query(
                `UPDATE transporters
                SET profile_status = 'PENDING',
                    profile_rejection_reason = NULL
                WHERE transporter_id = ?`,
                [transporterId]
            );
        }

        await conn.commit();
        return true;

    } catch (error) {
        await conn.rollback();
        throw error;
    } finally {
        conn.release();
    }
};


module.exports = {
    saveProfileDetealModel,
    checkProfileExistModel,
    getProfileDetealModel,
    getTransporterProfileStatusModel,
    updateProfileModel
};
