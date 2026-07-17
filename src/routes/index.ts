import { Router } from "express";
import authRoutes from "@/routes/auth.routes.js"

const router = Router();

router.use("/auth", authRoutes);
router.use("/employee", employeeRoutes);
router.use("/attendance", attendanceRoutes);
router.use("/catalog", catalogRoutes);
router.use("/order", orderRoutes);
router.use("/services", servicesRoutes);
router.use("/inventory", inventoryRoutes);
router.use("/sales", salesRoutes);
router.use("/expenses", expensesRoutes);
router.use("/shift" , shiftRoutes);
router.use("/logs", logsRoutes);
router.use("/dashnboard", dashboardRoutes);
router.use("/reports", reportsRoutes);

export default router;