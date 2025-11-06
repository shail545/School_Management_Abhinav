    # Jira-Style Task List (Backlog → In Progress → Done)

## EPIC-1: Core Setup
- TASK-1: Initialize Vite + React with Tailwind [Backend: N/A]
- TASK-2: Initialize Spring Boot + MongoDB + Security skeleton
- TASK-3: Dockerfiles for FE & BE, docker-compose with Mongo

## EPIC-2: Auth & Roles
- TASK-4: Implement JWT login (`/api/auth/login`) and register (admin)
- TASK-5: Protect student/teacher/admin routes in backend
- TASK-6: Frontend auth context + ProtectedRoute component

## EPIC-3: School Modules
- TASK-7: Student model + CRUD (Mongo) + list UI
- TASK-8: Courses/classes schema + basic UI
- TASK-9: Notices/events module (list + create for admin)

## EPIC-4: Payments
- TASK-10: Razorpay create-order endpoint
- TASK-11: Frontend checkout flow and post-payment verify call
- TASK-12: Webhook receiver + signature verification
- TASK-13: Generate invoice PDF and store URL/path
- TASK-14: Payment history page with filters

## EPIC-5: UI/UX
- TASK-15: Responsive Navbar + Home + Admissions + Dashboard pages
- TASK-16: Empty states, toasts, error boundaries
- TASK-17: Accessibility pass, semantic headings

## EPIC-6: Production
- TASK-18: Nginx reverse proxy + SSL (Let's Encrypt)
- TASK-19: CI/CD pipeline (build & push Docker images)
- TASK-20: Backup strategy for MongoDB

## EPIC-7: Analytics & Reporting (Optional)
- TASK-21: Mongo aggregations for fee reports
- TASK-22: Export CSV/PDF for admin

> Each task should include Definition of Done, test notes, and demo screenshots.
