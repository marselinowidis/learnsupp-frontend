'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { coursesAPI } from '@/lib/api';
import { CourseCard } from '@/components/course/CourseCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search } from 'lucide-react';
import { toast } from 'sonner';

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
  category: string;
}

const CATEGORIES = [
  'All Categories',
  'Product Design',
  'Technology',
  'Learning Skills',
  'Business',
  'Education',
];

const DELIVERY_MODES = ['All Modes', 'Online', 'Classroom', 'Hybrid'];

export default function CoursesPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [debouncedSearch, setDebouncedSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState('All Categories');
  const [deliveryMode, setDeliveryMode] = useState('All Modes');
  const [courses, setCourses] = useState<Course[]>([]);
  const [enrolledCourses, setEnrolledCourses] = useState<Course[]>([]);
  const [coursesLoading, setCoursesLoading] = useState(true);

  // Redirect if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  // Debounce search input to avoid refetch on every keystroke
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedSearch(search);
    }, 400);

    return () => clearTimeout(timeoutId);
  }, [search]);

  // Fetch courses
  useEffect(() => {
    const fetchData = async () => {
      try {
        const coursesRes = await coursesAPI.getAllCourses(
          debouncedSearch,
          category !== 'All Categories' ? category : undefined,
          deliveryMode !== 'All Modes' ? deliveryMode : undefined
        );
        setCourses(coursesRes.data.courses);

        const enrolledRes = await coursesAPI.getEnrolledCourses();
        setEnrolledCourses(enrolledRes.data.courses);
      } catch (error: any) {
        console.error('Learnsupp Error fetching courses:', error);
        toast.error('Failed to load courses');
      } finally {
        setCoursesLoading(false);
      }
    };

    if (isAuthenticated) {
      setCoursesLoading(true);
      fetchData();
    }
  }, [debouncedSearch, category, deliveryMode, isAuthenticated]);

  const handleEnroll = async (courseId: string) => {
    try {
      await coursesAPI.enrollCourse(courseId);
      toast.success('Enrolled successfully!');
      const enrolledRes = await coursesAPI.getEnrolledCourses();
      setEnrolledCourses(enrolledRes.data.courses);
    } catch (error: any) {
      if (error.response?.status === 400) {
        toast.error('Already enrolled in this course');
      } else {
        toast.error('Failed to enroll in course');
      }
    }
  };

  if (isLoading || coursesLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600">Loading courses...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Explore Courses</h1>
        <p className="text-gray-600">Discover and enroll in courses to expand your skills</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-md p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Search */}
          <div className="lg:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search Courses
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-3 text-gray-400" size={20} />
              <Input
                placeholder="Search by title or description..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 w-full"
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category
            </label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Delivery Mode */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Delivery Mode
            </label>
            <Select value={deliveryMode} onValueChange={setDeliveryMode}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {DELIVERY_MODES.map((mode) => (
                  <SelectItem key={mode} value={mode}>
                    {mode}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Active Filters Display */}
        {(search || category !== 'All Categories' || deliveryMode !== 'All Modes') && (
          <div className="flex flex-wrap gap-2 pt-4">
            {search && (
              <button
                onClick={() => setSearch('')}
                className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm flex items-center gap-2"
              >
                Search: {search}
                <span className="font-bold">×</span>
              </button>
            )}
            {category !== 'All Categories' && (
              <button
                onClick={() => setCategory('All Categories')}
                className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm flex items-center gap-2"
              >
                {category}
                <span className="font-bold">×</span>
              </button>
            )}
            {deliveryMode !== 'All Modes' && (
              <button
                onClick={() => setDeliveryMode('All Modes')}
                className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm flex items-center gap-2"
              >
                {deliveryMode}
                <span className="font-bold">×</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Results */}
      <div>
        <p className="text-gray-600 mb-6">
          Found <span className="font-bold text-gray-900">{courses.length}</span> courses
        </p>

        {courses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <CourseCard
                key={course._id}
                course={course}
                onEnroll={handleEnroll}
                isEnrolled={enrolledCourses.some((c) => c._id === course._id)}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No courses found</h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
