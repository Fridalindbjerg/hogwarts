// DTO = data trasnfer objects

import * as z from "zod";

export const CreateStudentDto = z.object({
  name: z.string(),
  house: z.int(),
  year: z.int(),
  birthday: z.iso.date(),
  school_year: z.iso.date(),
});

export const UpdateStudentDto = z.object({
  name: z.string(),
  house: z.int(),
  year: z.int(),
});
