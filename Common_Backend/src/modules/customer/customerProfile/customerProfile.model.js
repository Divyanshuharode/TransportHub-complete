const connection = require("../../../config/db.config");
const generateUUID = require("../../../utility/uuid");


const getCustomerProfileModel = async (customerId) => {

    const [result] = await connection.promise().query(
        `SELECT * FROM customer_profile WHERE customer_id = ?`,
        [customerId]
    );

    return result[0] || null;
};


const updateCustomerProfileImageModel = async (customerId, imageUrl, publicId) => {

    const conn = await connection.promise().getConnection();

    try {

        await conn.beginTransaction();

        const [result] = await conn.query(
            `SELECT profile_id, profile_image_public_id
             FROM customer_profile
             WHERE customer_id = ?
             LIMIT 1`,
            [customerId]
        );

        const oldImage = result[0] || null;

        if (oldImage) {

            await conn.query(
                `UPDATE customer_profile
                 SET profile_image = ?, profile_image_public_id = ?
                 WHERE customer_id = ?`,
                [imageUrl, publicId, customerId]
            );

        } else {

            await conn.query(
                `INSERT INTO customer_profile
                 (profile_id, customer_id, profile_image, profile_image_public_id)
                 VALUES (?, ?, ?, ?)`,
                [generateUUID(), customerId, imageUrl, publicId]
            );

        }

        await conn.commit();

        return oldImage;

    } catch (error) {

        await conn.rollback();
        throw error;

    } finally {
        conn.release();
    }
};


module.exports = {
    getCustomerProfileModel,
    updateCustomerProfileImageModel
};