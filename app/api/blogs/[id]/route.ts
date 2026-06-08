import { NextResponse } from "next/server";
import { getBlogs, saveBlogs } from "../../lib/storage";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: Request, context: RouteContext) {
  const { id } = await context.params;
  const blog = getBlogs().find((b) => b.id === id);
  if (!blog)
    return NextResponse.json({ error: "Blog not found" }, { status: 404 });
  return NextResponse.json(blog, { status: 200 });
}

export async function PUT(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const { title, content } = await request.json();
    const blogs = getBlogs();
    const idx = blogs.findIndex((b) => b.id === id);

    if (idx === -1)
      return NextResponse.json(
        { error: "Resource not found" },
        { status: 404 },
      );

    blogs[idx] = {
      id,
      title: title || blogs[idx].title,
      content: content || blogs[idx].content,
    };
    saveBlogs(blogs);

    return NextResponse.json(
      { message: "Resource updated", data: blogs[idx] },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { error: "Failed updating resource" },
      { status: 500 },
    );
  }
}

export async function DELETE(request: Request, context: RouteContext) {
  const { id } = await context.params;
  const blogs = getBlogs();
  if (!blogs.some((b) => b.id === id))
    return NextResponse.json({ error: "Resource not found" }, { status: 404 });

  saveBlogs(blogs.filter((b) => b.id !== id));
  return NextResponse.json(
    { message: `Resource ${id} purged successfully` },
    { status: 200 },
  );
}
