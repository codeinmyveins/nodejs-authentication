const SessionModel = require('../models/Session.model.js')

const getAllSessions = async (req, res) => {
    try {
        const sessions = await SessionModel.find({
            userId: req.user.userId, 
            isRevoked: {$ne: true}
        }).select('-refreshTokenHash -userId');
        
        // mark current session
        const formattedSessions = sessions.map(session => ({
            ...session.toObject(),
            isCurrent: session._id.toString() === req.user.sessionId
        }));

        return res
        .status(200)
        .json({
            msg:"success",
            activeSessions: formattedSessions,
        });
    } catch (error) {
        return res.status(500).json({msg:"Internal Server Error"})
    }
}


const deleteSession = async (req, res) => {
    try {
        const sessionId = req.params.id;
        
        if(!sessionId){
            return res.status(404).json({msg:"invalid session id"})
        }
        
        if(sessionId === req.user.sessionId){
            return res.status(400).json({msg:"use normal log out for current session"})
        }      
        
        // find session
        const session = await SessionModel.findOne({
            userId: req.user.userId,
            _id: sessionId 
        });
        if(!session){
            return res.status(404).json({msg:"session not found"})

        }

        // revoke session
        session.isRevoked = true;
        await session.save();

        return res
        .status(200)
        .json({
            msg:"session logged out",
        });
    } catch (error) {
        return res.status(500).json({msg:"Internal Server Error"})
    }
}

module.exports = {getAllSessions, deleteSession};