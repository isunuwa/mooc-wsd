import { zValidator } from "zValidator";

import * as courseRepository from "../repositories/courseRepository.js";
import { courseValidator } from "../validators.js";

const createCourse = [
  zValidator("json", courseValidator),
  async (c) => {
    const course = await c.req.valid("json");
    return c.json(await courseRepository.createCourse(course));
  },
];

const getAllCourses = async (c) => {
  return c.json(await courseRepository.getAllCourses());
};

const getCourseById = async (c) => {
  const id = Number(c.req.param("id"));
  return c.json(await courseRepository.getCourseById(id));
};

const deleteCourse = async (c) => {
  const id = Number(c.req.param("id"));
  return c.json(await courseRepository.deleteCourse(id));
};

export { createCourse, getAllCourses, getCourseById, deleteCourse };
