
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import { catchAsync } from "../utils/utils.js";

const Protect = catchAsync(async (req, res, next) => {
    // take the token from the header
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
        throw new Error("Unauthorized");
    }

    // verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded) {
        throw new Error("Invalid token");
    }

    const user = await User.findById(decoded.id);

    if (!user) {
        throw new Error("User not found");
    }

    req.user = user;

    next()
});

export default Protect;