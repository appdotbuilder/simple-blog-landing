
import { z } from 'zod';

// Blog post schema
export const blogPostSchema = z.object({
  id: z.number(),
  title: z.string(),
  content: z.string(),
  excerpt: z.string().nullable(), // Short description for the post
  slug: z.string(), // URL-friendly version of title
  published: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type BlogPost = z.infer<typeof blogPostSchema>;

// Input schema for creating blog posts
export const createBlogPostInputSchema = z.object({
  title: z.string().min(1, "Title is required"),
  content: z.string().min(1, "Content is required"),
  excerpt: z.string().nullable(),
  slug: z.string().min(1, "Slug is required"),
  published: z.boolean().default(false)
});

export type CreateBlogPostInput = z.infer<typeof createBlogPostInputSchema>;

// Input schema for updating blog posts
export const updateBlogPostInputSchema = z.object({
  id: z.number(),
  title: z.string().optional(),
  content: z.string().optional(),
  excerpt: z.string().nullable().optional(),
  slug: z.string().optional(),
  published: z.boolean().optional()
});

export type UpdateBlogPostInput = z.infer<typeof updateBlogPostInputSchema>;

// Blog info schema for landing page
export const blogInfoSchema = z.object({
  id: z.number(),
  blog_title: z.string(),
  blog_description: z.string(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type BlogInfo = z.infer<typeof blogInfoSchema>;

// Input schema for updating blog info
export const updateBlogInfoInputSchema = z.object({
  blog_title: z.string().optional(),
  blog_description: z.string().optional()
});

export type UpdateBlogInfoInput = z.infer<typeof updateBlogInfoInputSchema>;

// Landing page data schema
export const landingPageDataSchema = z.object({
  blog_info: blogInfoSchema,
  recent_posts: z.array(blogPostSchema)
});

export type LandingPageData = z.infer<typeof landingPageDataSchema>;
