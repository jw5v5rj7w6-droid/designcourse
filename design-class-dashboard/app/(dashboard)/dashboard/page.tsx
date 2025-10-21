'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, Users, FileText, TrendingUp, Clock } from 'lucide-react';
import { placeholderStudents, placeholderSyllabus, placeholderAssignments } from '@/lib/placeholderData';
import Link from 'next/link';

export default function DashboardPage() {
  const today = new Date();
  const currentWeek = 3; // Example current week
  const todaysTopic = placeholderSyllabus.find(item => item.week === currentWeek);
  
  const attendanceRate = placeholderStudents.reduce((sum, student) => {
    const attended = student.attendance.filter(a => a).length;
    return sum + (attended / student.attendance.length);
  }, 0) / placeholderStudents.length;

  const upcomingAssignments = placeholderAssignments
    .filter(a => new Date(a.due_date) > today)
    .sort((a, b) => new Date(a.due_date).getTime() - new Date(b.due_date).getTime())
    .slice(0, 3);

  const averageGrade = placeholderStudents.reduce((sum, s) => sum + (s.grade || 0), 0) / placeholderStudents.length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Students</CardTitle>
            <Users className="h-4 w-4 text-indigo-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{placeholderStudents.length}</div>
            <p className="text-xs text-gray-500 mt-1">Active in class</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Attendance Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{(attendanceRate * 100).toFixed(1)}%</div>
            <p className="text-xs text-gray-500 mt-1">Average across all sessions</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Average Grade</CardTitle>
            <FileText className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averageGrade.toFixed(1)}</div>
            <p className="text-xs text-gray-500 mt-1">Class performance</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Current Week</CardTitle>
            <Calendar className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Week {currentWeek}</div>
            <p className="text-xs text-gray-500 mt-1">Of {placeholderSyllabus.length}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Today's Topic */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-indigo-600" />
              Today's Topic
            </CardTitle>
            <CardDescription>Week {currentWeek} - {today.toLocaleDateString()}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg text-gray-900">{todaysTopic?.topic}</h3>
              <p className="text-sm text-gray-600 mt-2"><strong>Readings:</strong> {todaysTopic?.readings}</p>
              <p className="text-sm text-gray-600 mt-1"><strong>Notes:</strong> {todaysTopic?.notes}</p>
            </div>
            <Link href="/syllabus">
              <Button variant="outline" className="w-full">View Full Syllabus</Button>
            </Link>
          </CardContent>
        </Card>

        {/* Upcoming Assignments */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-indigo-600" />
              Upcoming Deadlines
            </CardTitle>
            <CardDescription>Next {upcomingAssignments.length} assignments</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {upcomingAssignments.map(assignment => (
                <div key={assignment.id} className="flex items-start justify-between border-b pb-3 last:border-0 last:pb-0">
                  <div className="flex-1">
                    <p className="font-medium text-sm text-gray-900">{assignment.title}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Due: {new Date(assignment.due_date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/assignments">
              <Button variant="outline" className="w-full">View All Assignments</Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Quick Links */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Frequently used features</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link href="/students">
              <Button variant="outline" className="w-full h-20 flex flex-col gap-2">
                <Users className="h-5 w-5" />
                <span className="text-xs">Manage Students</span>
              </Button>
            </Link>
            <Link href="/assignments">
              <Button variant="outline" className="w-full h-20 flex flex-col gap-2">
                <FileText className="h-5 w-5" />
                <span className="text-xs">AI Quiz Generator</span>
              </Button>
            </Link>
            <Link href="/syllabus">
              <Button variant="outline" className="w-full h-20 flex flex-col gap-2">
                <Calendar className="h-5 w-5" />
                <span className="text-xs">Edit Syllabus</span>
              </Button>
            </Link>
            <Link href="/notes">
              <Button variant="outline" className="w-full h-20 flex flex-col gap-2">
                <FileText className="h-5 w-5" />
                <span className="text-xs">Instructor Notes</span>
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
