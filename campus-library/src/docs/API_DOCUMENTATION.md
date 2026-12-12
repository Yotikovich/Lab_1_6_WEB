# Campus Library API

All `/api/library` routes require `Authorization: Bearer <token>`.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Sign in and receive a JWT |
| GET | `/api/auth/me` | Current account |
| GET | `/api/library/stats` | Dashboard counters |
| GET | `/api/library/books?page=1&search=` | Paginated book list |
| POST / PUT / DELETE | `/api/library/books` and `/:id` | Book management |
| GET / POST | `/api/library/members` | Member list and creation |
| GET / POST | `/api/library/loans` | Loan list and checkout |
| PATCH | `/api/library/loans/:id/return` | Return a book |
| GET | `/api/library/categories` | Book categories |

The server emits `library:changed` over Socket.IO when a book or loan changes.
