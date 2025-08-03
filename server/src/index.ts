
import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';
import { z } from 'zod';

// Import schemas
import { 
  createBlogPostInputSchema, 
  updateBlogPostInputSchema,
  updateBlogInfoInputSchema
} from './schema';

// Import handlers
import { getLandingPageData } from './handlers/get_landing_page_data';
import { getBlogPosts } from './handlers/get_blog_posts';
import { getBlogPostBySlug } from './handlers/get_blog_post_by_slug';
import { createBlogPost } from './handlers/create_blog_post';
import { updateBlogPost } from './handlers/update_blog_post';
import { getBlogInfo } from './handlers/get_blog_info';
import { updateBlogInfo } from './handlers/update_blog_info';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // Landing page data - blog info + recent posts
  getLandingPageData: publicProcedure
    .query(() => getLandingPageData()),

  // Blog posts management
  getBlogPosts: publicProcedure
    .query(() => getBlogPosts()),

  getBlogPostBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(({ input }) => getBlogPostBySlug(input.slug)),

  createBlogPost: publicProcedure
    .input(createBlogPostInputSchema)
    .mutation(({ input }) => createBlogPost(input)),

  updateBlogPost: publicProcedure
    .input(updateBlogPostInputSchema)
    .mutation(({ input }) => updateBlogPost(input)),

  // Blog info management
  getBlogInfo: publicProcedure
    .query(() => getBlogInfo()),

  updateBlogInfo: publicProcedure
    .input(updateBlogInfoInputSchema)
    .mutation(({ input }) => updateBlogInfo(input)),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`TRPC server listening at port: ${port}`);
}

start();
