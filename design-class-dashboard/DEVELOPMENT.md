# Development Guide 🛠️

Guidelines for extending and customizing the Design Class Dashboard.

## Project Architecture

### App Router Structure

The app uses Next.js 15's App Router with route groups:

\`\`\`
app/
├── (dashboard)/          # Route group - shares layout
│   ├── layout.tsx        # Dashboard layout (Navbar + Sidebar)
│   ├── dashboard/        # Main dashboard (/)
│   ├── students/         # Student management
│   ├── syllabus/         # Course schedule
│   ├── assignments/      # Assignments & AI generator
│   └── notes/            # Instructor notes
├── layout.tsx            # Root layout
└── page.tsx              # Redirects to /dashboard
\`\`\`

### Component Organization

- \`components/ui/\` - shadcn/ui components (don't modify directly)
- \`components/\` - Custom app components
- \`lib/\` - Utilities, clients, and data

## Adding a New Page

1. **Create the page file:**
   \`\`\`bash
   # app/(dashboard)/your-feature/page.tsx
   \`\`\`

2. **Add to sidebar navigation:**
   \`\`\`typescript
   // components/Sidebar.tsx
   const navItems = [
     // ... existing items
     { href: '/your-feature', label: 'Your Feature', icon: YourIcon },
   ];
   \`\`\`

3. **Create the page component:**
   \`\`\`typescript
   export default function YourFeaturePage() {
     return (
       <div className="space-y-6">
         <h1 className="text-3xl font-bold">Your Feature</h1>
         {/* Your content */}
       </div>
     );
   }
   \`\`\`

## Working with shadcn/ui

### Adding New Components

\`\`\`bash
npx shadcn@latest add [component-name]
\`\`\`

Example:
\`\`\`bash
npx shadcn@latest add toast
npx shadcn@latest add calendar
npx shadcn@latest add form
\`\`\`

### Customizing Components

Components are copied to your project, so you can modify them:

\`\`\`typescript
// components/ui/button.tsx
// Modify variants, sizes, etc.
\`\`\`

## State Management

Currently using React's \`useState\` for local state. For larger features, consider:

### Option 1: Context API

\`\`\`typescript
// lib/contexts/AppContext.tsx
import { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [students, setStudents] = useState([]);
  // ... other state
  
  return (
    <AppContext.Provider value={{ students, setStudents }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
\`\`\`

### Option 2: Zustand (Recommended for complex state)

\`\`\`bash
npm install zustand
\`\`\`

\`\`\`typescript
// lib/store.ts
import { create } from 'zustand';

export const useStore = create((set) => ({
  students: [],
  addStudent: (student) => set((state) => ({ 
    students: [...state.students, student] 
  })),
}));
\`\`\`

## Integrating Supabase

### 1. Set up Supabase Tables

See README.md for SQL commands.

### 2. Create API Routes

\`\`\`typescript
// app/api/students/route.ts
import { supabase } from '@/lib/supabaseClient';
import { NextResponse } from 'next/server';

export async function GET() {
  const { data, error } = await supabase
    .from('students')
    .select('*');
  
  if (error) return NextResponse.json({ error }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { data, error } = await supabase
    .from('students')
    .insert([body])
    .select();
  
  if (error) return NextResponse.json({ error }, { status: 500 });
  return NextResponse.json(data);
}
\`\`\`

### 3. Fetch in Components

\`\`\`typescript
'use client';
import { useEffect, useState } from 'react';

export default function StudentsPage() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetch('/api/students')
      .then(res => res.json())
      .then(setStudents);
  }, []);

  // ... rest of component
}
\`\`\`

## AI Integration Best Practices

### Rate Limiting

Consider adding rate limiting for AI features:

\`\`\`typescript
// lib/rateLimiter.ts
const requests = new Map();

export function checkRateLimit(userId: string, limit = 10) {
  const now = Date.now();
  const userRequests = requests.get(userId) || [];
  const recentRequests = userRequests.filter(time => now - time < 60000);
  
  if (recentRequests.length >= limit) {
    return false;
  }
  
  requests.set(userId, [...recentRequests, now]);
  return true;
}
\`\`\`

### Error Handling

Always provide fallbacks for AI features:

\`\`\`typescript
try {
  const result = await generateQuiz(topic);
  setQuestions(result);
} catch (error) {
  console.error('AI Error:', error);
  // Show fallback questions
  setQuestions(getFallbackQuestions(topic));
  // Notify user
  toast.error('AI service unavailable. Showing sample questions.');
}
\`\`\`

### Cost Optimization

- Use GPT-3.5-turbo for simple tasks (cheaper)
- Cache common queries
- Set max_tokens limits
- Implement user quotas

## Styling Guidelines

### Tailwind Conventions

- Use spacing scale: \`p-4\`, \`m-8\`, \`gap-6\`
- Consistent colors: \`text-gray-700\`, \`bg-indigo-600\`
- Responsive design: \`md:grid-cols-2\`, \`lg:grid-cols-3\`

### Color Palette

Primary colors:
- Indigo: \`indigo-50\` to \`indigo-900\`
- Gray: \`gray-50\` to \`gray-900\`

Semantic colors:
- Success: \`green-600\`
- Warning: \`yellow-600\`
- Error: \`red-600\`
- Info: \`blue-600\`

### Component Patterns

Use consistent spacing in pages:

\`\`\`typescript
<div className="space-y-6">  // Page container
  <div>                       // Header section
    <h1 className="text-3xl font-bold text-gray-900">Title</h1>
    <p className="text-gray-500 mt-1">Description</p>
  </div>
  
  <Card>                      // Content cards
    <CardHeader>...</CardHeader>
    <CardContent>...</CardContent>
  </Card>
</div>
\`\`\`

## Testing

### Unit Tests (with Jest)

\`\`\`bash
npm install -D jest @testing-library/react @testing-library/jest-dom
\`\`\`

\`\`\`typescript
// __tests__/components/Navbar.test.tsx
import { render, screen } from '@testing-library/react';
import Navbar from '@/components/Navbar';

describe('Navbar', () => {
  it('renders the app title', () => {
    render(<Navbar />);
    expect(screen.getByText('Design Class Dashboard')).toBeInTheDocument();
  });
});
\`\`\`

### E2E Tests (with Playwright)

\`\`\`bash
npm install -D @playwright/test
\`\`\`

\`\`\`typescript
// e2e/students.spec.ts
import { test, expect } from '@playwright/test';

test('can add a new student', async ({ page }) => {
  await page.goto('/students');
  await page.click('text=Add Student');
  await page.fill('input[name="name"]', 'John Doe');
  await page.fill('input[name="email"]', 'john@example.com');
  await page.click('text=Save');
  await expect(page.locator('text=John Doe')).toBeVisible();
});
\`\`\`

## Performance Optimization

### Image Optimization

Use Next.js Image component:

\`\`\`typescript
import Image from 'next/image';

<Image 
  src="/logo.png" 
  alt="Logo" 
  width={200} 
  height={100}
  priority  // for above-fold images
/>
\`\`\`

### Code Splitting

Dynamic imports for large components:

\`\`\`typescript
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <div>Loading...</div>,
});
\`\`\`

### Memoization

Prevent unnecessary re-renders:

\`\`\`typescript
import { useMemo, useCallback } from 'react';

const expensiveValue = useMemo(() => {
  return computeExpensiveValue(data);
}, [data]);

const handleClick = useCallback(() => {
  // handle click
}, [dependencies]);
\`\`\`

## Deployment Checklist

- [ ] Set all environment variables
- [ ] Test build locally (\`npm run build\`)
- [ ] Enable production error tracking (e.g., Sentry)
- [ ] Set up monitoring (e.g., Vercel Analytics)
- [ ] Configure custom domain
- [ ] Set up SSL certificate (automatic on Vercel)
- [ ] Test all AI features in production
- [ ] Enable authentication if needed
- [ ] Set up database backups (Supabase)
- [ ] Create maintenance plan

## Useful Commands

\`\`\`bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint

# Add shadcn components
npx shadcn@latest add [component]

# Update dependencies
npm update
npm outdated             # Check for outdated packages

# Clean cache
rm -rf .next node_modules
npm install
\`\`\`

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [shadcn/ui](https://ui.shadcn.com/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Supabase Docs](https://supabase.com/docs)
- [OpenAI API](https://platform.openai.com/docs)

---

Happy coding! 🚀
