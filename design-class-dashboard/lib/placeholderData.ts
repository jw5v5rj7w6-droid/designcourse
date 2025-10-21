import { Student, SyllabusItem, Assignment, Note } from './supabaseClient';

export const placeholderStudents: Student[] = [
  {
    id: '1',
    name: 'Emma Johnson',
    email: 'emma.j@example.com',
    attendance: [true, true, false, true, true, true, false, true],
    grade: 92,
  },
  {
    id: '2',
    name: 'Liam Chen',
    email: 'liam.c@example.com',
    attendance: [true, true, true, true, false, true, true, true],
    grade: 88,
  },
  {
    id: '3',
    name: 'Sophia Martinez',
    email: 'sophia.m@example.com',
    attendance: [false, true, true, true, true, true, true, true],
    grade: 95,
  },
  {
    id: '4',
    name: 'Noah Williams',
    email: 'noah.w@example.com',
    attendance: [true, false, true, true, true, false, true, true],
    grade: 85,
  },
  {
    id: '5',
    name: 'Olivia Brown',
    email: 'olivia.b@example.com',
    attendance: [true, true, true, false, true, true, true, false],
    grade: 90,
  },
];

export const placeholderSyllabus: SyllabusItem[] = [
  {
    id: '1',
    week: 1,
    topic: 'Introduction to Design Principles',
    readings: 'The Design of Everyday Things (Chapter 1-2)',
    notes: 'Cover basic design thinking, user-centered design',
    assignments: 'Design audit of everyday objects',
  },
  {
    id: '2',
    week: 2,
    topic: 'Color Theory Fundamentals',
    readings: 'Interaction of Color by Josef Albers',
    notes: 'Color wheel, complementary colors, psychology of color',
    assignments: 'Create color palettes for different moods',
  },
  {
    id: '3',
    week: 3,
    topic: 'Typography Basics',
    readings: 'Thinking with Type (Chapter 1-3)',
    notes: 'Font families, hierarchy, readability',
    assignments: 'Typography poster design',
  },
  {
    id: '4',
    week: 4,
    topic: 'Layout and Composition',
    readings: 'Grid Systems in Graphic Design',
    notes: 'Golden ratio, rule of thirds, white space',
    assignments: 'Magazine spread layout',
  },
  {
    id: '5',
    week: 5,
    topic: 'User Interface Design',
    readings: 'Don\'t Make Me Think (Chapter 1-5)',
    notes: 'UI patterns, accessibility, responsive design',
    assignments: 'Mobile app interface mockup',
  },
  {
    id: '6',
    week: 6,
    topic: 'UX Wireframing',
    readings: 'The Elements of User Experience',
    notes: 'Information architecture, user flows',
    assignments: 'Website wireframe project',
  },
];

export const placeholderAssignments: Assignment[] = [
  {
    id: '1',
    title: 'Color Palette Design Challenge',
    description: 'Create three distinct color palettes for different brand personalities: playful, professional, and eco-friendly.',
    due_date: '2025-10-28',
    is_ai_generated: false,
  },
  {
    id: '2',
    title: 'Typography Hierarchy Exercise',
    description: 'Design a event poster demonstrating proper typographic hierarchy using only two font families.',
    due_date: '2025-11-04',
    is_ai_generated: false,
  },
  {
    id: '3',
    title: 'Mobile App UI Redesign',
    description: 'Choose an existing mobile app and redesign its key screens with improved UI principles.',
    due_date: '2025-11-11',
    is_ai_generated: false,
  },
];

export const placeholderNotes: Note[] = [
  {
    id: '1',
    content: `# Week 2 Lecture Notes\n\n## Color Theory Session\n\n- Students showed great engagement with the color psychology discussion\n- Need to spend more time on complementary vs analogous colors next session\n- Recommended resources: Adobe Color, Coolors.co\n- Next week: Focus on accessibility and color contrast ratios`,
    tags: ['color-theory', 'lecture', 'week-2'],
  },
  {
    id: '2',
    content: `# Assignment Grading Notes\n\n## Typography Project Feedback\n\n- Most students struggled with hierarchy\n- Common mistake: using too many font weights\n- Excellent submissions from Emma and Sophia\n- Consider creating a typography checklist for future assignments`,
    tags: ['grading', 'typography', 'feedback'],
  },
  {
    id: '3',
    content: `# Ideas for Future Classes\n\n- Guest speaker from local design agency?\n- Field trip to design museum\n- Workshop on Figma prototyping\n- Student portfolio review sessions\n- Design critique circle (peer review)`,
    tags: ['ideas', 'planning', 'curriculum'],
  },
];
