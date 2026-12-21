This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Generate resume content with AI

Send a `PATCH` request to `/api/ai/resumeUpdate/{resumeId}` with the user's `token` cookie. The `task` selects the tool:

```json
{ "task": "skills", "role": "Java Developer" }
```

Other supported payloads:

```json
{ "task": "summary", "role": "Java Developer", "experience": "3 years" }
{ "task": "education_description", "degree": "B.Tech Computer Science", "batch": "2024", "educationIndex": 0 }
{ "task": "project_description", "title": "Inventory API", "techStack": ["Java", "Spring Boot"] }
```

Generated skills are saved as a string array in `skills`. Summary text is saved to the existing `summery` field. Education descriptions update the entry at `educationIndex` (or an existing entry with the matching `degree`). Project descriptions update a project with the same title or create a new project entry.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
