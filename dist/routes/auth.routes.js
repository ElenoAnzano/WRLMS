import { Router } from "express";
import { login, register, logout, forgotpassword } from "../controllers/auth.controller.js";
const router = Router();
router.post("/login", login);
router.post("/register", register);
router.post("/logout", logout);
router.post("/forgot-password", forgotpassword);
export default router;
//# sourceMappingURL=auth.routes.js.map