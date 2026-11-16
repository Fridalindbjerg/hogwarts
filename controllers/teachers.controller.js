import * as teachersRepository from "../repositories/teachers.repository.js";
import HTTPError from "../errorhandling/HTTPerror.js";
import * as teacherDtos from "../dtos/teachers.dto.js";

export async function getAllTeachers(req, res) {
  const allTeachers = await teachersRepository.getAllTeachers();
  res.json(allTeachers);
}

export async function getTeacherById(req, res) {
  const id = req.params.id;
  const teacher = await teachersRepository.getTeacherById(id);

  if (teacher) {
    res.status(200).json(teacher);
  }
  throw new HTTPError(404, "teacher not found");
}

// fortæl controller om hvad teacher indeholder = body
// hvis det virker: returner den oprettede lærer
//hvis ikke, smid status 500, database error
export async function createTeacher(req, res) {
  const teacher = req.body;
  const newteacherData = teacherDtos.CreateTeacherDto.parse(teacher);
  // hvis active er true OG startdato er efter i dag:
  //   send 400 Bad Request
  // ellers: fortsæt og gem læreren
  //lytter på newteacherData, fordi det er det vi har parset og ikke req.body, som er det rå ikke-parset
  if (
    newteacherData.currently_active === true &&
    new Date(newteacherData.employment_start) > new Date()
  ) {
    throw new HTTPError(400, "date is later than today");
  }
  const result = await teachersRepository.createTeacher(newteacherData);
  res.json(result);
}

// repo kender ikke 404, så den skal vi bruge her, hvis svaret er null og ikke et object
export async function updateTeacher(req, res) {
  const input = req.body;
  const id = req.params.id;

  const newTeacherData = teacherDtos.UpdateTeacherDto.parse(input);
  if (
    newTeacherData.currently_active === true &&
    new Date(newTeacherData.employment_start) > new Date()
  ) {
    throw new HTTPError(400, "date is later than today");
  }
  const result = await teachersRepository.updateTeacher(newTeacherData, id);

  if (result) {
    res.status(200).json(result);
  } else {
    res.sendStatus(404);
  }
}

export async function deleteTeacher(req, res) {
  const id = req.params.id;
  const result = await teachersRepository.deleteTeacher(id);

  if (result.rowCount === 0) return res.sendStatus(404);
  else {
    res.sendStatus(204);
  }
}
