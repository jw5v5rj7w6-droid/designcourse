# Design Class Dashboard 🎨

A modern AI-assisted web application for design instructors to manage class logistics, track student progress, and generate AI-powered quizzes and assignments.

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)
![shadcn/ui](https://img.shields.io/badge/shadcn/ui-latest-black)

## ✨ Features

### 📊 Dashboard Overview
- Real-time class statistics (attendance, grades, enrollment)
- Today's topic and upcoming deadlines at a glance
- Quick access to all major features

### 👥 Student Management
- Complete CRUD operations for student records
- Interactive attendance tracking with session checkboxes
- Grade management and performance tracking
- Export student data to CSV

### 📅 Syllabus & Schedule
- Weekly topic organization with readings and assignments
- Visual card-based calendar view
- Easy editing and reordering of course content
- Comprehensive notes for each week

### 🤖 AI Quiz & Assignment Generator
- Generate 5 quiz questions for any design topic
- Create 2 creative project ideas with descriptions
- Powered by OpenAI GPT-4
- Save AI-generated content directly to assignments

### 📝 Instructor Notes Hub
- Create and organize teaching notes
- Tag-based organization system
- AI-powered note summarization
- Markdown-style formatting support

## 🛠️ Tech Stack

- **Frontend Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **UI Components:** shadcn/ui
- **Database:** Supabase (ready to integrate)
- **AI Integration:** OpenAI API
- **Icons:** Lucide React
- **Animations:** Framer Motion (installed, ready to use)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- OpenAI API key (for AI features)
- Supabase account (optional, for database persistence)

### Installation

1. **Clone and navigate to the project:**
   \`\`\`bash
   cd design-class-dashboard
   \`\`\`

2. **Install dependencies:**
   \`\`\`bash
   npm install
   \`\`\`

3. **Set up environment variables:**
   
   Copy the example environment file:
   \`\`\`bash
   cp .env.local.example .env.local
   \`\`\`

   Then edit \`.env.local\` and add your credentials:
   \`\`\`env
   # Supabase Configuration (optional for now)
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

   # OpenAI Configuration (required for AI features)
   OPENAI_API_KEY=your_openai_api_key
   \`\`\`

4. **Run the development server:**
   \`\`\`bash
   npm run dev
   \`\`\`

5. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

\`\`\`
design-class-dashboard/
├── app/
│   ├── (dashboard)/         # Dashboard routes group
│   │   ├── dashboard/       # Main dashboard page
│   │   ├── students/        # Student management
│   │   ├── syllabus/        # Syllabus & schedule
│   │   ├── assignments/     # Assignments & AI generator
│   │   ├── notes/           # Instructor notes
│   │   └── layout.tsx       # Dashboard layout with nav
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Redirects to /dashboard
│   └── globals.css          # Global styles
├── components/
│   ├── ui/                  # shadcn/ui components
│   ├── Navbar.tsx           # Top navigation bar
│   └── Sidebar.tsx          # Side navigation menu
├── lib/
│   ├── supabaseClient.ts    # Supabase config & types
│   ├── openaiClient.ts      # OpenAI integration
│   ├── placeholderData.ts   # Sample data
│   └── utils.ts             # Utility functions
└── public/                  # Static assets
\`\`\`

## 🎯 Key Features Explained

### AI Quiz Generator

Enter any design topic (e.g., "color theory", "typography", "UX wireframes") and the app will:
- Generate 5 relevant quiz questions with multiple choice options
- Create 2 creative project ideas with descriptions and learning outcomes
- Allow you to save generated content as assignments

**Note:** Requires OpenAI API key in environment variables.

### Student Management

- **Add Students:** Quick dialog form to add new students
- **Track Attendance:** Interactive checkboxes for each session
- **Monitor Grades:** Visual badges showing performance
- **Export Data:** Download complete student list as CSV

### Syllabus Management

- **Card-based View:** Beautiful visual representation of weekly topics
- **Easy Editing:** In-line editing for all syllabus items
- **Rich Content:** Include readings, notes, and assignments per week
- **Automatic Sorting:** Weeks are always displayed in order

## 🗄️ Database Setup (Optional)

The app currently uses in-memory placeholder data. To persist data with Supabase:

1. **Create a Supabase project** at [supabase.com](https://supabase.com)

2. **Run these SQL commands** in the Supabase SQL Editor:

\`\`\`sql
-- Students table
CREATE TABLE students (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  attendance BOOLEAN[],
  grade NUMERIC,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Syllabus items table
CREATE TABLE syllabus_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  week INTEGER NOT NULL,
  topic TEXT NOT NULL,
  readings TEXT,
  notes TEXT,
  assignments TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Assignments table
CREATE TABLE assignments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  due_date DATE,
  is_ai_generated BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Notes table
CREATE TABLE notes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  content TEXT NOT NULL,
  tags TEXT[],
  created_at TIMESTAMP DEFAULT NOW()
);
\`\`\`

3. **Update the component files** to use Supabase instead of local state (see \`lib/supabaseClient.ts\` for types and setup)

## 🎨 Customization

### Colors & Branding

The app uses a neutral palette with indigo accents. To customize:

1. Edit \`app/globals.css\` to change CSS variables
2. Modify the color classes in components (e.g., \`text-indigo-600\` → \`text-blue-600\`)

### Adding New Features

The modular structure makes it easy to add features:

1. Create a new page in \`app/(dashboard)/your-feature/page.tsx\`
2. Add a route to \`components/Sidebar.tsx\`
3. Create any needed components in \`components/\`

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub:**
   \`\`\`bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   \`\`\`

2. **Import to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Add environment variables in Vercel dashboard
   - Deploy!

### Environment Variables for Production

Remember to add these in your Vercel project settings:
- \`OPENAI_API_KEY\`
- \`NEXT_PUBLIC_SUPABASE_URL\` (if using Supabase)
- \`NEXT_PUBLIC_SUPABASE_ANON_KEY\` (if using Supabase)

## 📝 Available Scripts

- \`npm run dev\` - Start development server
- \`npm run build\` - Build for production
- \`npm start\` - Start production server
- \`npm run lint\` - Run ESLint

## 🤝 Contributing

This is a template project. Feel free to:
- Fork and customize for your own use
- Submit issues for bugs or feature requests
- Create pull requests with improvements

## 📄 License

MIT License - feel free to use this project for your own design classes!

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)
- AI powered by [OpenAI](https://openai.com/)

---

**Happy Teaching! 🎓**

For questions or support, please open an issue on GitHub.
