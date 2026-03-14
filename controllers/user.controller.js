import User from "../models/user.model.js";
import { catchAsync } from "../utils/utils.js";

const getUsers = catchAsync(async (req, res) => {
    // console.log(req.user);
    const users = await User.find();
    res.status(200).json({
        success: true,
        data: users
    });

});

export { getUsers };