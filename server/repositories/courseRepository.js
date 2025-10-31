import postgres from "postgres";

const sql = postgres();

const createCourse = async (courseData) => {
  const { name } = courseData;
  const result = await sql`
    INSERT INTO courses (name)
    VALUES (${name})
    RETURNING *;
  `;
  return result[0];
};

const getAllCourses = async () => {
  const result = await sql`
    SELECT * FROM courses;
  `;
  return result;
};

const getCourseById = async (id) => {
  const result = await sql`
    SELECT * FROM courses WHERE id = ${id};
  `;
  return result[0];
};

const deleteCourse = async (id) => {
  const result = await sql`
    DELETE FROM courses WHERE id = ${id}  RETURNING *;
  `;
  return result.length > 0;
};

export { createCourse, getAllCourses, getCourseById, deleteCourse };
