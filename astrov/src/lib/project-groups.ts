import { getCollection } from "astro:content";

export async function getProjectGroups() {
  const projects = (await getCollection("projects")).sort(
    (a, b) => b.data.order - a.data.order,
  );
  return ["Projects", "Posts", "Articles"].map((category) => ({
    title: category,
    id: category.toLowerCase(),
    projects: projects.filter((project) => project.data.category === category),
  }));
}
