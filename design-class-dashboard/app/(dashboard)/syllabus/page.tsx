'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Plus, Edit, Trash2, BookOpen, Calendar } from 'lucide-react';
import { placeholderSyllabus } from '@/lib/placeholderData';
import { SyllabusItem } from '@/lib/supabaseClient';

export default function SyllabusPage() {
  const [syllabusItems, setSyllabusItems] = useState<SyllabusItem[]>(placeholderSyllabus);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<SyllabusItem | null>(null);
  const [newItem, setNewItem] = useState({
    week: '',
    topic: '',
    readings: '',
    notes: '',
    assignments: '',
  });

  const handleAddItem = () => {
    const item: SyllabusItem = {
      id: (syllabusItems.length + 1).toString(),
      week: parseInt(newItem.week),
      topic: newItem.topic,
      readings: newItem.readings,
      notes: newItem.notes,
      assignments: newItem.assignments,
    };
    setSyllabusItems([...syllabusItems, item].sort((a, b) => a.week - b.week));
    setNewItem({ week: '', topic: '', readings: '', notes: '', assignments: '' });
    setIsAddDialogOpen(false);
  };

  const handleEditItem = () => {
    if (!editingItem) return;
    setSyllabusItems(syllabusItems.map(item => 
      item.id === editingItem.id ? editingItem : item
    ).sort((a, b) => a.week - b.week));
    setIsEditDialogOpen(false);
    setEditingItem(null);
  };

  const handleDeleteItem = (id: string) => {
    setSyllabusItems(syllabusItems.filter(item => item.id !== id));
  };

  const openEditDialog = (item: SyllabusItem) => {
    setEditingItem({ ...item });
    setIsEditDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Syllabus & Schedule</h1>
          <p className="text-gray-500 mt-1">Manage course schedule and weekly topics</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Week
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add Syllabus Item</DialogTitle>
              <DialogDescription>Add a new week to the course schedule.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="week">Week Number</Label>
                <Input
                  id="week"
                  type="number"
                  value={newItem.week}
                  onChange={(e) => setNewItem({ ...newItem, week: e.target.value })}
                  placeholder="1"
                />
              </div>
              <div>
                <Label htmlFor="topic">Topic</Label>
                <Input
                  id="topic"
                  value={newItem.topic}
                  onChange={(e) => setNewItem({ ...newItem, topic: e.target.value })}
                  placeholder="e.g., Introduction to Color Theory"
                />
              </div>
              <div>
                <Label htmlFor="readings">Readings</Label>
                <Textarea
                  id="readings"
                  value={newItem.readings}
                  onChange={(e) => setNewItem({ ...newItem, readings: e.target.value })}
                  placeholder="Required readings and materials"
                />
              </div>
              <div>
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  value={newItem.notes}
                  onChange={(e) => setNewItem({ ...newItem, notes: e.target.value })}
                  placeholder="Lecture notes and key points"
                />
              </div>
              <div>
                <Label htmlFor="assignments">Assignments</Label>
                <Textarea
                  id="assignments"
                  value={newItem.assignments}
                  onChange={(e) => setNewItem({ ...newItem, assignments: e.target.value })}
                  placeholder="Week's assignments"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleAddItem}>Add Week</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Calendar View */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {syllabusItems.map((item) => (
          <Card key={item.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-indigo-600" />
                  <CardTitle className="text-lg">Week {item.week}</CardTitle>
                </div>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => openEditDialog(item)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDeleteItem(item.id)}
                  >
                    <Trash2 className="h-4 w-4 text-red-600" />
                  </Button>
                </div>
              </div>
              <CardDescription className="font-semibold text-gray-900 mt-2">
                {item.topic}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  Readings
                </p>
                <p className="text-sm text-gray-600 mt-1">{item.readings}</p>
              </div>
              {item.notes && (
                <div>
                  <p className="text-sm font-medium text-gray-700">Notes</p>
                  <p className="text-sm text-gray-600 mt-1">{item.notes}</p>
                </div>
              )}
              {item.assignments && (
                <div>
                  <p className="text-sm font-medium text-gray-700">Assignments</p>
                  <p className="text-sm text-gray-600 mt-1">{item.assignments}</p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Syllabus Item</DialogTitle>
            <DialogDescription>Update the course schedule item.</DialogDescription>
          </DialogHeader>
          {editingItem && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="edit-week">Week Number</Label>
                <Input
                  id="edit-week"
                  type="number"
                  value={editingItem.week}
                  onChange={(e) => setEditingItem({ ...editingItem, week: parseInt(e.target.value) })}
                />
              </div>
              <div>
                <Label htmlFor="edit-topic">Topic</Label>
                <Input
                  id="edit-topic"
                  value={editingItem.topic}
                  onChange={(e) => setEditingItem({ ...editingItem, topic: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-readings">Readings</Label>
                <Textarea
                  id="edit-readings"
                  value={editingItem.readings}
                  onChange={(e) => setEditingItem({ ...editingItem, readings: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-notes">Notes</Label>
                <Textarea
                  id="edit-notes"
                  value={editingItem.notes}
                  onChange={(e) => setEditingItem({ ...editingItem, notes: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-assignments">Assignments</Label>
                <Textarea
                  id="edit-assignments"
                  value={editingItem.assignments || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, assignments: e.target.value })}
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleEditItem}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
