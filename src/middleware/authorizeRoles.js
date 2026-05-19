const jwt = require('jsonwebtoken');

const authorizeRolesMiddleware = (...allowedRoles) => {
    return (req, res, next) => {
        
        if (!req.user || !req.user.roles ) {
            console.log(req.user)
            return res.status(403).json({msg:"Access denied !"})
        }

        const hasPermission = req.user.roles.some(role => allowedRoles.includes(role));
        if (!hasPermission) {
            console.log('hasPermission', req.user.roles)
            return res.status(403).json({msg:"Access denied !"})
        }
        next();
   };
};

module.exports = authorizeRolesMiddleware;