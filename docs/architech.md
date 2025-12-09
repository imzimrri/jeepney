# Technical Architecture: Benji and the Wheels of Creativity - Digital Jeepney Designer

## Architecture Overview

### High-Level System Design

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER (Browser)                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │ React SPA (Next.js 14+)                                   │  │
│  │ ├─ Canvas/Three.js (3D Rendering)                         │  │
│  │ ├─ UI Components (Headless UI + Tailwind CSS)            │  │
│  │ └─ State Management (Zustand/Jotai)                       │  │
│  └───────────────────────────────────────────────────────────┘  │
└──────────────────────┬──────────────────────────────────────────┘
                       │
                  (HTTPS/WebSocket)
                       │
┌──────────────────────▼──────────────────────────────────────────┐
│                    VERCEL EDGE NETWORK                          │
│  (Global CDN with regional caching)                             │
└──────────────────────┬──────────────────────────────────────────┘
                       │
        ┌──────────────┼──────────────┐
        │              │              │
┌───────▼────┐  ┌──────▼──────┐  ┌───▼──────────┐
│  API Layer │  │Static Assets│  │  Redirects   │
│(Serverless)│  │ (Images/GLB)│  │   (CDN Edge) │
└───────┬────┘  └──────┬──────┘  └──────────────┘
        │              │
        └──────────────┼──────────────────────┐
                       │                      │
        ┌──────────────▼────────────────┐   │
        │   Backend Services (Node.js)  │   │
        │  - Next.js API Routes         │   │
        │  - WebSocket Server           │   │
        └──────────────┬────────────────┘   │
                       │                      │
        ┌──────────────┼──────────────┬──────▼────┐
        │              │              │           │
    ┌───▼────┐   ┌─────▼──┐   ┌──────▼────┐  ┌──▼─────┐
    │Database│   │Storage │   │Cache/CDN  │  │External│
    │(Supabase)  │(Cloud- │   │(Redis)    │  │APIs    │
    │PostgreSQL │inary)  │   │           │  │        │
    └────────┘   └────────┘   └───────────┘  └────────┘
                                               │
                     ┌─────────────────────────┼────────────────┐
                     │                         │                │
            ┌────────▼────────┐      ┌────────▼──────┐  ┌──────▼───┐
            │  11 Labs API    │      │ HeyGen API    │  │OpenAI API│
            │ (Voice Synthesis)      │(Video Gen)    │  │(Chatbot) │
            └─────────────────┘      └───────────────┘  └──────────┘
```

---

## Technology Stack

### Frontend Stack

| Layer | Technology | Purpose | Version |
|-------|-----------|---------|---------|
| **Framework** | Next.js 14+ (App Router) | React meta-framework, SSR/SSG, API routes | 14.x |
| **3D Graphics** | Three.js | 3D rendering engine | 17.x+ |
| **3D React** | React Three Fiber | React renderer for Three.js | 8.x+ |
| **3D Helpers** | @react-three/drei | Useful Three.js abstractions | Latest |
| **State Mgmt** | Zustand | Lightweight, Redux alternative | 4.x |
| **Styling** | Tailwind CSS 3 | Utility-first CSS framework | 3.x |
| **UI Components** | Headless UI | Unstyled, accessible components | 1.x |
| **Icons** | Heroicons | Beautiful hand-crafted SVG icons | 2.x |
| **Forms** | React Hook Form | Performant form validation | 7.x |
| **Validation** | Zod | TypeScript-first schema validation | Latest |
| **Build Tool** | Turbopack (Next.js) | Ultra-fast Rust-based bundler | Built-in |
| **Package Manager** | pnpm | Fast, disk-space efficient | 8.x+ |
| **Language** | TypeScript | Type safety, better DX | 5.x |

### Backend Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Runtime** | Node.js 20+ LTS | Server runtime |
| **Framework** | Next.js 14+ API Routes | Serverless backend |
| **Database** | Supabase (PostgreSQL) | Relational database + auth |
| **ORM** | Prisma | Type-safe database access |
| **File Storage** | Cloudinary | Image upload, optimization, CDN |
| **Cache** | Redis (Upstash) | Session cache, rate limiting |
| **Authentication** | Supabase Auth | Email-based, COPPA-compliant |
| **Real-time** | Supabase Realtime | WebSocket for live gallery |
| **Task Queue** | Bull/BullMQ | Async job processing |
| **Webhooks** | Svix | External API event handling |

### External APIs & Services

| Service | Purpose | Phase | Auth Method |
|---------|---------|-------|------------|
| **11 Labs** | Voice synthesis (Benji character) | 3 | API Key |
| **HeyGen** | AI video generation | 3 | API Key |
| **OpenAI** | Chatbot intelligence | 3 | API Key |
| **Cloudinary** | Image storage & transformation | 1+ | API Key + Secret |
| **Supabase** | Database, auth, real-time | 1+ | Project URL + Anon Key |

### DevOps & Deployment

| Tool | Purpose |
|------|---------|
| **Vercel** | Hosting, serverless functions, edge caching |
| **GitHub** | Version control, CI/CD triggers |
| **GitHub Actions** | Automated testing, linting, type checking |
| **Sentry** | Error tracking and monitoring |
| **PostHog** | Product analytics, heatmaps |
| **Vercel Analytics** | Core Web Vitals monitoring |
| **Upstash** | Redis for caching (serverless) |

---

## Core Module Architecture

### 1. 3D Rendering Module (`/lib/3d`)

**Purpose:** Load, manipulate, and export 3D jeepney model

```
/lib/3d/
├── loader.ts          # GLB loading with Three.js
├── materials.ts       # Material system for jeepney parts
├── customization.ts   # Color/texture manipulation
├── exporter.ts        # PNG/GLTF export functionality
├── lighting.ts        # Scene lighting setup
└── types.ts           # TypeScript interfaces
```

**Key Functions:**
```typescript
// Load jeepney model
loadJeepney(glbPath: string): Promise<THREE.Group>

// Change color of specific part
customizeJeepneyPart(
  scene: THREE.Group,
  partName: string,
  color: string | Texture
): void

// Export as PNG
exportDesignAsPNG(canvas: HTMLCanvasElement): Blob

// Export as modified GLB
exportDesignAsGLB(scene: THREE.Group): Blob
```

**Libraries:**
- `three`: Core 3D library
- `@react-three/fiber`: React renderer
- `@react-three/drei`: Useful utilities (OrbitControls, environment, etc.)

---

### 2. State Management Module (`/lib/state`)

**Purpose:** Global application state (Zustand stores)

```
/lib/state/
├── designStore.ts     # Active design (colors, textures, metadata)
├── userStore.ts       # Current user, auth state
├── galleryStore.ts    # Gallery designs, filters
├── aiStore.ts         # Benji character, chatbot state
└── uiStore.ts         # UI state (modals, notifications)
```

**Store Structure (Example):**
```typescript
// designStore.ts
interface Design {
  id: string
  name: string
  jeepneyParts: Record<string, string> // part: color
  textures: Record<string, Texture>
  createdAt: Date
  thumbnail: string
}

interface DesignStore {
  currentDesign: Design | null
  setDesignColor: (part: string, color: string) => void
  saveDesign: () => Promise<void>
  exportDesign: () => Blob
}
```

**Why Zustand:**
- Minimal boilerplate
- No provider hell
- Excellent TypeScript support
- Lightweight (<1KB)

---

### 3. Component Architecture (`/components`)

```
/components/
├── 3d/
│   ├── JeepneyCanvas.tsx      # Three.js canvas wrapper
│   ├── JeepneyModel.tsx       # 3D model component
│   └── DesignControls.tsx     # Control panel for customization
├── ui/
│   ├── ColorPicker.tsx        # Color selection
│   ├── DesignTools.tsx        # Brush, patterns, decals
│   ├── ToolBar.tsx            # Top toolbar (save, export, share)
│   └── Modal.tsx              # Reusable modal component
├── gallery/
│   ├── GalleryGrid.tsx        # Display community designs
│   ├── DesignCard.tsx         # Single design preview
│   └── GalleryFilters.tsx     # Filter/search controls
├── auth/
│   ├── LoginModal.tsx         # Email-based login
│   ├── SignupModal.tsx        # COPPA-compliant signup
│   └── ParentalConsent.tsx    # Age verification
├── ai/
│   ├── BenjiCharacter.tsx     # Animated character
│   ├── ChatBot.tsx            # Chat interface
│   └── VoiceNarration.tsx     # Audio playback
└── shared/
    ├── Layout.tsx             # App shell
    ├── Navigation.tsx         # Header/sidebar
    └── Toast.tsx              # Notifications
```

**Component Design Principles:**
- **Server Components (Next.js 14):** API calls, heavy computation
- **Client Components:** Interactive UI, state management
- **Compound Components:** Flexible, composable UI patterns
- **Props Interface:** Zod validation for type safety

---

### 4. API Layer (`/app/api`)

**Purpose:** Serverless backend endpoints (Next.js App Router)

```
/app/api/
├── designs/
│   ├── route.ts              # GET (list), POST (create)
│   └── [id]/route.ts         # GET, PATCH, DELETE single design
├── gallery/
│   ├── route.ts              # GET with filtering/pagination
│   └── featured/route.ts     # Get featured designs
├── upload/
│   └── route.ts              # Image upload to Cloudinary
├── auth/
│   ├── login/route.ts        # Email login
│   ├── verify/route.ts       # Email verification
│   └── logout/route.ts       # Session logout
├── ai/
│   ├── voice/route.ts        # 11 Labs voice synthesis
│   ├── video/route.ts        # HeyGen video generation
│   └── chat/route.ts         # OpenAI chatbot endpoint
├── share/
│   └── [token]/route.ts      # Share link redemption
└── admin/
    ├── moderation/route.ts   # Flag/approve designs
    └── analytics/route.ts    # Usage statistics
```

**API Response Format (JSON):**
```typescript
interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: {
    code: string
    message: string
    details?: Record<string, any>
  }
  meta?: {
    timestamp: ISO8601
    version: string
    requestId: string
  }
}
```

**Rate Limiting & Security:**
```typescript
// Middleware for rate limiting (Upstash Redis)
export const withRateLimit = middleware({
  rateLimit: {
    requests: 100,
    window: "1 m" // per minute
  }
})

// Example protected endpoint
export const GET = withRateLimit(withAuth(async (req, context) => {
  // Handle request
}))
```

---

### 5. Database Schema (`/prisma/schema.prisma`)

**Purpose:** Define data models and relationships

```prisma
model User {
  id          String    @id @default(cuid())
  email       String    @unique
  displayName String?
  ageVerified Boolean   @default(false)
  parentalConsent Boolean @default(false)
  designs     Design[]
  comments    Comment[]
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  @@map("users")
}

model Design {
  id          String    @id @default(cuid())
  userId      String
  user        User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  title       String
  description String?
  thumbnail   String    // Cloudinary URL
  modelData   Json      // Serialized design state
  isPublic    Boolean   @default(true)
  isFeatured  Boolean   @default(false)
  flagCount   Int       @default(0)
  status      DesignStatus @default(APPROVED) // PENDING, APPROVED, FLAGGED
  views       Int       @default(0)
  likes       Like[]
  comments    Comment[]
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  @@index([userId])
  @@index([isFeatured])
  @@index([status])
  @@map("designs")
}

model Like {
  id        String    @id @default(cuid())
  userId    String
  designId  String
  design    Design    @relation(fields: [designId], references: [id], onDelete: Cascade)
  createdAt DateTime  @default(now())

  @@unique([userId, designId])
  @@map("likes")
}

model Comment {
  id        String    @id @default(cuid())
  userId    String
  user      User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  designId  String
  design    Design    @relation(fields: [designId], references: [id], onDelete: Cascade)
  text      String
  emoji     String?   // Reaction emoji
  createdAt DateTime  @default(now())

  @@index([designId])
  @@map("comments")
}

model Achievement {
  id        String    @id @default(cuid())
  slug      String    @unique
  title     String
  description String
  icon      String    // SVG or emoji
  threshold Int       // e.g., 5 designs created
  metric    String    // e.g., "designs_created"
  createdAt DateTime  @default(now())

  @@map("achievements")
}

enum DesignStatus {
  PENDING
  APPROVED
  FLAGGED
  DELETED
}
```

---

### 6. Authentication Flow

**Architecture:** Email-based, COPPA-compliant (Supabase Auth)

```
1. User lands on app
   ├─ Checks localStorage for auth token
   └─ If expired, redirects to login

2. Login flow
   ├─ Enter email → verification email sent
   ├─ Click link in email → auto-login
   └─ Onboarding: age verification, optional parental email

3. Session management
   ├─ Token stored in localStorage (no sensitive data)
   ├─ Refresh token rotated on each request
   └─ Auto-logout after 30 days inactivity

4. COPPA compliance
   ├─ Age gate (under 13? → parental email required)
   ├─ No personal data collection beyond email
   ├─ Parent can delete child's account + all data
   └─ No third-party tracking cookies
```

---

### 7. File Upload & Image Processing

**Flow:** Client → Cloudinary → CDN → Browser

```
1. User exports design as PNG
   ├─ Canvas.toBlob() → File object
   └─ Uploaded to /api/upload endpoint

2. Backend upload handler
   ├─ Validates file type/size (max 10MB)
   ├─ Streams to Cloudinary API
   ├─ Returns secure URL
   └─ Stores URL in database

3. Cloudinary transformations
   ├─ Auto-optimize format (WebP, AVIF)
   ├─ Generate thumbnail (200x200)
   ├─ Create gallery size (800x600)
   └─ Cache on CDN globally

4. Frontend rendering
   ├─ Uses Next.js <Image> for lazy loading
   ├─ Responsive srcset (mobile/desktop)
   └─ Blur placeholder while loading
```

---

### 8. Real-time Features (Phase 2+)

**Technology:** Supabase Realtime (PostgreSQL LISTEN/NOTIFY)

```typescript
// Subscribe to new designs in gallery
const subscription = supabase
  .channel('public:designs')
  .on(
    'postgres_changes',
    { event: 'INSERT', schema: 'public', table: 'designs' },
    (payload) => {
      // Add new design to gallery in real-time
      galleryStore.addDesign(payload.new)
    }
  )
  .subscribe()

// Comments on active design
const commentSub = supabase
  .channel(`design:${designId}:comments`)
  .on('postgres_changes', ...)
  .subscribe()
```

---

### 9. Performance Optimization

**Strategy:** Fast-by-default architecture

| Aspect | Technique | Target |
|--------|-----------|--------|
| **Initial Load** | Code splitting, SSG | <3s (4G) |
| **3D Model** | LOD (Level of Detail), mesh decimation | GLB <3MB |
| **Assets** | WebP/AVIF, responsive images | <100KB JS initial |
| **Rendering** | Virtualization, lazy loading | 60fps on tablets |
| **Database** | Indexes, query optimization | <200ms API response |
| **Caching** | Redis session, CDN edge | <50ms for static |

**Monitoring:**
```typescript
// Core Web Vitals tracking
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals'

getCLS(metric => sendToAnalytics(metric))
getLCP(metric => sendToAnalytics(metric))
getTTFB(metric => sendToAnalytics(metric))
```

---

### 10. Security Implementation

**Defense Layers:**

```
1. Input Validation (Zod)
   ├─ Schema validation on all API inputs
   ├─ XSS prevention through escaping
   └─ SQL injection prevention via Prisma

2. Authentication
   ├─ Email verification (no passwords)
   ├─ Secure session tokens (HTTP-only cookies)
   └─ CSRF protection via Vercel defaults

3. Authorization
   ├─ RLS (Row-Level Security) in Postgres
   ├─ User can only modify own designs
   └─ Admin-only moderation endpoints

4. Data Protection
   ├─ HTTPS enforced (Vercel default)
   ├─ COPPA compliance (no tracking, limited data)
   ├─ Encryption at rest (Supabase backup)
   └─ GDPR-ready (export/delete endpoints)

5. Rate Limiting
   ├─ Global: 1000 req/hour per IP
   ├─ Per-user: 100 designs/month
   ├─ API: 10 req/sec per endpoint
   └─ Upload: 5 files/minute per user
```

**Content Moderation:**
```typescript
// Automated flagging rules
const shouldFlag = (design: Design) => {
  // Flag if:
  // - Multiple reports (>3 unique users)
  // - Inappropriate metadata (detected via profanity filter)
  // - Suspicious upload patterns (>20 in 1 hour)
  // - Low-quality export (corrupted image)
  return flagScore(design) > 0.7
}
```

---

## Deployment Architecture

### Vercel Deployment Pipeline

```
Git Push to main
  ↓
GitHub Actions (lint, test, build)
  ↓
Vercel auto-deployment
  ↓
Preview URL (for PRs)
  ↓
Production (if all checks pass)
  ↓
Global CDN distribution
  ↓
Edge caching (Vercel Edge Network)
```

### Environment Variables

```bash
# .env.local (frontend)
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxx
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=xxx

# .env.local (backend secrets)
SUPABASE_SERVICE_ROLE_KEY=xxx
CLOUDINARY_API_SECRET=xxx
ELEVEN_LABS_API_KEY=xxx
HEYGEN_API_KEY=xxx
OPENAI_API_KEY=xxx
UPSTASH_REDIS_REST_URL=xxx
```

### Zero-Downtime Deployments

```yaml
# Vercel settings
deployment:
  minInstances: 2        # Blue-green deployment
  autoScaling: true      # Scale on demand
  timeout: 30s           # Function timeout
  memory: 1024MB         # Per function
  regions: [iad, sfo]    # Multi-region
```

---

## Data Flow Diagrams

### Design Creation Flow

```
User Opens App
  ↓
Load Jeepney GLB (cached)
  ↓
User Customizes Colors/Textures
  ↓ (stored in Zustand state)
Click "Save"
  ↓
POST /api/designs (with modelData JSON)
  ↓
Backend validates & stores in DB
  ↓
Generate thumbnail (via worker)
  ↓
Upload PNG to Cloudinary
  ↓
Database updated with thumbnail URL
  ↓
Show success toast, store local ID
```

### Gallery View Flow

```
User clicks "Browse Designs"
  ↓
GET /api/gallery?page=1&sort=recent
  ↓
Database queries (with RLS)
  ↓
Returns 20 designs + metadata
  ↓
Realtime subscription opens (Supabase)
  ↓
New designs appear in real-time
  ↓
User clicks design → full view
  ↓
Optional: Load 3D model, view remix option
```

### AI Character Interaction Flow

```
User clicks "Ask Benji"
  ↓
Message sent to /api/ai/chat
  ↓
OpenAI API processes context
  ↓
Response generated
  ↓
User hears voice (11 Labs TTS)
  ↓
Optional: HeyGen video response
  ↓
Conversation logged (for engagement metrics)
```

---

## Scalability Considerations

### Current Bottlenecks & Solutions

| Bottleneck | Phase | Solution |
|-----------|-------|----------|
| Database connections | 2+ | Connection pooling (Supabase) |
| Image processing | 2+ | Queue with BullMQ (Upstash) |
| Real-time updates | 2+ | Broadcast limits (Supabase) |
| 3D model loading | 1+ | WebWorker for loading, LOD system |
| Voice synthesis | 3+ | Cache responses, queue requests |
| API rate limits | 3+ | Implement token bucket algorithm |

### Cost Optimization

```
Phase 1 (MVP):
- Vercel: $0 (free tier + serverless)
- Supabase: $25/mo (Starter)
- Cloudinary: $0 (free tier, ~50GB)
- Total: ~$25/mo

Phase 2 (Scale to 10K users):
- Vercel: $20/mo
- Supabase: $100/mo
- Cloudinary: $50/mo
- Total: ~$170/mo

Phase 3 (AI features + 50K users):
- Vercel: $50/mo
- Supabase: $200/mo
- Cloudinary: $100/mo
- 11 Labs: $500/mo
- HeyGen: $200/mo
- OpenAI: $300/mo
- Total: ~$1350/mo
```

---

## Testing Strategy

### Testing Pyramid

```
        △
       / \  E2E (Cypress)
      /   \ - Full user flows
     /_____\
      /   \  Integration
     /     \ - API + DB
    /_______\
   /         \ Unit Tests
  /           \ - Components, utils
 /             \
/_______________ 
```

**Test Coverage Targets:**
- Unit: 80% (logic, utilities)
- Integration: 60% (API endpoints)
- E2E: 40% (critical user flows)

**Test Files Structure:**
```
/components/__tests__/JeepneyCanvas.test.tsx
/lib/__tests__/3d/customization.test.ts
/app/api/__tests__/designs.test.ts
/e2e/design-flow.spec.ts (Cypress)
```

---

## Monitoring & Observability

**Stack:** Sentry + PostHog + Vercel Analytics

```typescript
// Error tracking (Sentry)
Sentry.captureException(error, {
  tags: { page: 'design', section: '3d-render' },
  level: 'error'
})

// Product analytics (PostHog)
posthog.capture('design_exported', {
  designId: id,
  exportFormat: 'png',
  colorCount: 8,
  sessionDuration: 300
})

// Web Vitals (Vercel)
Analytics dashboard shows:
- LCP (Largest Contentful Paint)
- FID (First Input Delay)
- CLS (Cumulative Layout Shift)
```

---

## Appendix

### Decision Records

#### Why Three.js over Babylon.js?
- Larger community & ecosystem
- Better React integration (React Three Fiber)
- More examples for educational use case
- Lighter bundle size

#### Why Supabase over Firebase?
- PostgreSQL for complex queries (gallery filtering)
- Better RLS (Row-Level Security)
- More transparent pricing
- SQL familiarity for team

#### Why Vercel over other hosts?
- Native Next.js optimization
- Edge functions for low-latency APIs
- Analytics & Web Vitals built-in
- Zero-config deployment from GitHub

#### Why email-only auth (no passwords)?
- COPPA compliance (simpler for kids)
- No password fatigue
- Parents can monitor via email
- Easier account recovery

---

### Glossary

- **GLB:** Binary format for 3D models (optimized for web)
- **RLS:** Row-Level Security (database access control)
- **CDN:** Content Delivery Network (global caching)
- **CORS:** Cross-Origin Resource Sharing (API security)
- **LOD:** Level of Detail (3D optimization technique)
- **ORM:** Object-Relational Mapping (Prisma)
- **COPPA:** Children's Online Privacy Protection Act

---

### Key Technologies Documentation

- [Three.js Docs](https://threejs.org/docs/)
- [React Three Fiber Docs](https://docs.pmnd.rs/react-three-fiber/)
- [Next.js 14 App Router](https://nextjs.org/docs)
- [Supabase Auth](https://supabase.com/docs/guides/auth)
- [Prisma ORM](https://www.prisma.io/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Zod Validation](https://zod.dev)
