import { NextResponse } from "next/server";
import { getBlogs, saveBlogs, Blog } from "../lib/storage";

export async function GET() {
  return NextResponse.json(getBlogs(), { status: 200 });
}

export async function POST(request: Request) {
  try {
    const { title, content } = await request.json();
    if (!title || !content) {
      return NextResponse.json(
        { error: "Title and content fields are mandatory" },
        { status: 400 },
      );
    }

    const blogs = getBlogs();
    const newBlog: Blog = { id: Date.now().toString(), title, content };
    blogs.push(newBlog);
    saveBlogs(blogs);

    return NextResponse.json(
      { message: "Resource created", data: newBlog },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { error: "Malformed request structure" },
      { status: 500 },
    );
  }
}
