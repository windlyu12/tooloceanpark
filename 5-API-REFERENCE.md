# API REFERENCE
# Newhomes Ocean Park Dashboard

> **Version:** 2.0
> **Updated:** 17/01/2026
> **Base URL:** `/api`

---

# MỤC LỤC

1. [Overview](#1-overview)
2. [Authentication](#2-authentication)
3. [Tasks API](#3-tasks-api)
4. [Sections API](#4-sections-api)
5. [Stats API](#5-stats-api)
6. [Search API](#6-search-api)
7. [Error Handling](#7-error-handling)

---

# 1. OVERVIEW

## 1.1 Base Configuration

| Setting | Value |
|---------|-------|
| Base URL | `/api` |
| Content-Type | `application/json` |
| Authentication | Supabase JWT |
| Rate Limit | 100 requests/minute |

## 1.2 Common Headers

```http
Content-Type: application/json
Authorization: Bearer <supabase_access_token>
```

## 1.3 Response Format

### Success Response
```json
{
  "data": { ... },
  "meta": {
    "total": 100,
    "page": 1,
    "per_page": 20,
    "has_more": true
  }
}
```

### Error Response
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Title is required",
    "details": {
      "field": "title",
      "constraint": "required"
    }
  }
}
```

## 1.4 HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 204 | No Content (Delete success) |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 422 | Validation Error |
| 429 | Rate Limited |
| 500 | Server Error |

---

# 2. AUTHENTICATION

## 2.1 Login

Đăng nhập với email/password.

### Request
```http
POST /api/auth/login
Content-Type: application/json
```

```json
{
  "email": "huanglu@newhomes.vn",
  "password": "********"
}
```

### Response (200 OK)
```json
{
  "data": {
    "user": {
      "id": "usr_001",
      "email": "huanglu@newhomes.vn",
      "name": "Huanglu",
      "role": "admin",
      "avatar_url": null,
      "created_at": "2026-01-01T00:00:00Z"
    },
    "access_token": "eyJhbGciOiJIUzI1NiIs...",
    "refresh_token": "v1.MRjv...",
    "expires_at": 1737158400
  }
}
```

### Errors
| Code | Message |
|------|---------|
| 401 | Invalid email or password |
| 422 | Email is required |

---

## 2.2 Get Current User

Lấy thông tin user đang đăng nhập.

### Request
```http
GET /api/auth/me
Authorization: Bearer <access_token>
```

### Response (200 OK)
```json
{
  "data": {
    "user": {
      "id": "usr_001",
      "email": "huanglu@newhomes.vn",
      "name": "Huanglu",
      "role": "admin",
      "avatar_url": null,
      "created_at": "2026-01-01T00:00:00Z",
      "updated_at": "2026-01-15T10:30:00Z"
    }
  }
}
```

---

## 2.3 Logout

Đăng xuất và invalidate token.

### Request
```http
POST /api/auth/logout
Authorization: Bearer <access_token>
```

### Response (204 No Content)
```
(empty body)
```

---

## 2.4 Refresh Token

Refresh access token.

### Request
```http
POST /api/auth/refresh
Content-Type: application/json
```

```json
{
  "refresh_token": "v1.MRjv..."
}
```

### Response (200 OK)
```json
{
  "data": {
    "access_token": "eyJhbGciOiJIUzI1NiIs...",
    "refresh_token": "v1.NEW...",
    "expires_at": 1737244800
  }
}
```

---

# 3. TASKS API

## 3.1 List Tasks

Lấy danh sách tasks với filters.

### Request
```http
GET /api/tasks
Authorization: Bearer <access_token>
```

### Query Parameters

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| `section_id` | string | - | Filter by section ID |
| `section_slug` | string | - | Filter by section slug (marketing, sales...) |
| `group` | string | - | Filter by group name |
| `phase` | string | - | Filter by phase (Phase 1, Phase 2...) |
| `priority` | string | - | Filter by priority (high, medium, low) |
| `status` | string | - | Filter: `completed`, `pending`, `overdue` |
| `search` | string | - | Search in title, description |
| `due_before` | string | - | ISO date, tasks due before this date |
| `due_after` | string | - | ISO date, tasks due after this date |
| `sort_by` | string | `created_at` | Sort field: `due_date`, `priority`, `created_at` |
| `sort_order` | string | `desc` | Sort order: `asc`, `desc` |
| `page` | number | 1 | Page number |
| `per_page` | number | 20 | Items per page (max 100) |

### Example Request
```http
GET /api/tasks?section_slug=marketing&status=pending&priority=high&sort_by=due_date&sort_order=asc
```

### Response (200 OK)
```json
{
  "data": {
    "tasks": [
      {
        "id": "task_004",
        "title": "Fix mobile responsive",
        "description": "Sửa layout mobile, touch targets",
        "section_id": "sec_001",
        "group": "Website",
        "phase": "Phase 2",
        "is_completed": false,
        "completed_at": null,
        "priority": "high",
        "due_date": "2026-01-20",
        "created_at": "2026-01-17T08:00:00Z",
        "updated_at": "2026-01-17T08:00:00Z",
        "created_by": "usr_001",
        "section": {
          "slug": "marketing",
          "title": "Marketing",
          "icon": "📣"
        }
      },
      {
        "id": "task_005",
        "title": "Chuẩn hóa CTA → Zalo OA",
        "description": "Tất cả CTA dẫn về Zalo OA",
        "section_id": "sec_001",
        "group": "Website",
        "phase": "Phase 2",
        "is_completed": false,
        "completed_at": null,
        "priority": "high",
        "due_date": "2026-01-21",
        "created_at": "2026-01-17T08:00:00Z",
        "updated_at": "2026-01-17T08:00:00Z",
        "created_by": "usr_001",
        "section": {
          "slug": "marketing",
          "title": "Marketing",
          "icon": "📣"
        }
      }
    ]
  },
  "meta": {
    "total": 8,
    "page": 1,
    "per_page": 20,
    "has_more": false
  }
}
```

---

## 3.2 Get Single Task

Lấy chi tiết một task.

### Request
```http
GET /api/tasks/:id
Authorization: Bearer <access_token>
```

### Example
```http
GET /api/tasks/task_004
```

### Response (200 OK)
```json
{
  "data": {
    "task": {
      "id": "task_004",
      "title": "Fix mobile responsive",
      "description": "Sửa layout mobile, touch targets",
      "section_id": "sec_001",
      "group": "Website",
      "phase": "Phase 2",
      "is_completed": false,
      "completed_at": null,
      "priority": "high",
      "due_date": "2026-01-20",
      "created_at": "2026-01-17T08:00:00Z",
      "updated_at": "2026-01-17T08:00:00Z",
      "created_by": "usr_001",
      "section": {
        "slug": "marketing",
        "title": "Marketing",
        "icon": "📣"
      }
    }
  }
}
```

### Errors
| Code | Message |
|------|---------|
| 404 | Task not found |

---

## 3.3 Create Task

Tạo task mới.

### Request
```http
POST /api/tasks
Authorization: Bearer <access_token>
Content-Type: application/json
```

```json
{
  "title": "Setup Google Analytics",
  "description": "Cài đặt GA4, setup events tracking",
  "section_id": "sec_001",
  "group": "Website",
  "phase": "Phase 2",
  "priority": "medium",
  "due_date": "2026-01-22"
}
```

### Required Fields
| Field | Type | Validation |
|-------|------|------------|
| `title` | string | Required, min 3 chars, max 500 chars |
| `section_id` | string | Required, must be valid section |

### Optional Fields
| Field | Type | Default |
|-------|------|---------|
| `description` | string | null |
| `group` | string | null |
| `phase` | string | null |
| `priority` | string | "medium" |
| `due_date` | string (ISO date) | null |

### Response (201 Created)
```json
{
  "data": {
    "task": {
      "id": "task_055",
      "title": "Setup Google Analytics",
      "description": "Cài đặt GA4, setup events tracking",
      "section_id": "sec_001",
      "group": "Website",
      "phase": "Phase 2",
      "is_completed": false,
      "completed_at": null,
      "priority": "medium",
      "due_date": "2026-01-22",
      "created_at": "2026-01-17T14:30:00Z",
      "updated_at": "2026-01-17T14:30:00Z",
      "created_by": "usr_001"
    }
  }
}
```

### Errors
| Code | Message |
|------|---------|
| 400 | Invalid section_id |
| 422 | Title is required |
| 422 | Title must be at least 3 characters |

---

## 3.4 Update Task

Cập nhật task (partial update).

### Request
```http
PUT /api/tasks/:id
Authorization: Bearer <access_token>
Content-Type: application/json
```

```json
{
  "title": "Setup Google Analytics 4",
  "priority": "high",
  "due_date": "2026-01-21"
}
```

### Updatable Fields
| Field | Type |
|-------|------|
| `title` | string |
| `description` | string \| null |
| `group` | string \| null |
| `phase` | string \| null |
| `priority` | "high" \| "medium" \| "low" |
| `due_date` | string (ISO date) \| null |

> **Note:** Cannot update `section_id`, `is_completed` (use toggle endpoint), `created_at`, `created_by`.

### Response (200 OK)
```json
{
  "data": {
    "task": {
      "id": "task_055",
      "title": "Setup Google Analytics 4",
      "description": "Cài đặt GA4, setup events tracking",
      "section_id": "sec_001",
      "group": "Website",
      "phase": "Phase 2",
      "is_completed": false,
      "completed_at": null,
      "priority": "high",
      "due_date": "2026-01-21",
      "created_at": "2026-01-17T14:30:00Z",
      "updated_at": "2026-01-17T15:00:00Z",
      "created_by": "usr_001"
    }
  }
}
```

### Errors
| Code | Message |
|------|---------|
| 404 | Task not found |
| 422 | Invalid priority value |

---

## 3.5 Toggle Task Completion

Toggle trạng thái completed của task.

### Request
```http
PUT /api/tasks/:id/toggle
Authorization: Bearer <access_token>
```

### Response (200 OK)
```json
{
  "data": {
    "task": {
      "id": "task_055",
      "is_completed": true,
      "completed_at": "2026-01-17T15:30:00Z",
      "updated_at": "2026-01-17T15:30:00Z"
    }
  }
}
```

### Toggle Logic
- If `is_completed: false` → Set to `true`, set `completed_at` to current time
- If `is_completed: true` → Set to `false`, set `completed_at` to `null`

---

## 3.6 Delete Task

Xóa task (soft delete hoặc hard delete).

### Request
```http
DELETE /api/tasks/:id
Authorization: Bearer <access_token>
```

### Response (200 OK)
```json
{
  "data": {
    "success": true,
    "deleted_id": "task_055"
  }
}
```

### Errors
| Code | Message |
|------|---------|
| 404 | Task not found |
| 403 | Not authorized to delete this task |

---

# 4. SECTIONS API

## 4.1 List All Sections

Lấy danh sách sections với stats.

### Request
```http
GET /api/sections
Authorization: Bearer <access_token>
```

### Response (200 OK)
```json
{
  "data": {
    "sections": [
      {
        "id": "sec_001",
        "slug": "marketing",
        "title": "Marketing",
        "icon": "📣",
        "description": "Tìm khách: Ads, SEO, Content, Zalo OA",
        "order": 1,
        "total_tasks": 23,
        "completed_tasks": 7,
        "progress": 30
      },
      {
        "id": "sec_002",
        "slug": "sales",
        "title": "Sales",
        "icon": "💼",
        "description": "Quy trình bán hàng, SaleKit, Scripts",
        "order": 2,
        "total_tasks": 15,
        "completed_tasks": 0,
        "progress": 0
      },
      {
        "id": "sec_003",
        "slug": "operations",
        "title": "Operations",
        "icon": "⚙️",
        "description": "Quy trình thi công, timeline, handover",
        "order": 3,
        "total_tasks": 5,
        "completed_tasks": 0,
        "progress": 0
      },
      {
        "id": "sec_004",
        "slug": "management",
        "title": "Management",
        "icon": "📋",
        "description": "Nhân sự, tổ chức, recruitment",
        "order": 4,
        "total_tasks": 4,
        "completed_tasks": 0,
        "progress": 0
      },
      {
        "id": "sec_005",
        "slug": "resources",
        "title": "Resources",
        "icon": "📚",
        "description": "Tài liệu, research, references",
        "order": 5,
        "total_tasks": 5,
        "completed_tasks": 4,
        "progress": 80
      },
      {
        "id": "sec_006",
        "slug": "tracking",
        "title": "Tracking",
        "icon": "✅",
        "description": "Master checklist, timeline, milestones",
        "order": 6,
        "total_tasks": 0,
        "completed_tasks": 0,
        "progress": 0
      }
    ]
  }
}
```

---

## 4.2 Get Single Section

Lấy chi tiết một section với tasks grouped.

### Request
```http
GET /api/sections/:slug
Authorization: Bearer <access_token>
```

### Example
```http
GET /api/sections/marketing
```

### Response (200 OK)
```json
{
  "data": {
    "section": {
      "id": "sec_001",
      "slug": "marketing",
      "title": "Marketing",
      "icon": "📣",
      "description": "Tìm khách: Ads, SEO, Content, Zalo OA",
      "overview_content": "## Mục tiêu\n\nSẵn sàng chạy ads sau Tết...",
      "order": 1,
      "total_tasks": 23,
      "completed_tasks": 7,
      "progress": 30,
      "created_at": "2026-01-17T00:00:00Z",
      "updated_at": "2026-01-17T10:00:00Z"
    },
    "groups": [
      {
        "id": "grp_001",
        "name": "Setup",
        "date_range": "17-18/01",
        "order": 1,
        "tasks": [
          {
            "id": "task_001",
            "title": "Setup GitHub repo structure",
            "is_completed": true,
            "priority": "high",
            "due_date": "2026-01-17"
          },
          {
            "id": "task_002",
            "title": "Chốt design tokens & UI specs",
            "is_completed": true,
            "priority": "high",
            "due_date": "2026-01-17"
          }
        ],
        "total_tasks": 2,
        "completed_tasks": 2
      },
      {
        "id": "grp_002",
        "name": "Website",
        "date_range": "19-21/01",
        "order": 2,
        "tasks": [
          {
            "id": "task_003",
            "title": "Audit website hiện tại",
            "is_completed": false,
            "priority": "medium",
            "due_date": "2026-01-19"
          },
          {
            "id": "task_004",
            "title": "Fix mobile responsive",
            "is_completed": false,
            "priority": "high",
            "due_date": "2026-01-20"
          }
        ],
        "total_tasks": 4,
        "completed_tasks": 0
      }
    ],
    "kpis": [
      {
        "id": "kpi_001",
        "metric": "Reach/tuần",
        "target": "500-1000",
        "current_value": null,
        "status": "pending"
      },
      {
        "id": "kpi_002",
        "metric": "Leads/tuần",
        "target": "50-100",
        "current_value": null,
        "status": "pending"
      },
      {
        "id": "kpi_003",
        "metric": "CPL",
        "target": "< 500k VND",
        "current_value": null,
        "status": "pending"
      },
      {
        "id": "kpi_004",
        "metric": "Response time",
        "target": "< 15 phút",
        "current_value": null,
        "status": "pending"
      }
    ],
    "documents": [
      {
        "id": "doc_001",
        "title": "Kế hoạch bán hàng A-Z",
        "url": "https://docs.google.com/...",
        "status": "done"
      }
    ]
  }
}
```

### Errors
| Code | Message |
|------|---------|
| 404 | Section not found |

---

# 5. STATS API

## 5.1 Get Dashboard Stats

Lấy thống kê tổng quan cho dashboard.

### Request
```http
GET /api/stats
Authorization: Bearer <access_token>
```

### Response (200 OK)
```json
{
  "data": {
    "stats": {
      "overall_progress": 22,
      "total_tasks": 52,
      "completed_tasks": 11,
      "high_priority_pending": 8,
      "days_until_deadline": 24,
      "overdue_tasks": 0
    },
    "section_progress": [
      {
        "slug": "marketing",
        "title": "Marketing",
        "icon": "📣",
        "color": "#3B82F6",
        "total_tasks": 23,
        "completed_tasks": 7,
        "progress": 30
      },
      {
        "slug": "sales",
        "title": "Sales",
        "icon": "💼",
        "color": "#22C55E",
        "total_tasks": 15,
        "completed_tasks": 0,
        "progress": 0
      },
      {
        "slug": "operations",
        "title": "Operations",
        "icon": "⚙️",
        "color": "#F97316",
        "total_tasks": 5,
        "completed_tasks": 0,
        "progress": 0
      },
      {
        "slug": "management",
        "title": "Management",
        "icon": "📋",
        "color": "#A855F7",
        "total_tasks": 4,
        "completed_tasks": 0,
        "progress": 0
      },
      {
        "slug": "resources",
        "title": "Resources",
        "icon": "📚",
        "color": "#06B6D4",
        "total_tasks": 5,
        "completed_tasks": 4,
        "progress": 80
      }
    ],
    "priority_tasks": [
      {
        "id": "task_004",
        "title": "Fix mobile responsive",
        "priority": "high",
        "due_date": "2026-01-20",
        "section": {
          "slug": "marketing",
          "title": "Marketing",
          "icon": "📣"
        }
      },
      {
        "id": "task_005",
        "title": "Chuẩn hóa CTA → Zalo OA",
        "priority": "high",
        "due_date": "2026-01-21",
        "section": {
          "slug": "marketing",
          "title": "Marketing",
          "icon": "📣"
        }
      }
    ],
    "recent_completed": [
      {
        "id": "task_001",
        "title": "Setup GitHub repo structure",
        "completed_at": "2026-01-17T10:00:00Z",
        "section": {
          "slug": "marketing",
          "title": "Marketing",
          "icon": "📣"
        }
      }
    ]
  }
}
```

---

# 6. SEARCH API

## 6.1 Global Search

Tìm kiếm tasks và content.

### Request
```http
GET /api/search
Authorization: Bearer <access_token>
```

### Query Parameters

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| `q` | string | Required | Search query (min 2 chars) |
| `section` | string | - | Filter by section slug |
| `type` | string | "all" | Filter: `task`, `content`, `all` |
| `limit` | number | 10 | Max results (max 50) |

### Example
```http
GET /api/search?q=zalo&section=marketing&limit=5
```

### Response (200 OK)
```json
{
  "data": {
    "query": "zalo",
    "results": [
      {
        "type": "task",
        "id": "task_007",
        "title": "Setup Zalo OA menu",
        "description": "Menu chính, quick replies",
        "section": {
          "slug": "marketing",
          "title": "Marketing",
          "icon": "📣"
        },
        "highlight": "Setup <mark>Zalo</mark> OA menu",
        "url": "/marketing?task=task_007"
      },
      {
        "type": "task",
        "id": "task_008",
        "title": "Cấu hình auto-reply Zalo",
        "description": "Welcome message, FAQ responses",
        "section": {
          "slug": "marketing",
          "title": "Marketing",
          "icon": "📣"
        },
        "highlight": "Cấu hình auto-reply <mark>Zalo</mark>",
        "url": "/marketing?task=task_008"
      },
      {
        "type": "content",
        "id": "sec_001_overview",
        "title": "Marketing Overview",
        "description": null,
        "section": {
          "slug": "marketing",
          "title": "Marketing",
          "icon": "📣"
        },
        "highlight": "...Kênh chính để nurture leads - <mark>Zalo</mark> OA...",
        "url": "/marketing?tab=overview"
      }
    ],
    "total": 3
  }
}
```

### Errors
| Code | Message |
|------|---------|
| 400 | Query must be at least 2 characters |

---

# 7. ERROR HANDLING

## 7.1 Error Response Format

```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable message",
    "details": {
      // Optional additional info
    }
  }
}
```

## 7.2 Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| `UNAUTHORIZED` | 401 | Missing or invalid auth token |
| `FORBIDDEN` | 403 | Not allowed to access resource |
| `NOT_FOUND` | 404 | Resource not found |
| `VALIDATION_ERROR` | 422 | Invalid input data |
| `RATE_LIMITED` | 429 | Too many requests |
| `SERVER_ERROR` | 500 | Internal server error |
| `DATABASE_ERROR` | 500 | Database operation failed |

## 7.3 Validation Error Details

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": {
      "errors": [
        {
          "field": "title",
          "message": "Title is required"
        },
        {
          "field": "due_date",
          "message": "Due date must be a valid ISO date"
        }
      ]
    }
  }
}
```

---

# APPENDIX

## A. TypeScript Client Example

```typescript
// lib/api/client.ts
import { createBrowserClient } from '@supabase/ssr';

const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export const api = {
  // Tasks
  tasks: {
    list: async (params?: GetTasksParams) => {
      const searchParams = new URLSearchParams(params as any);
      const res = await fetch(`/api/tasks?${searchParams}`);
      if (!res.ok) throw new Error('Failed to fetch tasks');
      return res.json() as Promise<GetTasksResponse>;
    },
    
    get: async (id: string) => {
      const res = await fetch(`/api/tasks/${id}`);
      if (!res.ok) throw new Error('Task not found');
      return res.json() as Promise<GetTaskResponse>;
    },
    
    create: async (data: CreateTaskRequest) => {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Failed to create task');
      return res.json() as Promise<CreateTaskResponse>;
    },
    
    update: async (id: string, data: UpdateTaskRequest) => {
      const res = await fetch(`/api/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Failed to update task');
      return res.json() as Promise<UpdateTaskResponse>;
    },
    
    toggle: async (id: string) => {
      const res = await fetch(`/api/tasks/${id}/toggle`, { method: 'PUT' });
      if (!res.ok) throw new Error('Failed to toggle task');
      return res.json() as Promise<ToggleTaskResponse>;
    },
    
    delete: async (id: string) => {
      const res = await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete task');
      return res.json() as Promise<DeleteTaskResponse>;
    },
  },
  
  // Sections
  sections: {
    list: async () => {
      const res = await fetch('/api/sections');
      if (!res.ok) throw new Error('Failed to fetch sections');
      return res.json() as Promise<GetSectionsResponse>;
    },
    
    get: async (slug: string) => {
      const res = await fetch(`/api/sections/${slug}`);
      if (!res.ok) throw new Error('Section not found');
      return res.json() as Promise<GetSectionResponse>;
    },
  },
  
  // Stats
  stats: {
    get: async () => {
      const res = await fetch('/api/stats');
      if (!res.ok) throw new Error('Failed to fetch stats');
      return res.json() as Promise<GetStatsResponse>;
    },
  },
  
  // Search
  search: async (params: SearchParams) => {
    const searchParams = new URLSearchParams(params as any);
    const res = await fetch(`/api/search?${searchParams}`);
    if (!res.ok) throw new Error('Search failed');
    return res.json() as Promise<SearchResponse>;
  },
};
```

## B. React Query Hooks Example

```typescript
// hooks/use-tasks.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api/client';

export function useTasks(params?: GetTasksParams) {
  return useQuery({
    queryKey: ['tasks', params],
    queryFn: () => api.tasks.list(params),
  });
}

export function useTask(id: string) {
  return useQuery({
    queryKey: ['task', id],
    queryFn: () => api.tasks.get(id),
    enabled: !!id,
  });
}

export function useCreateTask() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: api.tasks.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
    },
  });
}

export function useToggleTask() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: api.tasks.toggle,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
    },
  });
}
```

---

*End of API Reference*
