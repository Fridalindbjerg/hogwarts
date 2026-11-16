import { pool } from "../db.js";

export async function getAllTeachers() {
  const result =
    await pool.query(/*sql*/ `select teachers.id, teachers.name as teachers_name, houses.name as house, teachers.employment_start, teachers.currently_active, teachers.deceased, from teachers 
left join houses on teachers.house_id = houses.id`);
  console.log(result);
  return result.rows;
}

export async function getTeacherById(id) {
  const result = await pool.query(
    /*sql*/ `select teachers.id, teachers.name, teachers.employment_start, teachers.currently_active, teachers.deceased, houses.name as house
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
export async function createTeacher(newteacherData) {
  const result = await pool.query(
    "INSERT INTO teachers (name, house_id, employment_start, currently_active, deceased) VALUES ($1, $2, $3, $4, $5) RETURNING id, name, house_id, employment_start, currently_active, deceased",
    [
      newteacherData.name,
      newteacherData.house_id,
      newteacherData.employment_start,
      newteacherData.currently_active,
      newteacherData.deceased,
    ],
  );
  return result.rows[0];
}

// opdatér m sql
// hvis rækken ikke findes: giv null
// hvis rækken findes, giv det nye resultat
export async function updateTeacher(newTeacherData, id) {
  const result = await pool.query(
    "UPDATE teachers SET name = $1, house_id = $2, employment_start = $3, currently_active = $4, deceased = $5 WHERE id = $6 RETURNING id",
    [
      newTeacherData.name,
      newTeacherData.house_id,
      newTeacherData.employment_start,
      newTeacherData.currently_active,
      newTeacherData.deceased,
      id,
      // retunrere kun id name house fordi vi kalder getById ...
    ],
  );
  if (result.rowCount === 0) return null;
  const updatedId = result.rows[0].id;
  return getTeacherById(updatedId);
}
