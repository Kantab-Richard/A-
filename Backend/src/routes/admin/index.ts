import { Router } from "express";

import {
  deleteAdminExam,
  deleteAdminCourse,
  deleteAdminNewsController,
  deleteAdminQuiz,
  deleteAdminResource,
  deleteAdminTutorial,
  getAdminAnalytics,
  getAdminApps,
  getAdminCourses,
  getAdminExams,
  getAdminNewsController,
  getAdminQuizzes,
  getAdminResources,
  getAdminTutorials,
  getAdminUsers,
  patchAdminApp,
  postAdminRunPython,
  patchAdminUser,
  postAdminCourse,
  postAdminExam,
  postAdminNews,
  postAdminQuiz,
  postAdminResource,
  postAdminTutorial,
  putAdminCourse,
  putAdminExam,
  putAdminNews,
  putAdminQuiz,
  putAdminResource,
  putAdminTutorial,
} from "../../controllers/admin.controller.js";
import { requireAdmin, requireAuth, requireStaff } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import { asyncHandler } from "../../utils/async-handler.js";
import {
  adminAppUpdateSchema,
  adminCourseSchema,
  adminExamSchema,
  adminNewsSchema,
  adminPythonRunSchema,
  adminQuizSchema,
  adminResourceSchema,
  adminTutorialSchema,
  adminUserUpdateSchema,
} from "../../validators/admin.validator.js";

export const adminRouter = Router();

adminRouter.use(requireAuth);

adminRouter.get("/health", (_req, res) => {
  res.json({ success: true, message: "Admin route group ready" });
});

adminRouter.get("/analytics", requireAdmin, asyncHandler(getAdminAnalytics));

adminRouter.get("/users", requireAdmin, asyncHandler(getAdminUsers));
adminRouter.patch("/users/:id", requireAdmin, validate(adminUserUpdateSchema), asyncHandler(patchAdminUser));

adminRouter.get("/courses", requireStaff, asyncHandler(getAdminCourses));
adminRouter.post("/courses", requireStaff, validate(adminCourseSchema), asyncHandler(postAdminCourse));
adminRouter.put("/courses/:id", requireStaff, validate(adminCourseSchema), asyncHandler(putAdminCourse));
adminRouter.delete("/courses/:id", requireStaff, asyncHandler(deleteAdminCourse));

adminRouter.get("/tutorials", requireStaff, asyncHandler(getAdminTutorials));
adminRouter.post("/tutorials", requireStaff, validate(adminTutorialSchema), asyncHandler(postAdminTutorial));
adminRouter.put("/tutorials/:id", requireStaff, validate(adminTutorialSchema), asyncHandler(putAdminTutorial));
adminRouter.delete("/tutorials/:id", requireStaff, asyncHandler(deleteAdminTutorial));

adminRouter.get("/resources", requireStaff, asyncHandler(getAdminResources));
adminRouter.post("/resources", requireStaff, validate(adminResourceSchema), asyncHandler(postAdminResource));
adminRouter.put("/resources/:id", requireStaff, validate(adminResourceSchema), asyncHandler(putAdminResource));
adminRouter.delete("/resources/:id", requireStaff, asyncHandler(deleteAdminResource));

adminRouter.get("/news", requireStaff, asyncHandler(getAdminNewsController));
adminRouter.post("/news", requireStaff, validate(adminNewsSchema), asyncHandler(postAdminNews));
adminRouter.put("/news/:id", requireStaff, validate(adminNewsSchema), asyncHandler(putAdminNews));
adminRouter.delete("/news/:id", requireStaff, asyncHandler(deleteAdminNewsController));

adminRouter.get("/quizzes", requireStaff, asyncHandler(getAdminQuizzes));
adminRouter.post("/quizzes", requireStaff, validate(adminQuizSchema), asyncHandler(postAdminQuiz));
adminRouter.put("/quizzes/:id", requireStaff, validate(adminQuizSchema), asyncHandler(putAdminQuiz));
adminRouter.delete("/quizzes/:id", requireStaff, asyncHandler(deleteAdminQuiz));

adminRouter.get("/exams", requireStaff, asyncHandler(getAdminExams));
adminRouter.post("/exams", requireStaff, validate(adminExamSchema), asyncHandler(postAdminExam));
adminRouter.put("/exams/:id", requireStaff, validate(adminExamSchema), asyncHandler(putAdminExam));
adminRouter.delete("/exams/:id", requireStaff, asyncHandler(deleteAdminExam));

adminRouter.get("/apps", requireAdmin, asyncHandler(getAdminApps));
adminRouter.patch("/apps/:id", requireAdmin, validate(adminAppUpdateSchema), asyncHandler(patchAdminApp));
adminRouter.post("/code/run-python", requireStaff, validate(adminPythonRunSchema), asyncHandler(postAdminRunPython));
