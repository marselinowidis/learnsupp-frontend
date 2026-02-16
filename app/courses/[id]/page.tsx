'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { coursesAPI } from '@/lib/api';
import { LessonsList } from '@/components/course/LessonsList';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Star, Clock, Users, BookOpen, Share2 } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

interface Course {
  _id: string;
  title: string;
  description: string;
  instructor: string;
  price: number;
  rating: number;
  reviews: number;
  duration: number;
  enrollmentCount: number;
  image: string;
  deliveryMode: string;
  language: string;
  category: string;
}

interface Lesson {
  _id: string;
  title: string;
  description: string;
  order: number;
  version: number;
  modifiedBy: string;
  modifiedDate: string;
}

export default function CourseDetailPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const params = useParams();
  const courseId = params.id as string;

  const [course, setCourse] = useState<Course | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [enrolled, setEnrolled] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [enrollLoading, setEnrollLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'lessons'>('description');

  // Redirect if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  // Fetch course details and lessons
  useEffect(() => {
    const fetchData = async () => {
      try {
        const courseRes = await coursesAPI.getCourseById(courseId);
        setCourse(courseRes.data.course);

        const lessonsRes = await coursesAPI.getLessons(courseId);
        setLessons(lessonsRes.data.lessons);

        // Check if enrolled
        const enrolledRes = await coursesAPI.getEnrolledCourses();
        const isEnrolled = enrolledRes.data.courses.some((c: any) => c._id === courseId);
        setEnrolled(isEnrolled);
      } catch (error: any) {
        console.error('Learnsupp Error fetching course:', error);
        toast.error('Failed to load course details');
        router.push('/courses');
      } finally {
        setPageLoading(false);
      }
    };

    if (isAuthenticated && courseId) {
      fetchData();
    }
  }, [isAuthenticated, courseId, router]);

  const handleEnroll = async () => {
    setEnrollLoading(true);
    try {
      await coursesAPI.enrollCourse(courseId);
      toast.success('Enrolled successfully!');
      setEnrolled(true);
    } catch (error: any) {
      if (error.response?.status === 400) {
        toast.error('Already enrolled in this course');
      } else {
        toast.error('Failed to enroll');
      }
    } finally {
      setEnrollLoading(false);
    }
  };

  const handleShareCourse = async () => {
    try {
      const url = window.location.href;
      await navigator.clipboard.writeText(url);
      toast.success('Course link copied to clipboard');
    } catch (error: any) {
      console.error('Learnsupp Error copying link:', error);
      toast.error('Failed to copy course link');
    }
  };

  if (pageLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600">Loading course details...</p>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Course not found</h1>
          <Link href="/courses">
            <Button className="bg-blue-600 hover:bg-blue-700">Back to Courses</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Back button */}
      <Link
        href="/courses"
        className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold"
      >
        <ArrowLeft size={20} />
        Back to Courses
      </Link>

      {/* Main content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left side - Course image and description */}
        <div className="lg:col-span-2 space-y-6">
          {/* Hero Image */}
          <div className="relative h-80 bg-gradient-to-br from-blue-300 to-indigo-400 rounded-xl overflow-hidden">
            <img
              src={course.image}
              alt={course.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Title and basic info */}
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{course.title}</h1>

            <div className="flex flex-wrap items-center gap-6 mb-6">
              <div className="flex items-center gap-2">
                <Star size={20} className="text-yellow-400 fill-yellow-400" />
                <span className="font-semibold text-gray-900">{course.rating.toFixed(1)}</span>
                <span className="text-gray-600">({course.reviews} reviews)</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Users size={20} />
                <span>{course.enrollmentCount} students</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <BookOpen size={20} />
                <span>By {course.instructor}</span>
              </div>
            </div>

            {/* Course metadata */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="text-gray-600 text-sm mb-1">Delivery</p>
                <p className="font-semibold text-gray-900">{course.deliveryMode}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm mb-1">Duration</p>
                <p className="font-semibold text-gray-900">{course.duration}h</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm mb-1">Language</p>
                <p className="font-semibold text-gray-900">{course.language}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm mb-1">Category</p>
                <p className="font-semibold text-gray-900">{course.category}</p>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-b border-gray-200">
            <div className="flex gap-6">
              <button
                onClick={() => setActiveTab('description')}
                className={`py-3 px-1 font-semibold border-b-2 transition ${
                  activeTab === 'description'
                    ? 'text-blue-600 border-blue-600'
                    : 'text-gray-600 border-transparent hover:text-gray-900'
                }`}
              >
                Description
              </button>
              <button
                onClick={() => setActiveTab('lessons')}
                className={`py-3 px-1 font-semibold border-b-2 transition ${
                  activeTab === 'lessons'
                    ? 'text-blue-600 border-blue-600'
                    : 'text-gray-600 border-transparent hover:text-gray-900'
                }`}
              >
                Lessons ({lessons.length})
              </button>
            </div>
          </div>

          {/* Tab content */}
          {activeTab === 'description' && (
            <div className="prose prose-sm max-w-none">
              <h3 className="text-xl font-bold text-gray-900 mb-4">About this course</h3>
              <p className="text-gray-600 leading-relaxed">{course.description}</p>
              <p className="text-gray-600 leading-relaxed mt-4">
                In this comprehensive course, you'll learn everything you need to succeed in {course.category}. 
                Our expert instructor, {course.instructor}, will guide you through practical, 
                real-world examples and help you develop skills that you can apply immediately.
              </p>
            </div>
          )}

          {activeTab === 'lessons' && (
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Course Lessons</h3>
              <LessonsList lessons={lessons} />
            </div>
          )}
        </div>

        {/* Right side - Enrollment card */}
        <div>
          <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
            {/* Price */}
            <div className="mb-6">
              <p className="text-gray-600 text-sm mb-1">Price</p>
              <p className="text-4xl font-bold text-gray-900">
                {course.price === 0 ? 'Free' : `$${course.price}`}
              </p>
            </div>

            {/* Action buttons */}
            <div className="space-y-3 mb-6">
              {enrolled ? (
                <div className="bg-green-50 border-2 border-green-500 rounded-lg p-3 text-center">
                  <p className="text-green-700 font-semibold">Already Enrolled</p>
                </div>
              ) : (
                <Button
                  onClick={handleEnroll}
                  disabled={enrollLoading}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
                >
                  {enrollLoading ? 'Enrolling...' : 'Enroll Now'}
                </Button>
              )}

              <Button
                variant="outline"
                className="w-full text-blue-600 border-blue-600 hover:bg-blue-50 font-semibold py-3 rounded-lg"
                onClick={handleShareCourse}
              >
                <Share2 size={18} className="mr-2" />
                Share Course
              </Button>
            </div>

            {/* Features */}
            <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
              <div className="flex items-start gap-3">
                <Clock size={18} className="text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{course.duration} Hours</p>
                  <p className="text-gray-600 text-xs">Total course duration</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <BookOpen size={18} className="text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{lessons.length} Lessons</p>
                  <p className="text-gray-600 text-xs">Comprehensive curriculum</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users size={18} className="text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{course.enrollmentCount} Students</p>
                  <p className="text-gray-600 text-xs">Join a community of learners</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
