// DTO = data trasnfer objects

import * as z from "zod";

export const CreateStudentDto = z.object({
  name: z.string(),
  house: z.int(),
  year: z.int(),
});

export const UpdateStudentDto = z.object({
  name: z.string(),
  house: z.int(),
  year: z.int(),
});
