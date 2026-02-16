'use client';

import { BookOpen } from 'lucide-react';

interface Lesson {
  _id: string;
  title: string;
  description: string;
  order: number;
  version: number;
  modifiedBy: string;
  modifiedDate: string;
}

interface LessonsListProps {
  lessons: Lesson[];
}

export const LessonsList = ({ lessons }: LessonsListProps) => {
  if (!lessons || lessons.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-8 text-center">
        <p className="text-gray-600">No lessons available yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {lessons.map((lesson, index) => (
        <div
          key={lesson._id}
          className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition duration-200"
        >
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-lg flex items-center justify-center text-white font-semibold">
              {index + 1}
            </div>
            <div className="flex-grow">
              <h4 className="font-semibold text-gray-900 mb-1">{lesson.title}</h4>
              <p className="text-sm text-gray-600 mb-2">{lesson.description}</p>
              <div className="flex items-center gap-4 text-xs text-gray-500">
                <span>Version {lesson.version}</span>
                <span>Modified by {lesson.modifiedBy}</span>
                <span>{new Date(lesson.modifiedDate).toLocaleDateString()}</span>
              </div>
            </div>
            <button className="flex-shrink-0 text-blue-600 hover:text-blue-700 font-semibold">
              <BookOpen size={20} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
