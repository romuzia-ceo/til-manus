import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Projects router
  projects: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      const { getProjectsByUserId } = await import('./db');
      return getProjectsByUserId(ctx.user.id);
    }),
    create: protectedProcedure
      .input(z.object({
        name: z.string().min(1),
        description: z.string().optional(),
        githubRepo: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const { createProject } = await import('./db');
        return createProject({ ...input, ownerId: ctx.user.id });
      }),
    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        name: z.string().min(1).optional(),
        description: z.string().optional(),
        status: z.enum(['active', 'archived', 'completed']).optional(),
      }))
      .mutation(async ({ input }) => {
        const { updateProject } = await import('./db');
        const { id, ...data } = input;
        return updateProject(id, data);
      }),
    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const { deleteProject } = await import('./db');
        return deleteProject(input.id);
      }),
  }),

  // Tasks router
  tasks: router({
    listByProject: protectedProcedure
      .input(z.object({ projectId: z.number() }))
      .query(async ({ input }) => {
        const { getTasksByProjectId } = await import('./db');
        return getTasksByProjectId(input.projectId);
      }),
    create: protectedProcedure
      .input(z.object({
        title: z.string().min(1),
        description: z.string().optional(),
        projectId: z.number(),
        priority: z.enum(['low', 'medium', 'high', 'urgent']).default('medium'),
        assignedTo: z.number().optional(),
        dueDate: z.date().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const { createTask } = await import('./db');
        return createTask({ ...input, createdBy: ctx.user.id });
      }),
    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().min(1).optional(),
        description: z.string().optional(),
        status: z.enum(['backlog', 'todo', 'in_progress', 'review', 'done', 'blocked']).optional(),
        priority: z.enum(['low', 'medium', 'high', 'urgent']).optional(),
        assignedTo: z.number().optional(),
        dueDate: z.date().optional(),
      }))
      .mutation(async ({ input }) => {
        const { updateTask } = await import('./db');
        const { id, ...data } = input;
        return updateTask(id, data);
      }),
    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const { deleteTask } = await import('./db');
        return deleteTask(input.id);
      }),
  }),

  // Chat router
  chat: router({
    send: protectedProcedure
      .input(z.object({
        message: z.string().min(1),
        projectId: z.number().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const { invokeLLM } = await import('./_core/llm');
        const { createChatMessage } = await import('./db');
        
        // Save user message
        await createChatMessage({
          userId: ctx.user.id,
          projectId: input.projectId,
          role: 'user',
          content: input.message,
        });
        
        // Call OpenAI
        const response = await invokeLLM({
          messages: [
            { role: 'system', content: 'You are a helpful assistant for developers. Help them with code, tasks, and project management.' },
            { role: 'user', content: input.message },
          ],
        });
        
        const assistantMessage = typeof response.choices[0]?.message?.content === 'string' 
          ? response.choices[0].message.content 
          : 'No response';
        const tokens = response.usage?.total_tokens || 0;
        
        // Save assistant message
        await createChatMessage({
          userId: ctx.user.id,
          projectId: input.projectId,
          role: 'assistant',
          content: assistantMessage,
          tokens,
        });
        
        return { message: assistantMessage, tokens };
      }),
    history: protectedProcedure
      .input(z.object({
        projectId: z.number().optional(),
        limit: z.number().default(50),
      }))
      .query(async ({ ctx, input }) => {
        const { getChatMessagesByUserId, getChatMessagesByProjectId } = await import('./db');
        
        if (input.projectId) {
          return getChatMessagesByProjectId(input.projectId, input.limit);
        }
        return getChatMessagesByUserId(ctx.user.id, input.limit);
      }),
  }),
});

export type AppRouter = typeof appRouter;
