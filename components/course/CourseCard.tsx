'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Star, Clock, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Course {
  _id: string;
  title: string;
  description: string;
  instructor: string;
  price: number;
  rating: number;
  duration: number;
  enrollmentCount: number;
  image: string;
  deliveryMode: string;
}

interface CourseCardProps {
  course: Course;
  onEnroll?: (courseId: string) => void;
  isEnrolled?: boolean;
}

export const CourseCard = ({ course, onEnroll, isEnrolled }: CourseCardProps) => {
  const router = useRouter();

  const handleCardClick = () => {
    router.push(`/courses/${course._id}`);
  };

  const handleCardKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      router.push(`/courses/${course._id}`);
    }
  };

  const handleActionClick = (event: React.MouseEvent<HTMLElement>) => {
    event.stopPropagation();
  };

  return (
    <div
      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition duration-300 flex flex-col h-full cursor-pointer"
      onClick={handleCardClick}
      onKeyDown={handleCardKeyDown}
      role="link"
      tabIndex={0}
      aria-label={`View details for ${course.title}`}
    >
      {/* Image */}
      <div className="relative h-48 bg-gradient-to-br from-blue-300 to-indigo-400 overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3 bg-white bg-opacity-90 px-3 py-1 rounded-full text-xs font-semibold text-blue-600">
          {course.deliveryMode}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-grow flex flex-col">
        {/* Title */}
        <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 hover:text-blue-600 transition">
          {course.title}
        </h3>

        {/* Instructor */}
        <p className="text-sm text-gray-600 mb-3">By {course.instructor}</p>

        {/* Stats */}
        <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
          <div className="flex items-center gap-1">
            <Star size={16} className="text-yellow-400 fill-yellow-400" />
            <span className="font-semibold text-gray-900">{course.rating.toFixed(1)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock size={16} />
            <span>{course.duration}h</span>
          </div>
          <div className="flex items-center gap-1">
            <Users size={16} />
            <span>{course.enrollmentCount}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 mb-4 line-clamp-2 flex-grow">
          {course.description}
        </p>

        {/* Price and Action */}
        <div className="flex items-center justify-between gap-3 pt-4 border-t border-gray-200">
          <span className="text-lg font-bold text-gray-900">
            {course.price === 0 ? 'Free' : `$${course.price}`}
          </span>
          {isEnrolled ? (
            <Link
              href={`/courses/${course._id}`}
              className="text-blue-600 hover:text-blue-700 font-semibold text-sm"
              onClick={handleActionClick}
            >
              Continue
            </Link>
          ) : (
            <Button
              onClick={(event) => {
                event.stopPropagation();
                onEnroll?.(course._id);
              }}
              size="sm"
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              Enroll
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
