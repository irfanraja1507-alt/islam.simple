import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  BookOpen,
  ArrowLeft,
  User,
  Award,
  Settings,
  Bell,
  Shield,
  Mail,
  Calendar,
  Edit2,
  Clock,
  Target,
  Moon,
  Heart,
  Flame,
} from 'lucide-react';
import { UserData, Screen } from '../App';

interface ProfileProps {
  userData: UserData | null;
  onNavigate: (screen: Screen) => void;
}

export function Profile({ userData, onNavigate }: ProfileProps) {
  const achievements = [
    {
      id: 1,
      title: 'New Beginning',
      description: 'Started your Islamic learning journey',
      icon: '🌱',
      earned: true,
      date: 'Oct 20, 2025',
    },
    {
      id: 2,
      title: '5 Day Streak',
      description: 'Maintained consistent learning for 5 days',
      icon: '🔥',
      earned: true,
      date: 'Oct 29, 2025',
    },
    {
      id: 3,
      title: 'First Course',
      description: 'Completed your first Islamic course',
      icon: '🎓',
      earned: false,
      date: null,
    },
    {
      id: 4,
      title: 'Question Asker',
      description: 'Asked your first question to an instructor',
      icon: '❓',
      earned: true,
      date: 'Oct 25, 2025',
    },
    {
      id: 5,
      title: 'Dedicated Seeker',
      description: 'Complete 50 lessons',
      icon: '📚',
      earned: false,
      date: null,
    },
    {
      id: 6,
      title: 'Perfect Score',
      description: 'Score 100% on any quiz',
      icon: '💯',
      earned: false,
      date: null,
    },
  ];

  const certificates = [
    {
      id: 1,
      title: 'Foundations of Aqeedah',
      issueDate: 'November 15, 2025',
      instructor: 'Sheikh Abdullah Rahman',
      credentialId: 'IP-AQ-a4b8c9d2',
      status: 'In Progress - 35%',
    },
  ];

  const activityData = [
    { day: 'Mon', hours: 1.5 },
    { day: 'Tue', hours: 2.2 },
    { day: 'Wed', hours: 1.8 },
    { day: 'Thu', hours: 2.5 },
    { day: 'Fri', hours: 0.5 },
    { day: 'Sat', hours: 3.5 },
    { day: 'Sun', hours: 2.0 },
  ];

  const maxHours = Math.max(...activityData.map((d) => d.hours));

  return (
    <div className="min-h-screen bg-gray-50">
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
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <Card className="p-8 mb-8">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-24 h-24 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-3xl text-white">
                {userData?.name?.[0] || 'S'}
              </span>
            </div>
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                <div>
                  <h1 className="mb-2">{userData?.name || 'Seeker'}</h1>
                  <div className="flex flex-wrap gap-2 mb-2">
                    <Badge variant="secondary" className="capitalize bg-emerald-100 text-emerald-700">
                      {userData?.knowledgeLevel === 'beginner' ? 'Complete Beginner' :
                       userData?.knowledgeLevel === 'some-knowledge' ? 'Some Knowledge' :
                       'Intermediate'} Level
                    </Badge>
                    <Badge variant="secondary">Member since Oct 2025</Badge>
                  </div>
                </div>
                <Button className="gap-2 self-start md:self-auto bg-emerald-600 hover:bg-emerald-700">
                  <Edit2 className="w-4 h-4" /> Edit Profile
                </Button>
              </div>
              <div className="flex items-center gap-2 text-gray-600 mb-2">
                <Mail className="w-4 h-4" />
                <span>seeker@example.com</span>
              </div>
              {userData?.primaryGoal && (
                <div className="flex items-center gap-2 text-gray-600">
                  <Target className="w-4 h-4" />
                  <span>Goal: {userData.primaryGoal}</span>
                </div>
              )}
            </div>
          </div>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-emerald-600" />
              </div>
              <div className="text-2xl">2</div>
            </div>
            <div className="text-sm text-gray-600">Courses Enrolled</div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
              <div className="text-2xl">18</div>
            </div>
            <div className="text-sm text-gray-600">Hours Learned</div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-purple-600" />
              </div>
              <div className="text-2xl">24</div>
            </div>
            <div className="text-sm text-gray-600">Lessons Completed</div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Flame className="w-5 h-5 text-orange-600" />
              </div>
              <div className="text-2xl">5</div>
            </div>
            <div className="text-sm text-gray-600">Day Streak 🔥</div>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
            <TabsTrigger value="certificates">Certificates</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Activity Chart */}
              <Card className="p-6">
                <h3 className="mb-6">This Week's Activity</h3>
                <div className="space-y-4">
                  {activityData.map((data) => (
                    <div key={data.day} className="flex items-center gap-4">
                      <div className="w-12 text-sm text-gray-600">{data.day}</div>
                      <div className="flex-1 bg-gray-100 rounded-full h-8 overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-emerald-600 to-teal-600 h-full rounded-full flex items-center justify-end px-3 text-sm text-white"
                          style={{ width: `${(data.hours / maxHours) * 100}%` }}
                        >
                          {data.hours > 1.5 && `${data.hours}h`}
                        </div>
                      </div>
                      {data.hours <= 1.5 && (
                        <div className="w-12 text-sm text-gray-600">{data.hours}h</div>
                      )}
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                  <div className="text-sm text-emerald-900 mb-1">
                    Total: 14 hours this week
                  </div>
                  <div className="text-xs text-emerald-600">
                    MashaaAllah! You're making excellent progress 🌟
                  </div>
                </div>
              </Card>

              {/* Learning Journey */}
              <Card className="p-6">
                <h3 className="mb-4">Your Learning Journey</h3>
                {userData?.interests && userData.interests.length > 0 && (
                  <>
                    <h4 className="text-sm mb-3">Topics You're Exploring</h4>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {userData.interests.slice(0, 5).map((interest) => (
                        <Badge key={interest} variant="secondary" className="text-sm bg-emerald-50 text-emerald-700">
                          {interest}
                        </Badge>
                      ))}
                    </div>
                  </>
                )}
                <Button variant="outline" size="sm" className="gap-2 mb-6">
                  <Edit2 className="w-4 h-4" /> Update Interests
                </Button>

                <div className="pt-6 border-t">
                  <h4 className="mb-4">Learning Preferences</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Target className="w-4 h-4 text-emerald-600" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm mb-1">Learning Pace</div>
                        <div className="text-xs text-gray-600 capitalize">
                          {userData?.learningPace === 'relaxed' ? '🌙 Relaxed (1-2 hrs/week)' :
                           userData?.learningPace === 'intensive' ? '🚀 Intensive (6+ hrs/week)' :
                           '⭐ Moderate (3-5 hrs/week)'}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Calendar className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm mb-1">Started Journey</div>
                        <div className="text-xs text-gray-600">October 2025</div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Learning Path */}
            <Card className="p-6 bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-200">
              <div className="flex items-start gap-4">
                <Heart className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="mb-2">Your Personalized Path</h3>
                  <p className="text-gray-700 mb-4">
                    Based on your goal: "{userData?.primaryGoal || 'Build a strong foundation in Islam'}"
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center text-white text-xs">
                        ✓
                      </div>
                      <span className="text-gray-700">Started: Foundations of Aqeedah</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center text-white text-xs">
                        ✓
                      </div>
                      <span className="text-gray-700">Started: Introduction to Quran</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm opacity-60">
                      <div className="w-6 h-6 border-2 border-emerald-600 rounded-full flex items-center justify-center text-xs">
                        3
                      </div>
                      <span className="text-gray-600">Recommended: The Life of Prophet Muhammad ﷺ</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3>Your Achievements</h3>
                <div className="text-sm text-gray-600">
                  {achievements.filter((a) => a.earned).length} of {achievements.length} earned
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {achievements.map((achievement) => (
                  <Card
                    key={achievement.id}
                    className={`p-6 ${
                      achievement.earned ? 'bg-white border-emerald-200' : 'bg-gray-50 opacity-60'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="text-4xl">{achievement.icon}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4>{achievement.title}</h4>
                          {achievement.earned && (
                            <Award className="w-4 h-4 text-emerald-600" />
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mb-2">
                          {achievement.description}
                        </p>
                        {achievement.earned && achievement.date && (
                          <div className="text-xs text-emerald-600">
                            Earned on {achievement.date}
                          </div>
                        )}
                        {!achievement.earned && (
                          <Badge variant="outline" className="text-xs">
                            Locked
                          </Badge>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="certificates" className="space-y-6">
            <Card className="p-6">
              <h3 className="mb-6">Your Certificates</h3>
              <div className="space-y-4">
                {certificates.map((cert) => (
                  <Card key={cert.id} className="p-6 bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-emerald-200">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 bg-emerald-600 rounded-lg flex items-center justify-center">
                        <Award className="w-6 h-6 text-white" />
                      </div>
                      <Badge className="bg-amber-100 text-amber-800 border-amber-200">
                        {cert.status}
                      </Badge>
                    </div>
                    <h3 className="mb-2">{cert.title}</h3>
                    <div className="space-y-1 text-sm text-gray-600 mb-4">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        <span>Instructor: {cert.instructor}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Shield className="w-4 h-4" />
                        <span>ID: {cert.credentialId}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" disabled>
                        Complete Course to Download
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
              
              <div className="text-center py-8 text-gray-600">
                <p className="text-sm">
                  Complete courses to earn verified certificates that showcase your Islamic knowledge
                </p>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card className="p-6">
              <h3 className="mb-6">Account Settings</h3>
              <div className="space-y-6 max-w-2xl">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    defaultValue={userData?.name || ''}
                    placeholder="Your name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    defaultValue="seeker@example.com"
                    placeholder="your@email.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Input
                    id="timezone"
                    placeholder="Select your timezone"
                    defaultValue="UTC-5 (Eastern Time)"
                  />
                  <p className="text-xs text-gray-600">
                    Used for prayer times and live session scheduling
                  </p>
                </div>
                <Button className="bg-emerald-600 hover:bg-emerald-700">Save Changes</Button>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="mb-6">Notifications</h3>
              <div className="space-y-4 max-w-2xl">
                {[
                  {
                    title: 'Email Notifications',
                    description: 'Receive updates about your courses and progress',
                  },
                  {
                    title: 'Prayer Time Reminders',
                    description: 'Get notified before each prayer time',
                  },
                  {
                    title: 'Daily Reminders',
                    description: 'Receive daily Quranic verses and Hadith',
                  },
                  {
                    title: 'Course Updates',
                    description: 'Get notified when new lessons are available',
                  },
                  {
                    title: 'Community Discussions',
                    description: 'Receive updates on Q&A and discussions',
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-3 border-b last:border-0"
                  >
                    <div>
                      <div className="mb-1">{item.title}</div>
                      <div className="text-sm text-gray-600">{item.description}</div>
                    </div>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 text-emerald-600 rounded"
                    />
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="mb-6">Privacy & Security</h3>
              <div className="space-y-4 max-w-2xl">
                <Button variant="outline" className="w-full justify-start gap-2">
                  <Shield className="w-4 h-4" />
                  Change Password
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2">
                  <Bell className="w-4 h-4" />
                  Manage Notifications
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2 text-red-600 hover:text-red-700">
                  Delete Account
                </Button>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
