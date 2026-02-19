# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## IMPORTANT: Docs-First Rule

**Before generating any code, Claude Code MUST first check the `/docs` directory for relevant documentation.** If a docs file exists that covers the feature, library, or pattern being implemented, it must be read and followed. The docs files are the source of truth for how things should be built in this project.

- /docs/ui.md

## Project Overview

Lifting Diary — a Next.js 16 application using the App Router, React 19, TypeScript, and Tailwind CSS v4. Currently a fresh scaffold from `create-next-app`.

## Commands

- `npm run dev` — Start development server (http://localhost:3000)
- `npm run build` — Production build
- `npm start` — Serve production build
- `npm run lint` — Run ESLint

No test runner is configured yet.

## Architecture

- **Next.js App Router** with file-based routing in `app/`
- **Server Components by default** — all components are RSC unless marked `"use client"`
- **Tailwind CSS v4** via `@tailwindcss/postcss` PostCSS plugin
- **Path alias**: `@/*` maps to the project root
- **ESLint**: flat config (v9) with `next/core-web-vitals` and `next/typescript` rulesets
- **TypeScript**: strict mode enabled, target ES2017

## Authentication (Clerk)

- **@clerk/nextjs** — authentication via Clerk
- `proxy.ts` at project root uses `clerkMiddleware()` from `@clerk/nextjs/server`
- `<ClerkProvider>` wraps the app in `app/layout.tsx`
- Clerk components used: `<SignInButton>`, `<SignUpButton>`, `<UserButton>`, `<SignedIn>`, `<SignedOut>`
- Use `auth()` from `@clerk/nextjs/server` (async/await) for server-side auth checks
- Environment variables in `.env.local`: `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`
