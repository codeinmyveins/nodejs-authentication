const mongoose = require('mongoose');

const connectDB = async (url) => {
    try {
        await mongoose.connect(url)
        console.log('DB connected :)')
    } catch (error) {
        console.log('DB Failed to connect :(')
    }
}

module.exports = {
    connectDB
}