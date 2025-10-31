import postgres from "postgres";

const sql = postgres();

const createQuestion = async (questionData) => {
  const { course_id, title, text, upvotes } = questionData;
  const result = await sql`
    INSERT INTO questions (course_id, title, text, upvotes)
    VALUES (${course_id}, ${title}, ${text}, ${upvotes}) 
    RETURNING *;
  `;
  return result[0];
};

const getQuestionsByCourseId = async (courseId) => {
  const result = await sql`
    SELECT * FROM questions WHERE course_id = ${courseId};
  `;
  return result;
};

const upvoteQuestion = async (courseId, questionId) => {
  const result = await sql`
    UPDATE questions
    SET upvotes = upvotes + 1
    WHERE course_id = ${courseId} AND id = ${questionId}
    RETURNING *;
  `;
  return result[0];
};

const deleteQuestion = async (courseId, questionId) => {
  const result = await sql`
    DELETE FROM questions
    WHERE course_id = ${courseId} AND id = ${questionId}
    RETURNING *;
  `;
  return result[0];
};

export {
  createQuestion,
  getQuestionsByCourseId,
  upvoteQuestion,
  deleteQuestion,
};
