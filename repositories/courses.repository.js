import { pool } from "../db.js";

export async function getAllCourses() {
  const result = await pool.query("SELECT * FROM courses");
  console.log(result);
  return result.rows;
}

export async function getCourseById(id) {
  const result = await pool.query("SELECT * FROM courses WHERE id = $1", [id]);
  if (result.rowCount === 0) {
    return null;
  } else {
    return result.rows[0];
  }
}

//create course
// pseudo: insert i tabel. return row [0] (1)
export async function createCourse(newCourseData) {
  const result = await pool.query(
    "INSERT INTO courses (name, teacher, students, type, level, school_year) VALUES ($1, $2, $3, $4, $5, $6) RETURNING name, teacher, students, type, level, school_year, id",
    [
      newCourseData.name,
      newCourseData.teacher,
      newCourseData.students,
      newCourseData.type,
      newCourseData.level,
      newCourseData.school_year,
    ],
  );
  return result.rows[0];
}

//update
export async function updateCourses(newCourseData, id) {
  const result = await pool.query(
    "UPDATE courses SET name = $1, teacher = $2, students = $3, type = $4, level = $5, school_year = $6 WHERE id = $7 RETURNING name, teacher, students, id",
    [
      newCourseData.name,
      newCourseData.teacher,
      newCourseData.students,
      newCourseData.type,
      newCourseData.level,
      newCourseData.school_year,
      id,
    ],
  );
  if (result.rowCount === 0) {
    return null;
  } else {
    return result.rows[0];
  }
}

//Delete course
export async function deleteCourse(id) {
  const result = await pool.query("DELETE FROM courses WHERE id = $1", [id]);
  if (result.rowCount === 0) {
    return null;
  } else {
    return true;
  }
}

//find course
//hvis ikke findes: null
// hvis findes:
//update teacher
//return row [0] = 1
export async function updateTeacherOnCourse(course, id) {
  const result = await pool.query(
    "UPDATE courses SET teacher = $1 WHERE id = $2 RETURNING teacher, id",
    [course.teacher, id],
  );
  if (result.rowCount === 0) {
    return null;
  } else {
    return result.rows[0];
  }
}

export async function addStudentToCourse(body, id) {
  const result = await pool.query(
    "INSERT INTO courses_students (course, student) VALUES ($1, $2) RETURNING course, student ",
    [id, body.student],
  );
  if (result.rowCount === 0) {
    return null;
  } else {
    return result.rows[0];
  }
}

export async function removeStudentFromCourse(body, id) {
  const result = await pool.query(
    "DELETE FROM courses_students WHERE course = $1 and student = $2 RETURNING course, student",
    [id, body.student],
  );
  if (result.rowCount === 0) {
    return null;
  } else {
    return true;
  }
}
