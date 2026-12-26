# Muhammad Noor Azami — Portfolio

Personal portfolio built as an **Engineering Dashboard** (GitHub dark theme). Live at [noorazami.me](https://www.noorazami.me).

## Stack

| Layer | Tech |
|---|---|
| Framework | Astro 4 (Static) |
| Styling | Tailwind CSS v3 |
| Icons | Custom `Icon.astro` (inline SVG) |
| Fonts | Inter · Lexend (Google Fonts) |
| Deployment | GitHub Actions → Cloudflare Pages |

## Pages

| Route | Description |
|---|---|
| `/` | Hero, project grid + filter, tech stack, certifications |
| `/projects` | All 10 projects with category filter (DevOps / Dev / IT) |
| `/projects/[slug]` | Individual project detail pages |
| `/experience` | Work timeline + education |
| `/contact` | Contact cards |

## Projects

| Project | Category | Tech |
|---|---|---|
| AWS-HA-Infra | DevOps | Terraform, AWS VPC/ALB/ASG/RDS, Secrets Manager, CloudWatch, FinOps, Trivy, AWS Emulator |
| Central-Infra | DevOps | Kubernetes, Terraform, Helm, Prometheus |
| Go-Lumina | DevOps | Go, Docker, LRU Cache, Rate Limiting |
| Gopher-Ops | DevOps | Go, Gemini API, Docker SDK, Terraform |
| Infra-Pulse | DevOps | Java 21, Spring Boot, Jenkins, k3d, Grafana |
| Web-Pulse | DevOps | Python, FastAPI, Telegram API |
| Student Talent Profiling | Dev | Flutter, FastAPI, Supabase, Gemini + LangGraph |
| AI Resume Builder | Dev | React 18, FastAPI, Supabase, Gemini AI |
| FinTrack Pro | Dev | Java 21, Spring Boot, React 18, PostgreSQL |
| Home Anywhere | Dev | Next.js 14, Laravel 11, Stripe, Google Calendar |
| DayOne Deploy | IT Support | C#, .NET 10, PowerShell, WMI |

## Dev

```bash
npm install
npm run dev      # localhost:4321
npm run build    # production build
npm run preview  # preview build locally
```

## Structure

```
src/
├── components/shared/Icon.astro   # 22+ inline SVG icons
├── data/
│   ├── devops-engineer.ts         # profile, techStack, certifications, allProjects
│   └── experience.ts              # work experience entries
├── layouts/Layout.astro           # nav, footer, base HTML
├── pages/
│   ├── index.astro
│   ├── projects.astro
│   ├── experience.astro
│   ├── contact.astro
│   └── projects/                  # 10 detail pages
└── styles/global.css              # animations, base styles
public/
├── assets/                        # profile.webp, favicon
└── js/main.js                     # scroll animations, counter
```