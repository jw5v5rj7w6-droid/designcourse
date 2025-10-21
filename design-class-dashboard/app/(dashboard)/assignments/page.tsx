'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Sparkles, Plus, Calendar, Loader2 } from 'lucide-react';
import { placeholderAssignments } from '@/lib/placeholderData';
import { Assignment } from '@/lib/supabaseClient';
import { generateQuiz, generateAssignments } from '@/lib/openaiClient';

export default function AssignmentsPage() {
  const [assignments, setAssignments] = useState<Assignment[]>(placeholderAssignments);
  const [topic, setTopic] = useState('');
  const [quizQuestions, setQuizQuestions] = useState<string[]>([]);
  const [generatedAssignments, setGeneratedAssignments] = useState<Array<{title: string; description: string}>>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateContent = async () => {
    if (!topic.trim()) return;
    
    setIsGenerating(true);
    try {
      const [quiz, assignments] = await Promise.all([
        generateQuiz(topic),
        generateAssignments(topic)
      ]);
      
      setQuizQuestions(quiz);
      setGeneratedAssignments(assignments);
    } catch (error) {
      console.error('Error generating content:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveAssignment = (assignmentData: {title: string; description: string}) => {
    const newAssignment: Assignment = {
      id: (assignments.length + 1).toString(),
      title: assignmentData.title,
      description: assignmentData.description,
      due_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 1 week from now
      is_ai_generated: true,
    };
    setAssignments([...assignments, newAssignment]);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Assignments</h1>
        <p className="text-gray-500 mt-1">Manage assignments and use AI to generate quizzes</p>
      </div>

      {/* AI Quiz & Assignment Generator */}
      <Card className="border-indigo-200 bg-gradient-to-br from-indigo-50 to-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-indigo-600" />
            AI Quiz & Assignment Generator
          </CardTitle>
          <CardDescription>
            Enter a design topic to generate quiz questions and assignment ideas
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-1">
              <Label htmlFor="topic">Design Topic</Label>
              <Input
                id="topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., color theory, typography, UX wireframes"
                onKeyPress={(e) => e.key === 'Enter' && handleGenerateContent()}
              />
            </div>
            <div className="flex items-end">
              <Button onClick={handleGenerateContent} disabled={isGenerating || !topic.trim()}>
                {isGenerating ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 mr-2" />
                    Generate
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Generated Quiz Questions */}
          {quizQuestions.length > 0 && (
            <div className="mt-6">
              <h3 className="font-semibold text-lg mb-3">Quiz Questions</h3>
              <div className="bg-white rounded-lg border p-4 space-y-2">
                {quizQuestions.map((question, index) => (
                  <p key={index} className="text-sm text-gray-700">
                    {question}
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* Generated Assignments */}
          {generatedAssignments.length > 0 && (
            <div className="mt-6">
              <h3 className="font-semibold text-lg mb-3">Assignment Ideas</h3>
              <div className="space-y-3">
                {generatedAssignments.map((assignment, index) => (
                  <div key={index} className="bg-white rounded-lg border p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">{assignment.title}</h4>
                        <p className="text-sm text-gray-600 mt-2">{assignment.description}</p>
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleSaveAssignment(assignment)}
                      >
                        <Plus className="h-4 w-4 mr-1" />
                        Save
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Assignments List */}
      <Card>
        <CardHeader>
          <CardTitle>All Assignments</CardTitle>
          <CardDescription>View and manage course assignments</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Source</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {assignments.map((assignment) => (
                <TableRow key={assignment.id}>
                  <TableCell className="font-medium">{assignment.title}</TableCell>
                  <TableCell className="max-w-md truncate">{assignment.description}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-gray-500" />
                      {new Date(assignment.due_date).toLocaleDateString()}
                    </div>
                  </TableCell>
                  <TableCell>
                    {assignment.is_ai_generated ? (
                      <Badge variant="secondary" className="bg-indigo-100 text-indigo-700">
                        <Sparkles className="h-3 w-3 mr-1" />
                        AI Generated
                      </Badge>
                    ) : (
                      <Badge variant="outline">Manual</Badge>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
