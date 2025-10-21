# Quick Start Guide 🚀

Get your Design Class Dashboard up and running in 5 minutes!

## 1️⃣ Install Dependencies

\`\`\`bash
npm install
\`\`\`

## 2️⃣ Set Up Environment Variables

Create a \`.env.local\` file in the project root:

\`\`\`bash
cp .env.local.example .env.local
\`\`\`

Edit \`.env.local\` and add your OpenAI API key (required for AI features):

\`\`\`env
OPENAI_API_KEY=sk-your-actual-api-key-here
\`\`\`

**Note:** The app will work without Supabase initially - it uses placeholder data stored in memory.

## 3️⃣ Run Development Server

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 4️⃣ Explore Features

### Dashboard
- View class statistics and today's topic
- Quick access to all features

### Students (/students)
- Add, edit, and delete students
- Track attendance with checkboxes
- Export student data to CSV

### Syllabus (/syllabus)
- Create weekly course schedule
- Add readings, notes, and assignments
- Visual card-based layout

### Assignments (/assignments)
- **AI Quiz Generator:** Enter a topic like "color theory" and click "Generate"
- View all assignments with due dates
- Save AI-generated assignments

### Notes (/notes)
- Create instructor notes with tags
- **AI Summarize:** Click to get bullet-point summaries
- Organize with tags

## 🎨 Customization Tips

### Change Color Scheme
Edit \`app/globals.css\` to change the primary color from indigo to your preference.

### Add Your Logo
Replace the book icon in \`components/Navbar.tsx\` with your own logo component.

### Modify Placeholder Data
Edit \`lib/placeholderData.ts\` to change the example students, syllabus, etc.

## 🔑 Getting an OpenAI API Key

1. Go to [platform.openai.com](https://platform.openai.com)
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new secret key
5. Copy and paste into your \`.env.local\`

**Important:** Never commit your \`.env.local\` file to version control!

## 📦 Optional: Set Up Supabase

For persistent data storage:

1. Create account at [supabase.com](https://supabase.com)
2. Create a new project
3. Copy project URL and anon key to \`.env.local\`
4. Run SQL commands from README.md in Supabase SQL Editor
5. Update page components to use Supabase queries instead of local state

## 🐛 Troubleshooting

**AI features not working?**
- Check that OPENAI_API_KEY is set in \`.env.local\`
- Verify you have API credits in your OpenAI account
- Check browser console for error messages

**Build errors?**
- Delete \`node_modules\` and \`.next\` folders
- Run \`npm install\` again
- Clear npm cache: \`npm cache clean --force\`

**Styling looks broken?**
- Ensure Tailwind CSS compiled correctly
- Check that \`app/globals.css\` exists
- Try restarting the dev server

## 🚀 Deploy to Vercel

\`\`\`bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
\`\`\`

Don't forget to add environment variables in Vercel dashboard!

---

**Need help?** Open an issue on GitHub or check the main README.md for detailed documentation.

Happy teaching! 🎓
