import { zValidator } from "zValidator";

import * as questionRepository from "../repositories/questionRepository.js";
import { questionValidator } from "../validators.js";

const createQuestionForCourse = [
  zValidator("json", questionValidator),
  async (c) => {
    const courseId = Number(c.req.param("id"));
    const questionData = await c.req.valid("json");
    questionData.course_id = courseId;
    const question = await questionRepository.createQuestion(questionData);
    return c.json(question);
  },
];

const getQuestionsByCourseId = async (c) => {
  const courseId = Number(c.req.param("id"));
  const questions = await questionRepository.getQuestionsByCourseId(courseId);
  return c.json(questions);
};

const upvoteQuestion = async (c) => {
  const courseId = Number(c.req.param("id"));
  const questionId = Number(c.req.param("qId"));
  const question = await questionRepository.upvoteQuestion(
    courseId,
    questionId
  );
  return c.json(question);
};

const deleteQuestion = async (c) => {
  const courseId = Number(c.req.param("id"));
  const questionId = Number(c.req.param("qId"));
  const success = await questionRepository.deleteQuestion(courseId, questionId);
  return c.json({ success });
};

export {
  createQuestionForCourse,
  getQuestionsByCourseId,
  upvoteQuestion,
  deleteQuestion,
};
