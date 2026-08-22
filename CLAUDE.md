# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository layout

This directory contains a single project: [`portfolio-frontend-main/`](portfolio-frontend-main/CLAUDE.md) — a Next.js portfolio site (public pages + admin dashboard). See that project's CLAUDE.md for commands and architecture.

It is frontend-only by design: there used to be a separate `portfolio-backend-main` (Express + MongoDB) alongside it, but it has been deleted — the frontend never depended on it for anything still in use, and all site content (profile, projects) now lives in local data files / `localStorage`. Don't reintroduce a backend without confirming with the user first.

Neither this directory nor `portfolio-frontend-main/` is a git repository.
