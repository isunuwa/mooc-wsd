import { Hono } from "@hono/hono";
import * as courseController from "./controllers/courseController.js";
import * as questionController from "./controllers/questionController.js";

const app = new Hono();

app.get("/api/courses", courseController.getAllCourses);
app.get("/api/courses/:id", courseController.getCourseById);
app.post("/api/courses", ...courseController.createCourse);
app.delete("/api/courses/:id", courseController.deleteCourse);

app.get(
  "/api/courses/:id/questions",
  questionController.getQuestionsByCourseId
);
app.post(
  "/api/courses/:id/questions",
  ...questionController.createQuestionForCourse
);
app.post(
  "/api/courses/:id/questions/:qId/upvote",
  questionController.upvoteQuestion
);
app.delete(
  "/api/courses/:id/questions/:qId",
  questionController.deleteQuestion
);

export default app;
