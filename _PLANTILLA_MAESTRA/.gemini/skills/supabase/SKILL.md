---
name: Supabase Integration
description: Best practices for connecting and using Supabase (Auth, DB, RLS)
---

# Supabase Integration Standard

## 1. Connection (Singleton Pattern)
Always create a single client instance in `src/shared/lib/supabase.ts`.

```typescript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
```

## 2. Environment Variables (.env.local)
NEVER hardcode keys. Always use:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbG...
```

## 3. Row Level Security (RLS) - MANDATORY
Every table MUST have RLS enabled.
- **Default Policy**: Deny all.
- **Select**: Allow if `auth.uid() = user_id`.
- **Insert**: Allow if `auth.uid() = user_id`.

## 4. Auth
Use Supabase Auth Helpers for Next.js (SSR) when possible for protected routes.
