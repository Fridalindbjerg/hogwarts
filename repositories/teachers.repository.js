import { pool } from "../db.js";

export async function getAllTeachers() {
  const result =
    await pool.query(/*sql*/ `select teachers.id, teachers.name as teachers_name, houses.name as house from teachers 
left join houses on teachers.house_id = houses.id`);
  console.log(result);
  return result.rows;
}

export async function getTeacherById(id) {
  const result = await pool.query(
    /*sql*/ `select teachers.id, teachers.name, houses.name as house
   from teachers 
left join houses on teachers.house_id = houses.id where teachers.id = $1`,
    [id],
  );
  if (result.rowCount === 0) {
    return null;
  } else {
    return result.rows[0];
  }
}

//slet hvis id
// man kunne lave find først - men jeg gør ikke
// hvis ingen række, 404 (not found)
// ellers 204 (no content - men positiv fordi i 200-rækken)
export async function deleteTeacher(id) {
  const result = await pool.query("DELETE FROM teachers WHERE id = $1", [id]);
  if (result.rowCount === 0) return null;
  const updatedId = result.rows[0].id;
  return getTeacherById(updatedId);
}

// pseudo: insert i tabel. return row [0] (1)
export async function createTeacher(teacher) {
  const result = await pool.query(
    "INSERT INTO teachers (name, house) VALUES ($1, $2) RETURNING name, house",
    [teacher.name, teacher.house],
  );
  return result.rows[0];
}

// opdatér m sql
// hvis rækken ikke findes: giv null
// hvis rækken findes, giv det nye resultat
export async function updateTeacher(teacher, id) {
  const result = await pool.query(
    "UPDATE teachers SET name = $1, house_id = $2 WHERE id = $3 RETURNING id",
    [teacher.name, teacher.house_id, id],
  );
  if (result.rowCount === 0) return null;
  const updatedId = result.rows[0].id;
  return getTeacherById(updatedId);
}
