
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const Admin = require('./models/Admin');

async function resetPassword() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        // Change this to your new private password
        const newPassword = 'madhuri@12345';

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        const admin = await Admin.findOneAndUpdate(
            { username: 'admin' },
            { password: hashedPassword },
            { new: true }
        );

        if (!admin) {
            console.log('Admin account not found!');
            return;
        }

        console.log('Admin password reset successfully!');

    } catch (error) {
        console.log('Error:', error.message);
    } finally {
        await mongoose.disconnect();
    }
}

resetPassword();
