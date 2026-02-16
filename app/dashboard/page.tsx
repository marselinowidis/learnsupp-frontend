'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { coursesAPI } from '@/lib/api';
import { CourseCard } from '@/components/course/CourseCard';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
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
}

export default function DashboardPage() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const router = useRouter();
  const [courses, setCourses] = useState<Course[]>([]);
  const [featuredCourses, setFeaturedCourses] = useState<Course[]>([]);
  const [enrolledCourses, setEnrolledCourses] = useState<Course[]>([]);
  const [coursesLoading, setCoursesLoading] = useState(true);

  // Redirect if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  // Fetch courses
  useEffect(() => {
    const fetchData = async () => {
      try {
        const coursesRes = await coursesAPI.getAllCourses();
        setCourses(coursesRes.data.courses);
        setFeaturedCourses(coursesRes.data.courses.slice(0, 4));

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
      fetchData();
    }
  }, [isAuthenticated]);

  const handleEnroll = async (courseId: string) => {
    try {
      await coursesAPI.enrollCourse(courseId);
      toast.success('Enrolled successfully!');
      // Refresh enrolled courses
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
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Welcome back, {user?.fullName}!
        </h1>
        <p className="text-gray-600">Continue learning and master new skills</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-600">
          <p className="text-gray-600 text-sm mb-2">Total Courses</p>
          <p className="text-3xl font-bold text-gray-900">{courses.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-indigo-600">
          <p className="text-gray-600 text-sm mb-2">Enrolled Courses</p>
          <p className="text-3xl font-bold text-gray-900">{enrolledCourses.length}</p>
        </div>
        <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl shadow-md p-6 text-white">
          <p className="text-blue-100 text-sm mb-2">Learning Progress</p>
          <p className="text-3xl font-bold">
            {enrolledCourses.length > 0 ? Math.floor((enrolledCourses.length / courses.length) * 100) : 0}%
          </p>
        </div>
      </div>

      {/* Featured Courses Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Featured Courses</h2>
          <Link
            href="/courses"
            className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-2"
          >
            View all <ArrowRight size={18} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCourses.map((course) => (
            <CourseCard
              key={course._id}
              course={course}
              onEnroll={handleEnroll}
              isEnrolled={enrolledCourses.some((c) => c._id === course._id)}
            />
          ))}
        </div>
      </div>

      {/* My Learning Section */}
      {enrolledCourses.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">My Learning</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrolledCourses.map((course) => (
              <CourseCard
                key={course._id}
                course={course}
                isEnrolled={true}
              />
            ))}
          </div>
        </div>
      )}

      {/* Empty state */}
      {enrolledCourses.length === 0 && (
        <div className="bg-white rounded-xl shadow-md p-12 text-center">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No courses yet</h3>
          <p className="text-gray-600 mb-6">Explore our course catalog and start learning</p>
          <Link href="/courses">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              Browse Courses
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
