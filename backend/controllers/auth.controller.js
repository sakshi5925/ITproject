import * as authService from "../services/auth.service.js";

export const RegisterUser = async (req, res) => {
    try {

        console.log("RegisterUser called with body:", req.body);
        const { token } = await authService.registerUser(req.body);

        res.cookie("token", token, { httpOnly: true });

        res.status(201).json({
            success: true,
            message: "User Registered Successfully",
            token,
        });
    } catch (error) {
        console.error("Error in RegisterUser:", error);

        res.status(error.status || 500).json({
            success: false,
            message: error.message || "Signup failed. Please try again.",
        });
    }
};

export const LoginUser = async (req, res) => {
    try {
        const { token } = await authService.loginUser(req.body);

        res.cookie("token", token, { httpOnly: true });

        res.status(200).json({
            success: true,
            message: "User logged in successfully",
            token,
        });
    } catch (error) {
        console.error("Error in LoginUser:", error);

        res.status(error.status || 500).json({
            success: false,
            message: error.message || "Something went wrong.",
        });
    }
};

export const getUserDetails = async (req, res) => {
    try {
        const user = await authService.getUserDetails(req.params.userId);

        res.status(200).json(user);
    } catch (error) {
        console.error("Error fetching user details:", error);

        res.status(error.status || 500).json({
            success: false,
            message: error.message || "Server error",
        });
    }
};