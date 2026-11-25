import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const projects = defineCollection({loader:glob({pattern:'**/*.md',base:'./src/content/projects'}),schema:z.object({title:z.string(),number:z.number(),category:z.string(),summary:z.string(),image:z.string(),alt:z.string()})});
export const collections={projects};
