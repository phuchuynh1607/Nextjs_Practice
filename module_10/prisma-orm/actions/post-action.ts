"use server";
import { prisma } from "@/lib/db";

export const createPost = async (formData: FormData) => {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  if (!title) return;

  const post = await prisma.post.create({
    data: {
      title,
      content,
    },
  });
  return post;
};
export const getAllPosts = async () => {
  const posts = await prisma.post.findMany({
    orderBy: {
      updatedAt: "desc",
    },
  });
  return posts;
};
export const getPostById = async (id: string) => {
  const post = await prisma.post.findUnique({
    where: {
      id,
    },
  });
  return post;
};
export const deletePostById = async (id: string) => {
  await prisma.post.delete({
    where: {
      id,
    },
  });
  return {
    message: "Post deleted successfully",
  };
};
export const updatePostById = async (id: string, formData: FormData) => {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  if (!title) return;

  const updatedPost = await prisma.post.update({
    where: {
      id: id,
    },
    data: {
      title,
      content,
    },
  });
  return updatedPost;
};
