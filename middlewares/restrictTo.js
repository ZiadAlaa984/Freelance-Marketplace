const restrictTo = (...roles) => {
    return (req, res, next) => {
        // console.log(req.user);
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: "You do not have permission to perform this action"
            });
        }
        next();
    };
};

export const accountType = (type) => {
    return (req, res, next) => {
        // console.log(req.user);

        if (req.user.accountType !== type) {
            return res.status(403).json({
                success: false,
                message: "You do not have permission to perform this action"
            });
        }
        next();
    };
};

export default restrictTo;
