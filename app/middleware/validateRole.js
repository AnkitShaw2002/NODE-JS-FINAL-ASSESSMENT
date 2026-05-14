const authorize = (...roles) => {
    if (Array.isArray(roles[0])) {
        roles = roles.flat();
    }

    return (req, res, next) => {
        console.log('user role:', req.user.role);
        console.log('Allowed roles:', roles);
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: `Access denied: ${req.user.role} is not authorized to perform this action`,
            });

        }
         next();
    };
};

module.exports=authorize;