import { Router } from "express";
import { registerUser, loginUser, logoutUser, changeCurrentPassword, refreshAccessToken, forgetPassword } from "../Controllers/user.controllers.js";
import { verifyJWT } from "../middleware/auth.middleware.js";


const router = Router()

router.route("/register").post(registerUser)
router.route("/login").post(loginUser)
router.route("/logout").post(verifyJWT, logoutUser)
router.route("/change-password").post(verifyJWT, changeCurrentPassword)
router.route("/refresh-token").post(refreshAccessToken)
router.route("/forget-password").post(forgetPassword)


export default router