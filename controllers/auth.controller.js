import User from "../models/user.model.js";
import { catchAsync } from "../utils/utils.js";
import { generateToken } from "../utils/utils.js";



const signUp = catchAsync(async (req, res) => {
    const email = await User.findOne({ email: req.body.email });
    if (email) {
        throw new Error("User already exists");
    }
    const user = await User.create(req.body);
    const token = generateToken(user);
    res.status(201).json({ message: "User created successfully", user, token });

})

const signIn = catchAsync(async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        throw new Error("Email and password are required");
    }
    const user = await User.findOne({ email });
    if (!user) {
        throw new Error("User not found");
    }
    const isPasswordMatch = await user.comparePassword(password);
    if (!isPasswordMatch) {
        throw new Error("Invalid credentials");
    }
    const token = generateToken(user);
    res.status(200).json({ message: "User signed in successfully", user, token });
})




export {
    signUp,
    signIn
}
