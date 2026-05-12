const Feed = require('../config/db.js')

const getFeed = (req,res) => {
    return res.status(200).json({"msg":"THIS IS YOUR FEED"});
}

module.exports = getFeed;