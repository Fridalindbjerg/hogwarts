import * as z from "zod";

export const CourseDto = z.object({
  name: z.string(),
  teacher: z.string(),
  students: z.string(),
  type: z.string(),
  level: z.string(),
  school_year: z.number().int(),
});
