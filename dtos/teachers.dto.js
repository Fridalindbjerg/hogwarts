// DTO = data trasnfer objects

import * as z from "zod";

export const UpdateTeacherDto = z.object({
  name: z.string(),
  house_id: z.int(),
  employment_start: z.iso.date(),
  currently_active: z.boolean(),
  deceased: z.boolean(),
});

export const CreateTeacherDto = z.object({
  name: z.string(),
  house_id: z.int(),
  employment_start: z.iso.date(),
  currently_active: z.boolean(),
  deceased: z.boolean(),
});
