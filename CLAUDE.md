# Lattice Subsea Website

## Project Overview
Professional marketing website for Lattice Subsea, a subsea technology company. The site should convey technical precision, deep-sea expertise, and engineering credibility.

## Stack
Use **Next.js + Tailwind CSS + shadcn/ui** unless the user specifies otherwise. This is the recommended stack for this project.

## UI/UX Skill
Always apply the UI/UX Pro Max skill for all design and build tasks. The skill is installed at:
`~/.claude/skills/ui-ux-pro-max/SKILL.md`

When building any page, component, or UI element:
- Read and follow the skill's design rules before generating code
- Use the skill's color palettes, typography pairings, and style guidance
- Apply the UX guidelines (accessibility, touch targets, performance)
- Reference the Next.js stack data from the skill when choosing components and patterns

## Design Direction
- **Tone**: Technical, premium, trustworthy — subsea/offshore industry aesthetic
- **Style suggestions**: Dark mode with deep blues/teals, minimalism or bento grid layouts, subtle depth/shadow effects that evoke underwater environments
- **Avoid**: Overly playful colors, generic stock-photo templates, cluttered layouts

## Key Pages to Build
- Home / Hero
- About / Team
- Products or Services
- Technology / How It Works
- Contact

## Instructions
- Always use TypeScript
- Always use Tailwind for styling (no inline styles, no CSS modules unless necessary)
- Components go in `src/components/`
- Pages go in `src/app/` (Next.js App Router)
- Keep components small and composable
