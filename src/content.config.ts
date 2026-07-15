import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const courses = defineCollection({
  loader: glob({
    base: "./src/content/courses",
    pattern: "**/course.yaml",
  }),
  schema: ({ image }) => z.object({
    title: z.string(),
    slug: z.string(),
    description: z.string(),
    order: z.number(),
    icon: image().optional(),
    banner: image().optional(),
    
    category: z.string(), // Ejemplo: "Sistemas", "Programación", "Hardware"
    level: z.enum(["Básico", "Intermedio", "Avanzado"]), // Restringe a estos tres valores
    tags: z.array(z.string()).default([]), // Palabras clave: ["linux", "terminal", "os"]
  }),
});
const modules = defineCollection({
  loader: glob({
    base: "./src/content/courses",
    pattern: "**/module.yaml",
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    course: z.string(),
    order: z.number(),
  }),
});

const lessons = defineCollection({
  loader: glob({
    base: "./src/content/courses",
    pattern: "**/lesson.md",
  }),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    slug: z.string(),
    module: z.string(),
    order: z.number(),

    published: z.boolean().default(true),
    duration: z.string().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = {
  courses,
  modules,
  lessons,
};