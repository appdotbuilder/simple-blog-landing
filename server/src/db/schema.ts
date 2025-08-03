
import { serial, text, pgTable, timestamp, boolean } from 'drizzle-orm/pg-core';

export const blogPostsTable = pgTable('blog_posts', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  content: text('content').notNull(),
  excerpt: text('excerpt'), // Nullable by default
  slug: text('slug').notNull().unique(), // Unique slug for SEO-friendly URLs
  published: boolean('published').notNull().default(false),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

export const blogInfoTable = pgTable('blog_info', {
  id: serial('id').primaryKey(),
  blog_title: text('blog_title').notNull(),
  blog_description: text('blog_description').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// TypeScript types for the table schemas
export type BlogPost = typeof blogPostsTable.$inferSelect;
export type NewBlogPost = typeof blogPostsTable.$inferInsert;
export type BlogInfo = typeof blogInfoTable.$inferSelect;
export type NewBlogInfo = typeof blogInfoTable.$inferInsert;

// Export all tables for proper query building
export const tables = { 
  blogPosts: blogPostsTable,
  blogInfo: blogInfoTable
};
