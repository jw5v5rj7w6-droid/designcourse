# Deployment Checklist ✅

Use this checklist to deploy your Design Class Dashboard to production.

---

## Pre-Deployment

### 1. Environment Setup
- [ ] Create `.env.local` file from `.env.local.example`
- [ ] Add OpenAI API key
  ```env
  OPENAI_API_KEY=sk-your-key-here
  ```
- [ ] (Optional) Add Supabase credentials
  ```env
  NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
  NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
  ```

### 2. Test Locally
- [ ] Run `npm install` to install dependencies
- [ ] Run `npm run dev` to start development server
- [ ] Test all pages:
  - [ ] Dashboard loads correctly
  - [ ] Students page - add/edit/delete works
  - [ ] Syllabus page - CRUD operations work
  - [ ] Assignments page - AI generator works
  - [ ] Notes page - create and summarize works
- [ ] Test AI features with your OpenAI key
- [ ] Export student CSV successfully

### 3. Build Test
- [ ] Run `npm run build` to create production build
- [ ] Fix any TypeScript errors
- [ ] Fix any build warnings
- [ ] Check bundle size is acceptable (<200 kB per page)
- [ ] Run `npm start` to test production build locally

---

## Vercel Deployment (Recommended)

### 4. GitHub Setup
- [ ] Create GitHub repository
- [ ] Initialize git in project:
  ```bash
  git init
  git add .
  git commit -m "Initial commit - Design Class Dashboard"
  git branch -M main
  git remote add origin https://github.com/yourusername/design-class-dashboard.git
  git push -u origin main
  ```

### 5. Vercel Account
- [ ] Sign up at [vercel.com](https://vercel.com)
- [ ] Connect GitHub account
- [ ] Import repository
  - Select: design-class-dashboard
  - Framework Preset: Next.js (auto-detected)
  - Build Command: `npm run build`
  - Output Directory: `.next`

### 6. Environment Variables in Vercel
- [ ] Go to Project Settings → Environment Variables
- [ ] Add production variables:
  - [ ] `OPENAI_API_KEY` (required)
  - [ ] `NEXT_PUBLIC_SUPABASE_URL` (if using Supabase)
  - [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY` (if using Supabase)
- [ ] Mark as "Production" environment
- [ ] Save changes

### 7. Deploy
- [ ] Click "Deploy" button
- [ ] Wait for build to complete (~2-3 minutes)
- [ ] Check deployment logs for errors
- [ ] Visit deployment URL
- [ ] Test all features in production

### 8. Custom Domain (Optional)
- [ ] Go to Project Settings → Domains
- [ ] Add your custom domain
- [ ] Follow DNS configuration instructions
- [ ] Wait for SSL certificate (automatic)
- [ ] Test with custom domain

---

## Database Setup (Supabase)

### 9. Create Supabase Project
- [ ] Sign up at [supabase.com](https://supabase.com)
- [ ] Create new project
  - Project name: design-class-dashboard
  - Database password: (save securely!)
  - Region: (closest to your users)
- [ ] Wait for project to initialize (~2 minutes)

### 10. Run SQL Schema
- [ ] Go to SQL Editor in Supabase
- [ ] Copy SQL from README.md
- [ ] Run schema to create tables:
  - [ ] students table
  - [ ] syllabus_items table
  - [ ] assignments table
  - [ ] notes table
- [ ] Verify tables created in Table Editor

### 11. Get Credentials
- [ ] Go to Project Settings → API
- [ ] Copy Project URL
- [ ] Copy anon/public key
- [ ] Add to Vercel environment variables (see step 6)
- [ ] Redeploy on Vercel to pick up new variables

### 12. Update Code for Supabase
Currently, the app uses local state. To use Supabase:
- [ ] Update page components to fetch from API routes
- [ ] Create API routes for each resource
- [ ] Replace `useState` with server-fetched data
- [ ] Test CRUD operations with real database
- [ ] (See DEVELOPMENT.md for code examples)

---

## Security Configuration

### 13. API Keys Security
- [ ] Verify `.env.local` is in `.gitignore`
- [ ] Never commit API keys to repository
- [ ] Use different keys for dev and production
- [ ] Set up API key rotation schedule

### 14. Rate Limiting (Recommended)
- [ ] Implement rate limiting for AI endpoints
- [ ] Use Vercel Edge Config for limits
- [ ] Set quota per user/IP
- [ ] Add usage tracking

### 15. Authentication (If Public)
If deploying publicly:
- [ ] Install NextAuth.js
- [ ] Add login page
- [ ] Protect all routes
- [ ] Add user roles (admin/instructor)
- [ ] Test login flow

---

## Monitoring & Analytics

### 16. Error Tracking
- [ ] Sign up for error tracking (Sentry, LogRocket, etc.)
- [ ] Install SDK
- [ ] Configure environment
- [ ] Test error reporting
- [ ] Set up alerts

### 17. Analytics
- [ ] Enable Vercel Analytics (built-in)
- [ ] Or install Google Analytics
- [ ] Track page views
- [ ] Track AI feature usage
- [ ] Set up conversion goals

### 18. Performance Monitoring
- [ ] Enable Vercel Speed Insights
- [ ] Check Core Web Vitals
- [ ] Monitor bundle sizes
- [ ] Set up performance budgets

---

## Post-Deployment

### 19. Testing in Production
- [ ] Test all pages load correctly
- [ ] Test AI features:
  - [ ] Quiz generation
  - [ ] Assignment generation
  - [ ] Note summarization
- [ ] Test CRUD operations
- [ ] Test on different devices:
  - [ ] Desktop (Chrome, Firefox, Safari)
  - [ ] Mobile (iOS, Android)
  - [ ] Tablet
- [ ] Test CSV export downloads
- [ ] Check all links work

### 20. Content Setup
- [ ] Add real student data
- [ ] Add actual syllabus
- [ ] Create first assignments
- [ ] Write initial notes
- [ ] Test with real use cases

### 21. Backup Strategy
- [ ] Set up Supabase automatic backups
- [ ] Download initial database backup
- [ ] Document backup restoration process
- [ ] Schedule regular backups (weekly)
- [ ] Test backup restoration

---

## Optional Enhancements

### 22. Custom Branding
- [ ] Add custom logo to Navbar
- [ ] Update page titles and meta tags
- [ ] Add favicon (replace in `/public`)
- [ ] Customize color scheme in `globals.css`
- [ ] Add institution name/branding

### 23. Documentation
- [ ] Create user guide for instructors
- [ ] Document your specific workflows
- [ ] Create video tutorials (optional)
- [ ] Set up help/support system

### 24. Continuous Integration
- [ ] Set up GitHub Actions
- [ ] Add automated testing
- [ ] Add lint checks on PR
- [ ] Add build checks before merge

---

## Maintenance Plan

### 25. Regular Maintenance
- [ ] Check for dependency updates (monthly)
- [ ] Review error logs (weekly)
- [ ] Monitor API usage and costs
- [ ] Backup database (weekly)
- [ ] Review and optimize performance

### 26. Future Roadmap
- [ ] Plan feature enhancements
- [ ] Gather user feedback
- [ ] Prioritize improvements
- [ ] Schedule development sprints

---

## Quick Deploy Commands

\`\`\`bash
# Local testing
npm run build
npm start

# Git deployment
git add .
git commit -m "Update: [describe changes]"
git push origin main

# Vercel CLI deployment (alternative)
npm i -g vercel
vercel --prod
\`\`\`

---

## Troubleshooting

### Common Issues

**Build fails on Vercel:**
- Check all environment variables are set
- Review build logs for specific errors
- Ensure package.json has all dependencies
- Try building locally first

**AI features not working:**
- Verify OPENAI_API_KEY is set correctly
- Check API key has credits
- Review API usage limits
- Check browser console for errors

**Database connection fails:**
- Verify Supabase URL and key
- Check database is running
- Review Supabase logs
- Test connection locally first

**Slow performance:**
- Enable caching for API routes
- Optimize images
- Use React.memo for expensive components
- Consider incremental static regeneration

---

## Support Resources

- 📖 [Next.js Documentation](https://nextjs.org/docs)
- 🚀 [Vercel Documentation](https://vercel.com/docs)
- 💾 [Supabase Documentation](https://supabase.com/docs)
- 🤖 [OpenAI API Documentation](https://platform.openai.com/docs)
- 🎨 [shadcn/ui Documentation](https://ui.shadcn.com/)

---

**Deployment Status:**
- [ ] Pre-deployment complete
- [ ] Vercel deployment complete
- [ ] Database setup complete
- [ ] Security configured
- [ ] Monitoring enabled
- [ ] Production testing complete
- [ ] ✅ LIVE!

---

Good luck with your deployment! 🚀
