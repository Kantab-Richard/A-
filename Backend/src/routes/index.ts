import { Router } from "express";

import { adminRouter } from "./admin/index.js";
import { authRouter } from "./auth.routes.js";
import { bookmarkRouter } from "./bookmark.routes.js";
import { courseRouter } from "./course.routes.js";
import { examRouter } from "./exam.routes.js";
import { newsRouter } from "./news.routes.js";
import { quizRouter } from "./quiz.routes.js";
import { referenceRouter } from "./reference.routes.js";
import { resourceRouter } from "./resource.routes.js";
import { tutorialRouter } from "./tutorial.routes.js";
import { userRouter } from "./user.routes.js";

export const apiRouter = Router();

apiRouter.use("/auth", authRouter);
apiRouter.use("/courses", courseRouter);
apiRouter.use("/tutorials", tutorialRouter);
apiRouter.use("/references", referenceRouter);
apiRouter.use("/resources", resourceRouter);
apiRouter.use("/quizzes", quizRouter);
apiRouter.use("/exams", examRouter);
apiRouter.use("/news", newsRouter);
apiRouter.use("/users", userRouter);
apiRouter.use("/bookmarks", bookmarkRouter);
apiRouter.use("/admin", adminRouter);
