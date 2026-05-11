import type { Response } from "express";
import { spawn } from "node:child_process";
import { StatusCodes } from "http-status-codes";

import type { AuthenticatedRequest } from "../types/express.js";
import {
  archiveAdminExam,
  archiveAdminNews,
  archiveAdminQuiz,
  archiveAdminResource,
  archiveAdminTutorial,
  createAdminExam,
  createAdminNews,
  createAdminQuiz,
  createAdminResource,
  createAdminTutorial,
  getAdminOverview,
  listAdminApps,
  listAdminExams,
  listAdminNews,
  listAdminQuizzes,
  listAdminResources,
  listAdminTutorials,
  listAdminUsers,
  updateAdminApp,
  updateAdminExam,
  updateAdminNews,
  updateAdminQuiz,
  updateAdminResource,
  updateAdminTutorial,
  updateAdminUser,
} from "../services/admin.service.js";
import {
  archiveAdminCourse,
  createAdminCourse,
  listAdminCourses,
  updateAdminCourse,
} from "../services/course.service.js";

export async function getAdminAnalytics(_req: AuthenticatedRequest, res: Response) {
  const data = await getAdminOverview();
  res.status(StatusCodes.OK).json({ success: true, data });
}

export async function getAdminUsers(_req: AuthenticatedRequest, res: Response) {
  const data = await listAdminUsers();
  res.status(StatusCodes.OK).json({ success: true, data });
}

export async function patchAdminUser(req: AuthenticatedRequest, res: Response) {
  const data = await updateAdminUser(String(req.params.id), req.body);
  res.status(StatusCodes.OK).json({ success: true, data });
}

export async function getAdminCourses(_req: AuthenticatedRequest, res: Response) {
  const data = await listAdminCourses();
  res.status(StatusCodes.OK).json({ success: true, data });
}

export async function postAdminCourse(req: AuthenticatedRequest, res: Response) {
  const data = await createAdminCourse(req.body);
  res.status(StatusCodes.CREATED).json({ success: true, data });
}

export async function putAdminCourse(req: AuthenticatedRequest, res: Response) {
  const data = await updateAdminCourse(String(req.params.id), req.body);
  res.status(StatusCodes.OK).json({ success: true, data });
}

export async function deleteAdminCourse(req: AuthenticatedRequest, res: Response) {
  const data = await archiveAdminCourse(String(req.params.id));
  res.status(StatusCodes.OK).json({ success: true, data });
}

export async function getAdminTutorials(_req: AuthenticatedRequest, res: Response) {
  const data = await listAdminTutorials();
  res.status(StatusCodes.OK).json({ success: true, data });
}

export async function postAdminTutorial(req: AuthenticatedRequest, res: Response) {
  const data = await createAdminTutorial(req.body);
  res.status(StatusCodes.CREATED).json({ success: true, data });
}

export async function putAdminTutorial(req: AuthenticatedRequest, res: Response) {
  const data = await updateAdminTutorial(String(req.params.id), req.body);
  res.status(StatusCodes.OK).json({ success: true, data });
}

export async function deleteAdminTutorial(req: AuthenticatedRequest, res: Response) {
  const data = await archiveAdminTutorial(String(req.params.id));
  res.status(StatusCodes.OK).json({ success: true, data });
}

export async function getAdminResources(_req: AuthenticatedRequest, res: Response) {
  const data = await listAdminResources();
  res.status(StatusCodes.OK).json({ success: true, data });
}

export async function postAdminResource(req: AuthenticatedRequest, res: Response) {
  const data = await createAdminResource(req.body);
  res.status(StatusCodes.CREATED).json({ success: true, data });
}

export async function putAdminResource(req: AuthenticatedRequest, res: Response) {
  const data = await updateAdminResource(String(req.params.id), req.body);
  res.status(StatusCodes.OK).json({ success: true, data });
}

export async function deleteAdminResource(req: AuthenticatedRequest, res: Response) {
  const data = await archiveAdminResource(String(req.params.id));
  res.status(StatusCodes.OK).json({ success: true, data });
}

export async function getAdminNewsController(_req: AuthenticatedRequest, res: Response) {
  const data = await listAdminNews();
  res.status(StatusCodes.OK).json({ success: true, data });
}

export async function postAdminNews(req: AuthenticatedRequest, res: Response) {
  const data = await createAdminNews(req.body);
  res.status(StatusCodes.CREATED).json({ success: true, data });
}

export async function putAdminNews(req: AuthenticatedRequest, res: Response) {
  const data = await updateAdminNews(String(req.params.id), req.body);
  res.status(StatusCodes.OK).json({ success: true, data });
}

export async function deleteAdminNewsController(req: AuthenticatedRequest, res: Response) {
  const data = await archiveAdminNews(String(req.params.id));
  res.status(StatusCodes.OK).json({ success: true, data });
}

export async function getAdminQuizzes(_req: AuthenticatedRequest, res: Response) {
  const data = await listAdminQuizzes();
  res.status(StatusCodes.OK).json({ success: true, data });
}

export async function postAdminQuiz(req: AuthenticatedRequest, res: Response) {
  const data = await createAdminQuiz(req.body);
  res.status(StatusCodes.CREATED).json({ success: true, data });
}

export async function putAdminQuiz(req: AuthenticatedRequest, res: Response) {
  const data = await updateAdminQuiz(String(req.params.id), req.body);
  res.status(StatusCodes.OK).json({ success: true, data });
}

export async function deleteAdminQuiz(req: AuthenticatedRequest, res: Response) {
  const data = await archiveAdminQuiz(String(req.params.id));
  res.status(StatusCodes.OK).json({ success: true, data });
}

export async function getAdminExams(_req: AuthenticatedRequest, res: Response) {
  const data = await listAdminExams();
  res.status(StatusCodes.OK).json({ success: true, data });
}

export async function postAdminExam(req: AuthenticatedRequest, res: Response) {
  const data = await createAdminExam(req.body);
  res.status(StatusCodes.CREATED).json({ success: true, data });
}

export async function putAdminExam(req: AuthenticatedRequest, res: Response) {
  const data = await updateAdminExam(String(req.params.id), req.body);
  res.status(StatusCodes.OK).json({ success: true, data });
}

export async function deleteAdminExam(req: AuthenticatedRequest, res: Response) {
  const data = await archiveAdminExam(String(req.params.id));
  res.status(StatusCodes.OK).json({ success: true, data });
}

export async function getAdminApps(_req: AuthenticatedRequest, res: Response) {
  const data = await listAdminApps();
  res.status(StatusCodes.OK).json({ success: true, data });
}

export async function patchAdminApp(req: AuthenticatedRequest, res: Response) {
  const data = await updateAdminApp(String(req.params.id), req.body);
  res.status(StatusCodes.OK).json({ success: true, data });
}

export async function postAdminRunPython(req: AuthenticatedRequest, res: Response) {
  const code = String(req.body.code ?? "");

  const result = await new Promise<{ stdout: string; stderr: string; exitCode: number | null }>((resolve) => {
    const child = spawn("python", ["-I", "-c", code], {
      env: {
        ...process.env,
        PYTHONIOENCODING: "utf-8",
      },
    });

    let stdout = "";
    let stderr = "";
    let settled = false;

    const finish = (payload: { stdout: string; stderr: string; exitCode: number | null }) => {
      if (settled) return;
      settled = true;
      resolve(payload);
    };

    const timeout = setTimeout(() => {
      child.kill();
      finish({
        stdout,
        stderr: stderr || "Python execution timed out after 5 seconds.",
        exitCode: null,
      });
    }, 5000);

    child.stdout.on("data", (chunk) => {
      stdout += String(chunk);
      if (stdout.length > 12000) {
        stdout = `${stdout.slice(0, 12000)}\n...[truncated]`;
      }
    });

    child.stderr.on("data", (chunk) => {
      stderr += String(chunk);
      if (stderr.length > 12000) {
        stderr = `${stderr.slice(0, 12000)}\n...[truncated]`;
      }
    });

    child.on("close", (exitCode) => {
      clearTimeout(timeout);
      finish({ stdout, stderr, exitCode });
    });

    child.on("error", (error) => {
      clearTimeout(timeout);
      finish({
        stdout,
        stderr: error.message,
        exitCode: 1,
      });
    });
  });

  res.status(StatusCodes.OK).json({
    success: true,
    data: result,
  });
}
