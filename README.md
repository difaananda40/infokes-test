# Infokes - Folder Management System

A modern full-stack application for managing nested folder structures with real-time updates, built with cutting-edge technologies and a focus on performance and scalability.

## 🚀 Tech Stack

### Frontend
- **[Nuxt 4](https://nuxt.com/)** - Vue 3 meta-framework for production-grade applications
- **[Vue 3](https://vuejs.org/)** - Progressive JavaScript framework
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework

### Backend
- **[Elysia](https://elysiajs.com/)** - Fast, ergonomic Bun web framework
- **[Elysia RPC](https://elysiajs.com/docs/plugins/rpc)** - Type-safe client-server communication
- **[Drizzle ORM](https://orm.drizzle.team/)** - Lightweight and performant ORM

### Infrastructure
- **[PostgreSQL 15](https://www.postgresql.org/)** - Reliable, powerful open-source relational database
- **[Turborepo](https://turbo.build/repo)** - High-performance build system for monorepos
- **[Docker Compose](https://docs.docker.com/compose/)** - Multi-container Docker applications
- **[Bun](https://bun.sh/)** - Fast JavaScript runtime and package manager


## ⚡ Quick Start

### Prerequisites
- **Bun** >= 1.3.0 - Install from [bun.sh](https://bun.sh)
- **Docker & Docker Compose** - For containerized development/production
- **Node.js** >= 18 - For CI/CD systems that don't use Bun

### 1. Clone & Setup
```bash
git clone https://github.com/yourusername/infokes-test.git
cd infokes-test
docker-compose up -d
```

Services will be available at:
- Frontend: http://localhost:3001
- Backend: http://localhost:3000
- Database: localhost:5432
