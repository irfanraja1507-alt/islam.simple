import { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  BookOpen,
  ArrowLeft,
  Play,
  CheckCircle2,
  Lock,
  Clock,
  Award,
  Star,
  Users,
  FileText,
  Video,
  Download,
  MessageSquare,
  Moon,
  Heart,
  HelpCircle,
} from 'lucide-react';
import { Screen } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CourseDetailProps {
  courseId: number;
  onNavigate: (screen: Screen) => void;
}

interface Lesson {
  id: number;
  title: string;
  duration: string;
  type: 'video' | 'reading' | 'quiz';
  completed: boolean;
  locked: boolean;
}

interface Module {
  id: number;
  title: string;
  lessons: Lesson[];
}

export function CourseDetail({ courseId, onNavigate }: CourseDetailProps) {
  const [currentLesson, setCurrentLesson] = useState<number | null>(null);
  const [showVideo, setShowVideo] = useState(false);

  // Mock course data - Islamic content
  const course = {
    id: courseId,
    title: 'Foundations of Aqeedah',
    instructor: {
      name: 'Sheikh Abdullah Rahman',
      title: 'Scholar in Islamic Theology',
      credentials: 'PhD Islamic Studies, Al-Azhar University',
      students: 28000,
      rating: 4.9,
    },
    description: 'Begin your journey with the most fundamental aspect of Islam - belief (Aqeedah). This course covers the six pillars of Iman in a simple, accessible way designed for complete beginners. Learn what every Muslim should know about Allah, His Angels, His Books, His Messengers, the Last Day, and Divine Decree.',
    image: 'https://images.unsplash.com/photo-1626303298621-984f671f8a82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpc2xhbWljJTIwYXJjaGl0ZWN0dXJlJTIwbW9zcXVlfGVufDF8fHx8MTc2MjI0Mzg1N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.9,
    students: 12450,
    duration: '8 weeks',
    level: 'Beginner',
    language: 'English with Arabic terms',
    progress: 35,
    lastAccessed: 'The Six Pillars of Iman',
  };

  const modules: Module[] = [
    {
      id: 1,
      title: 'Introduction to Islamic Belief',
      lessons: [
        { id: 1, title: 'Welcome & What is Aqeedah?', duration: '8:24', type: 'video', completed: true, locked: false },
        { id: 2, title: 'Why is Aqeedah Important?', duration: '10:15', type: 'video', completed: true, locked: false },
        { id: 3, title: 'The Testimony of Faith Explained', duration: '12:30', type: 'video', completed: true, locked: false },
        { id: 4, title: 'Introduction Quiz', duration: '5 min', type: 'quiz', completed: true, locked: false },
      ],
    },
    {
      id: 2,
      title: 'The Six Pillars of Iman',
      lessons: [
        { id: 5, title: 'Overview of the Six Pillars', duration: '9:42', type: 'video', completed: true, locked: false },
        { id: 6, title: 'Pillar 1: Belief in Allah', duration: '18:20', type: 'video', completed: true, locked: false },
        { id: 7, title: 'Understanding Tawheed (Oneness)', duration: '22:10', type: 'reading', completed: false, locked: false },
        { id: 8, title: 'Pillar 2: Belief in Angels', duration: '15:35', type: 'video', completed: false, locked: false },
        { id: 9, title: 'Knowledge Check: First Two Pillars', duration: '10 min', type: 'quiz', completed: false, locked: false },
      ],
    },
    {
      id: 3,
      title: 'Belief in Divine Books & Messengers',
      lessons: [
        { id: 10, title: 'Pillar 3: Belief in Divine Books', duration: '16:45', type: 'video', completed: false, locked: false },
        { id: 11, title: 'The Quran: Final Revelation', duration: '19:30', type: 'video', completed: false, locked: false },
        { id: 12, title: 'Pillar 4: Belief in Messengers', duration: '17:20', type: 'video', completed: false, locked: false },
        { id: 13, title: 'Prophet Muhammad ﷺ: The Last Prophet', duration: '20:15', type: 'reading', completed: false, locked: false },
        { id: 14, title: 'Reflection Quiz', duration: '10 min', type: 'quiz', completed: false, locked: false },
      ],
    },
    {
      id: 4,
      title: 'The Last Day & Divine Decree',
      lessons: [
        { id: 15, title: 'Pillar 5: Belief in the Last Day', duration: '18:00', type: 'video', completed: false, locked: true },
        { id: 16, title: 'Life After Death in Islam', duration: '16:45', type: 'reading', completed: false, locked: true },
        { id: 17, title: 'Pillar 6: Belief in Divine Decree', duration: '22:30', type: 'video', completed: false, locked: true },
        { id: 18, title: 'Understanding Qadr (Destiny)', duration: '15:20', type: 'reading', completed: false, locked: true },
        { id: 19, title: 'Final Assessment', duration: '15 min', type: 'quiz', completed: false, locked: true },
      ],
    },
  ];

  const getTypeIcon = (type: Lesson['type']) => {
    switch (type) {
      case 'video':
        return <Video className="w-4 h-4" />;
      case 'reading':
        return <FileText className="w-4 h-4" />;
      case 'quiz':
        return <Award className="w-4 h-4" />;
    }
  };

  const totalLessons = modules.reduce((acc, module) => acc + module.lessons.length, 0);
  const completedLessons = modules.reduce(
    (acc, module) => acc + module.lessons.filter((l) => l.completed).length,
    0
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onNavigate('dashboard')}
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-lg flex items-center justify-center">
                  <Moon className="w-4 h-4 text-white" />
                </div>
                <span className="tracking-tight">Ilm Path</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 text-sm">
                <span className="text-gray-600">Progress:</span>
                <span>{course.progress}%</span>
              </div>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Resources
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Video Player / Hero */}
            {showVideo ? (
              <Card className="overflow-hidden">
                <div className="aspect-video bg-gray-900 flex items-center justify-center">
                  <div className="text-center text-white">
                    <Play className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p>Video Player</p>
                    <p className="text-sm opacity-75">
                      {currentLesson ? `Lesson ${currentLesson}` : 'Select a lesson to start'}
                    </p>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2>The Six Pillars of Iman</h2>
                    <Button variant="outline" size="sm" onClick={() => setShowVideo(false)}>
                      Close
                    </Button>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Learn the fundamental pillars of Islamic belief that every Muslim should understand. 
                    This lesson provides a clear overview of what we believe and why.
                  </p>
                  <div className="flex gap-3">
                    <Button className="flex-1 bg-emerald-600 hover:bg-emerald-700">Mark as Complete</Button>
                    <Button variant="outline" className="flex-1">Next Lesson</Button>
                  </div>
                </div>
              </Card>
            ) : (
              <div className="relative rounded-2xl overflow-hidden">
                <div className="aspect-video">
                  <ImageWithFallback
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                  <div className="p-8 text-white w-full">
                    <Badge className="mb-3 bg-emerald-600 text-white border-0">Aqeedah</Badge>
                    <h1 className="mb-2 text-white">{course.title}</h1>
                    <p className="text-white/90 mb-4">
                      By {course.instructor.name} • {course.students.toLocaleString()} students
                    </p>
                    <Button size="lg" onClick={() => setShowVideo(true)} className="gap-2 bg-emerald-600 hover:bg-emerald-700">
                      <Play className="w-5 h-5" /> Continue Learning
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Progress Card */}
            <Card className="p-6 bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-200">
              <div className="flex items-center justify-between mb-4">
                <h3>Your Progress</h3>
                <span className="text-sm text-gray-600">
                  {completedLessons} of {totalLessons} lessons completed
                </span>
              </div>
              <Progress value={course.progress} className="mb-2 [&>div]:bg-emerald-600" />
              <p className="text-sm text-gray-600">
                MashaaAllah! You're making excellent progress on your learning journey.
              </p>
            </Card>

            {/* Tabs */}
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="w-full justify-start">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
                <TabsTrigger value="questions">Q&A</TabsTrigger>
              </TabsList>
              
              <TabsContent value="overview" className="space-y-6 mt-6">
                <Card className="p-6">
                  <h3 className="mb-4">About This Course</h3>
                  <p className="text-gray-600 mb-6">
                    {course.description}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="text-sm text-gray-600">Duration</div>
                        <div>{course.duration}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Award className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="text-sm text-gray-600">Level</div>
                        <div>{course.level}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="text-sm text-gray-600">Students</div>
                        <div>{course.students.toLocaleString()}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Star className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="text-sm text-gray-600">Rating</div>
                        <div>{course.rating} / 5.0</div>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="mb-4">What You'll Learn</h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {[
                      'The six pillars of Islamic belief (Iman)',
                      'The concept of Tawheed (Oneness of Allah)',
                      'The role and nature of angels in Islam',
                      'Divine Books revealed to prophets',
                      'Prophets and Messengers throughout history',
                      'The Day of Judgment and afterlife',
                      'Understanding Divine Decree (Qadr)',
                      'How belief affects daily practice',
                    ].map((item, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="p-6 bg-emerald-50 border-emerald-200">
                  <div className="flex items-start gap-4">
                    <Heart className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="mb-2">Perfect for Beginners</h3>
                      <p className="text-gray-700">
                        This course is designed specifically for those with little to no background in Islamic knowledge. 
                        Every concept is explained from the ground up with clear examples and patience. You're encouraged 
                        to ask questions and learn at your own pace.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Users className="w-8 h-8 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="mb-1">{course.instructor.name}</h3>
                      <p className="text-sm text-gray-600 mb-1">{course.instructor.title}</p>
                      <p className="text-sm text-gray-600">{course.instructor.credentials}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Sheikh Abdullah is a dedicated Islamic scholar who has specialized in making traditional Islamic 
                    knowledge accessible to contemporary audiences. With a gentle teaching style and deep understanding 
                    of both classical texts and modern contexts, he has helped thousands of students build a strong 
                    foundation in their Islamic knowledge.
                  </p>
                  <div className="flex gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span>{course.instructor.rating} Instructor Rating</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{course.instructor.students.toLocaleString()} Students</span>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="curriculum" className="space-y-4 mt-6">
                {modules.map((module) => (
                  <Card key={module.id} className="overflow-hidden">
                    <div className="p-4 bg-emerald-50 border-b border-emerald-100">
                      <h3>{module.title}</h3>
                      <p className="text-sm text-gray-600">
                        {module.lessons.length} lessons
                      </p>
                    </div>
                    <div className="divide-y">
                      {module.lessons.map((lesson) => (
                        <button
                          key={lesson.id}
                          onClick={() => {
                            if (!lesson.locked) {
                              setCurrentLesson(lesson.id);
                              setShowVideo(true);
                            }
                          }}
                          disabled={lesson.locked}
                          className="w-full p-4 flex items-center gap-4 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-left"
                        >
                          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                            {lesson.completed ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                            ) : lesson.locked ? (
                              <Lock className="w-4 h-4 text-gray-400" />
                            ) : (
                              getTypeIcon(lesson.type)
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="mb-0.5">{lesson.title}</div>
                            <div className="flex items-center gap-3 text-sm text-gray-600">
                              <span className="capitalize">{lesson.type}</span>
                              <span>•</span>
                              <span>{lesson.duration}</span>
                            </div>
                          </div>
                          {!lesson.locked && !lesson.completed && (
                            <Play className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                          )}
                        </button>
                      ))}
                    </div>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="reviews" className="space-y-4 mt-6">
                <Card className="p-6">
                  <div className="flex items-center gap-8 mb-6">
                    <div className="text-center">
                      <div className="text-5xl mb-2">{course.rating}</div>
                      <div className="flex items-center gap-1 mb-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(course.rating)
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <div className="text-sm text-gray-600">Course Rating</div>
                    </div>
                    <div className="flex-1 space-y-2">
                      {[5, 4, 3, 2, 1].map((stars) => (
                        <div key={stars} className="flex items-center gap-3">
                          <div className="text-sm text-gray-600 w-12">
                            {stars} stars
                          </div>
                          <Progress
                            value={stars === 5 ? 82 : stars === 4 ? 15 : 3}
                            className="flex-1"
                          />
                          <div className="text-sm text-gray-600 w-8">
                            {stars === 5 ? '82%' : stars === 4 ? '15%' : '3%'}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>

                {/* Sample Reviews */}
                {[
                  {
                    name: 'Sarah M.',
                    rating: 5,
                    date: '2 weeks ago',
                    comment: 'SubhanAllah! This course explained Aqeedah in such a clear way. As a complete beginner, I finally understand the basics of Islamic belief. Sheikh Abdullah is patient and thorough.',
                  },
                  {
                    name: 'Ahmed K.',
                    rating: 5,
                    date: '3 weeks ago',
                    comment: 'As a revert, this was exactly what I needed. The concepts are broken down beautifully and I never felt lost or overwhelmed. JazakAllahu khayran!',
                  },
                  {
                    name: 'Fatima R.',
                    rating: 5,
                    date: '1 month ago',
                    comment: 'Excellent course! I grew up Muslim but never really understood what I believed and why. This course filled so many gaps in my knowledge. Highly recommend!',
                  },
                ].map((review, index) => (
                  <Card key={index} className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                        <span className="text-emerald-700">{review.name[0]}</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <div className="mb-1">{review.name}</div>
                            <div className="flex items-center gap-2">
                              <div className="flex items-center">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-3 h-3 ${
                                      i < review.rating
                                        ? 'fill-amber-400 text-amber-400'
                                        : 'text-gray-300'
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="text-sm text-gray-600">{review.date}</span>
                            </div>
                          </div>
                        </div>
                        <p className="text-gray-600">{review.comment}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="questions" className="mt-6">
                <Card className="p-8 text-center mb-6">
                  <HelpCircle className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
                  <h3 className="mb-2">Ask Questions Freely</h3>
                  <p className="text-gray-600 mb-4">
                    Have questions about the course content? Our community and instructors are here to help.
                    No question is too basic!
                  </p>
                  <Button className="bg-emerald-600 hover:bg-emerald-700">Ask a Question</Button>
                </Card>

                {/* Sample Q&A */}
                <div className="space-y-4">
                  {[
                    {
                      question: 'What is the difference between Iman and Islam?',
                      answer: 'Great question! Iman refers to belief in the heart, while Islam refers to the physical practices. We cover this distinction in detail in Lesson 2.',
                      asker: 'Ali R.',
                      responder: 'Sheikh Abdullah Rahman',
                      votes: 15,
                    },
                    {
                      question: 'Do I need to memorize all the names of angels?',
                      answer: 'No, you don\'t need to memorize all of them. Focus on understanding the main angels and their roles, which we discuss in the lessons.',
                      asker: 'Khadija M.',
                      responder: 'Teaching Assistant',
                      votes: 8,
                    },
                  ].map((qa, index) => (
                    <Card key={index} className="p-6">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <HelpCircle className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <div className="mb-2">{qa.question}</div>
                          <div className="text-sm text-gray-600">Asked by {qa.asker}</div>
                        </div>
                      </div>
                      <div className="pl-14 p-4 bg-emerald-50 rounded-lg border-l-4 border-emerald-600">
                        <p className="text-gray-700 mb-2">{qa.answer}</p>
                        <div className="text-sm text-emerald-700">— {qa.responder}</div>
                      </div>
                      <div className="mt-3 pl-14 text-sm text-gray-600">
                        {qa.votes} people found this helpful
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="p-6 sticky top-24">
              <h3 className="mb-4">Course Content</h3>
              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Total Lessons</span>
                  <span>{totalLessons}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Completed</span>
                  <span>{completedLessons}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Time Remaining</span>
                  <span>~4.5 hours</span>
                </div>
              </div>
              <Button className="w-full mb-3 bg-emerald-600 hover:bg-emerald-700" onClick={() => setShowVideo(true)}>
                <Play className="w-4 h-4 mr-2" />
                Continue Learning
              </Button>
              <Button variant="outline" className="w-full">
                <Download className="w-4 h-4 mr-2" />
                Download Notes
              </Button>
            </Card>

            {/* Course Features */}
            <Card className="p-6">
              <h3 className="mb-4">This Course Includes</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3">
                  <Video className="w-4 h-4 text-gray-400" />
                  <span>High-quality video lessons</span>
                </div>
                <div className="flex items-center gap-3">
                  <FileText className="w-4 h-4 text-gray-400" />
                  <span>Downloadable resources</span>
                </div>
                <div className="flex items-center gap-3">
                  <Award className="w-4 h-4 text-gray-400" />
                  <span>Certificate upon completion</span>
                </div>
                <div className="flex items-center gap-3">
                  <MessageSquare className="w-4 h-4 text-gray-400" />
                  <span>Q&A with instructors</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span>Lifetime access</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
