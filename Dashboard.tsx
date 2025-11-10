import { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import {
  BookOpen,
  Search,
  Bell,
  User,
  Clock,
  Award,
  Star,
  Play,
  CheckCircle2,
  BarChart3,
  Calendar,
  Moon,
  Heart,
  Flame,
  TrendingUp,
} from 'lucide-react';
import { UserData, Screen } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface DashboardProps {
  userData: UserData | null;
  onNavigate: (screen: Screen, courseId?: number) => void;
}

interface Course {
  id: number;
  title: string;
  instructor: string;
  progress: number;
  image: string;
  category: string;
  duration: string;
  rating: number;
  enrolled: number;
  nextLesson?: string;
  level: string;
}

export function Dashboard({ userData, onNavigate }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<'my-learning' | 'explore'>('my-learning');

  const enrolledCourses: Course[] = [
    {
      id: 1,
      title: 'Foundations of Aqeedah',
      instructor: 'Sheikh Abdullah Rahman',
      progress: 35,
      image: 'https://images.unsplash.com/photo-1626303298621-984f671f8a82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpc2xhbWljJTIwYXJjaGl0ZWN0dXJlJTIwbW9zcXVlfGVufDF8fHx8MTc2MjI0Mzg1N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Aqeedah',
      duration: '8 weeks',
      rating: 4.9,
      enrolled: 12450,
      nextLesson: 'The Six Pillars of Iman',
      level: 'Beginner',
    },
    {
      id: 2,
      title: 'Introduction to Quran',
      instructor: 'Ustadha Maryam Ahmed',
      progress: 58,
      image: 'https://images.unsplash.com/photo-1725561754903-b31678069c45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjByZWFkaW5nJTIwcXVyYW58ZW58MXx8fHwxNzYyMzUzNjM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Quran',
      duration: '10 weeks',
      rating: 5.0,
      enrolled: 18320,
      nextLesson: 'Understanding Surah Al-Fatiha',
      level: 'Beginner',
    },
  ];

  const exploreCourses: Course[] = [
    {
      id: 3,
      title: 'The Life of Prophet Muhammad ﷺ',
      instructor: 'Sheikh Omar Yusuf',
      progress: 0,
      image: 'https://images.unsplash.com/photo-1724415471169-d1c322ed8b58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmFiaWMlMjBjYWxsaWdyYXBoeSUyMGJvb2t8ZW58MXx8fHwxNzYyMjc4Njg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Seerah',
      duration: '12 weeks',
      rating: 4.9,
      enrolled: 15670,
      level: 'Beginner',
    },
    {
      id: 4,
      title: 'Islamic Jurisprudence Basics',
      instructor: 'Sheikh Khalid Hassan',
      progress: 0,
      image: 'https://images.unsplash.com/photo-1715347783182-93fa68d5a5e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNsaW0lMjBzdHVkZW50JTIwbGVhcm5pbmd8ZW58MXx8fHwxNzYyMjc4NjkwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Fiqh',
      duration: '6 weeks',
      rating: 4.8,
      enrolled: 9845,
      level: 'Beginner',
    },
    {
      id: 5,
      title: 'Arabic for Beginners',
      instructor: 'Ustadh Ibrahim Ali',
      progress: 0,
      image: 'https://images.unsplash.com/photo-1626303298621-984f671f8a82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpc2xhbWljJTIwYXJjaGl0ZWN0dXJlJTIwbW9zcXVlfGVufDF8fHx8MTc2MjI0Mzg1N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Arabic',
      duration: '16 weeks',
      rating: 4.7,
      enrolled: 21340,
      level: 'Beginner',
    },
  ];

  const stats = {
    coursesEnrolled: 2,
    hoursLearned: 18,
    lessonsCompleted: 24,
    currentStreak: 5,
  };

  const dailyReminder = "Indeed, with hardship comes ease. (Quran 94:6)";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-lg flex items-center justify-center">
                  <Moon className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl tracking-tight">Ilm Path</span>
              </div>
              <nav className="hidden md:flex items-center gap-6">
                <button
                  onClick={() => setActiveTab('my-learning')}
                  className={`py-2 border-b-2 transition-colors ${
                    activeTab === 'my-learning'
                      ? 'border-emerald-600 text-emerald-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  My Learning
                </button>
                <button
                  onClick={() => setActiveTab('explore')}
                  className={`py-2 border-b-2 transition-colors ${
                    activeTab === 'explore'
                      ? 'border-emerald-600 text-emerald-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Explore
                </button>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search courses..."
                  className="pl-10 w-64"
                />
              </div>
              <Button variant="ghost" size="icon">
                <Bell className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onNavigate('profile')}
              >
                <User className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="mb-2">
            As-salamu alaykum, {userData?.name || 'Seeker'}! 🌙
          </h1>
          <p className="text-gray-600">
            May your learning journey bring you closer to Allah
          </p>
        </div>

        {/* Daily Reminder */}
        <Card className="p-6 mb-8 bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-200">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Heart className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <h3 className="mb-2">Today's Reminder</h3>
              <p className="text-gray-700 italic">{dailyReminder}</p>
            </div>
          </div>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <div className="text-sm text-gray-600">Courses</div>
                <div>{stats.coursesEnrolled}</div>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <div className="text-sm text-gray-600">Hours</div>
                <div>{stats.hoursLearned}</div>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <div className="text-sm text-gray-600">Lessons</div>
                <div>{stats.lessonsCompleted}</div>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Flame className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <div className="text-sm text-gray-600">Day Streak</div>
                <div>{stats.currentStreak} 🔥</div>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {activeTab === 'my-learning' && (
              <>
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2>Continue Your Journey</h2>
                    <Badge variant="secondary" className="capitalize">
                      {userData?.knowledgeLevel || 'Beginner'}
                    </Badge>
                  </div>
                  <div className="space-y-4">
                    {enrolledCourses.map((course) => (
                      <Card
                        key={course.id}
                        className="p-4 hover:shadow-md transition-shadow cursor-pointer"
                        onClick={() => onNavigate('course', course.id)}
                      >
                        <div className="flex gap-4">
                          <div className="w-32 h-24 rounded-lg overflow-hidden flex-shrink-0">
                            <ImageWithFallback
                              src={course.image}
                              alt={course.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <div>
                                <h3 className="mb-1">{course.title}</h3>
                                <p className="text-sm text-gray-600">
                                  By {course.instructor}
                                </p>
                              </div>
                              <Badge variant="secondary">{course.category}</Badge>
                            </div>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-600">
                                  Progress: {course.progress}%
                                </span>
                                {course.nextLesson && (
                                  <span className="text-emerald-600 truncate max-w-xs">
                                    Next: {course.nextLesson}
                                  </span>
                                )}
                              </div>
                              <Progress value={course.progress} className="[&>div]:bg-emerald-600" />
                            </div>
                            <div className="mt-3">
                              <Button size="sm" className="gap-2 bg-emerald-600 hover:bg-emerald-700">
                                <Play className="w-4 h-4" /> Continue
                              </Button>
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Learning Path */}
                <Card className="p-6 bg-gradient-to-br from-emerald-50 to-teal-50">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="mb-2">Your Learning Path</h3>
                      <p className="text-gray-600 mb-4">
                        Based on your goal: "{userData?.primaryGoal || 'Build a strong foundation in Islam'}"
                      </p>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span className="text-gray-700">Foundations of Aqeedah (In Progress)</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span className="text-gray-700">Introduction to Quran (In Progress)</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm opacity-60">
                          <div className="w-4 h-4 border-2 border-gray-400 rounded-full" />
                          <span className="text-gray-600">The Life of Prophet Muhammad ﷺ (Recommended Next)</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </>
            )}

            {activeTab === 'explore' && (
              <>
                <div>
                  <h2 className="mb-4">Recommended for You</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {exploreCourses.map((course) => (
                      <Card
                        key={course.id}
                        className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                        onClick={() => onNavigate('course', course.id)}
                      >
                        <div className="aspect-video relative overflow-hidden">
                          <ImageWithFallback
                            src={course.image}
                            alt={course.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-3 right-3">
                            <Badge className="bg-white text-gray-900">
                              {course.category}
                            </Badge>
                          </div>
                        </div>
                        <div className="p-4">
                          <h3 className="mb-1">{course.title}</h3>
                          <p className="text-sm text-gray-600 mb-3">
                            By {course.instructor}
                          </p>
                          <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                              <span>{course.rating}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              <span>{course.duration}</span>
                            </div>
                            <Badge variant="outline" className="text-xs">{course.level}</Badge>
                          </div>
                          <Button className="w-full bg-emerald-600 hover:bg-emerald-700" variant="outline">
                            Enroll Now
                          </Button>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Browse by Category */}
                <div>
                  <h3 className="mb-4">Browse by Topic</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {['Aqeedah', 'Quran', 'Seerah', 'Fiqh', 'Hadith', 'Arabic'].map((category) => (
                      <Button key={category} variant="outline" className="justify-start">
                        {category}
                      </Button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Weekly Goal */}
            <Card className="p-6">
              <h3 className="mb-4">Weekly Goal</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2 text-sm">
                    <span className="text-gray-600">
                      {userData?.learningPace === 'relaxed' ? '1.5 of 2 hours' :
                       userData?.learningPace === 'intensive' ? '5 of 7 hours' :
                       '3 of 5 hours'} completed
                    </span>
                    <span>
                      {userData?.learningPace === 'relaxed' ? '75' :
                       userData?.learningPace === 'intensive' ? '71' :
                       '60'}%
                    </span>
                  </div>
                  <Progress 
                    value={userData?.learningPace === 'relaxed' ? 75 :
                           userData?.learningPace === 'intensive' ? 71 :
                           60} 
                    className="[&>div]:bg-emerald-600" 
                  />
                </div>
                <p className="text-sm text-gray-600">
                  {userData?.learningPace === 'relaxed' 
                    ? "You're doing great at your relaxed pace! 🌙"
                    : userData?.learningPace === 'intensive'
                    ? "Excellent dedication to your intensive learning! 🚀"
                    : "Great progress! Keep up the balanced pace ⭐"}
                </p>
              </div>
            </Card>

            {/* Prayer Times */}
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Moon className="w-5 h-5 text-emerald-600" />
                <h3>Prayer Times</h3>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between py-2 border-b">
                  <span className="text-gray-600">Fajr</span>
                  <span>5:42 AM</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b">
                  <span className="text-gray-600">Dhuhr</span>
                  <span>12:15 PM</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b bg-emerald-50 px-2 -mx-2 rounded">
                  <span className="text-emerald-900">Asr</span>
                  <span className="text-emerald-900">3:30 PM</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b">
                  <span className="text-gray-600">Maghrib</span>
                  <span>6:02 PM</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-gray-600">Isha</span>
                  <span>7:25 PM</span>
                </div>
              </div>
            </Card>

            {/* Upcoming */}
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="w-5 h-5" />
                <h3>Upcoming</h3>
              </div>
              <div className="space-y-3">
                <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200">
                  <div className="text-sm text-emerald-900 mb-1">
                    Live Q&A with Sheikh Abdullah
                  </div>
                  <div className="text-xs text-emerald-600">
                    Today at 7:00 PM
                  </div>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="text-sm mb-1">
                    Quiz: Pillars of Iman
                  </div>
                  <div className="text-xs text-gray-600">
                    Due in 2 days
                  </div>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="text-sm mb-1">
                    Ramadan Prep Course
                  </div>
                  <div className="text-xs text-gray-600">
                    Starts next week
                  </div>
                </div>
              </div>
            </Card>

            {/* Achievements */}
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5" />
                <h3>Recent Badges</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-xl">
                    🌱
                  </div>
                  <div>
                    <div className="text-sm">New Beginning</div>
                    <div className="text-xs text-gray-600">Started your first course</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-xl">
                    🔥
                  </div>
                  <div>
                    <div className="text-sm">5 Day Streak</div>
                    <div className="text-xs text-gray-600">Keep it going!</div>
                  </div>
                </div>
              </div>
            </Card>

            {/* This Week */}
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="w-5 h-5" />
                <h3>This Week</h3>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Lessons Completed</span>
                  <span>8</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Quiz Score Avg</span>
                  <span>92%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Study Time</span>
                  <span>3.2 hrs</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
