import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "data", "blogs.json");

export interface Blog {
  id: string;
  title: string;
  content: string;
}

export function getBlogs(): Blog[] {
  try {
    const fileData = fs.readFileSync(filePath, "utf8");
    return JSON.parse(fileData);
  } catch {
    return [];
  }
}

export function saveBlogs(blogs: Blog[]): void {
  fs.writeFileSync(filePath, JSON.stringify(blogs, null, 2), "utf8");
}
