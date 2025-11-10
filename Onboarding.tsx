import { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Moon, ArrowRight, ArrowLeft, Check, Sparkles } from 'lucide-react';
import { UserData } from '../App';

interface OnboardingProps {
  onComplete: (data: UserData) => void;
}

export function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<UserData>({
    name: '',
    knowledgeLevel: 'beginner',
    interests: [],
    primaryGoal: '',
    learningPace: 'moderate',
  });

  const totalSteps = 5;

  const islamicTopics = [
    'Aqeedah (Belief)',
    'Quran & Tafsir',
    'Seerah (Prophet\'s Life)',
    'Fiqh (Islamic Law)',
    'Hadith Sciences',
    'Islamic History',
    'Arabic Language',
    'Islamic Character',
    'Purification of the Heart',
    'Contemporary Issues',
  ];

  const learningGoals = [
    'Build a strong foundation in Islam',
    'Learn to practice Islam correctly',
    'Understand the Quran better',
    'Connect with my faith spiritually',
    'Answer questions I\'ve always had',
    'Become closer to Allah',
    'Learn for personal growth',
    'Teach my family about Islam',
  ];

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      onComplete(formData);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const toggleInterest = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.name.trim().length > 0;
      case 2:
        return true;
      case 3:
        return formData.interests.length > 0;
      case 4:
        return formData.primaryGoal.length > 0;
      case 5:
        return true;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-lg flex items-center justify-center">
              <Moon className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl tracking-tight">Ilm Path</span>
          </div>
          <h2 className="mb-2">Let's Personalize Your Learning</h2>
          <p className="text-gray-600">
            Help us understand where you are so we can guide you better
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Step {step} of {totalSteps}</span>
            <span className="text-sm text-gray-600">{Math.round((step / totalSteps) * 100)}%</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-600 to-teal-600 transition-all duration-300"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        {/* Step Content */}
        <Card className="p-8">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h3 className="mb-2">Welcome! What's your name?</h3>
                <p className="text-gray-600">We'd love to know how to greet you</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="name">Your Name</Label>
                <Input
                  id="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="text-lg"
                  autoFocus
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="mb-2">How much do you know about Islam?</h3>
                <p className="text-gray-600">Be honest - there's no wrong answer! We'll tailor the content to your level.</p>
              </div>
              <div className="grid gap-4">
                {[
                  { 
                    value: 'beginner', 
                    label: 'Complete Beginner', 
                    desc: 'I have little to no Islamic knowledge and want to start from the basics',
                    icon: '🌱'
                  },
                  { 
                    value: 'some-knowledge', 
                    label: 'Some Knowledge', 
                    desc: 'I know the basics but have many gaps I want to fill',
                    icon: '📚'
                  },
                  { 
                    value: 'intermediate', 
                    label: 'Intermediate', 
                    desc: 'I have a foundation and want to deepen my understanding',
                    icon: '🎓'
                  },
                ].map((level) => (
                  <button
                    key={level.value}
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, knowledgeLevel: level.value as any }))
                    }
                    className={`p-5 border-2 rounded-lg text-left transition-all ${
                      formData.knowledgeLevel === level.value
                        ? 'border-emerald-600 bg-emerald-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="text-3xl">{level.icon}</div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <div>{level.label}</div>
                          {formData.knowledgeLevel === level.value && (
                            <Check className="w-5 h-5 text-emerald-600" />
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{level.desc}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h3 className="mb-2">What topics interest you most?</h3>
                <p className="text-gray-600">Select all that spark your curiosity (you can explore more later)</p>
              </div>
              <div className="grid grid-cols-2 gap-3 max-h-96 overflow-y-auto pr-2">
                {islamicTopics.map((topic) => (
                  <button
                    key={topic}
                    onClick={() => toggleInterest(topic)}
                    className={`p-4 border-2 rounded-lg transition-all text-left ${
                      formData.interests.includes(topic)
                        ? 'border-emerald-600 bg-emerald-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm">{topic}</span>
                      {formData.interests.includes(topic) && (
                        <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
              <p className="text-sm text-gray-500 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Don't worry - you can explore all topics at any time
              </p>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <div>
                <h3 className="mb-2">What's your primary goal?</h3>
                <p className="text-gray-600">This helps us recommend the right courses for you</p>
              </div>
              <div className="grid gap-3">
                {learningGoals.map((goal) => (
                  <button
                    key={goal}
                    onClick={() => setFormData((prev) => ({ ...prev, primaryGoal: goal }))}
                    className={`p-4 border-2 rounded-lg text-left transition-all ${
                      formData.primaryGoal === goal
                        ? 'border-emerald-600 bg-emerald-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{goal}</span>
                      {formData.primaryGoal === goal && (
                        <Check className="w-5 h-5 text-emerald-600" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-6">
              <div>
                <h3 className="mb-2">What's your preferred learning pace?</h3>
                <p className="text-gray-600">Choose what feels comfortable - you can always adjust this later</p>
              </div>
              <div className="grid gap-4">
                {[
                  { 
                    value: 'relaxed', 
                    label: 'Relaxed', 
                    desc: '1-2 hours per week - Take it slow and steady',
                    icon: '🌙'
                  },
                  { 
                    value: 'moderate', 
                    label: 'Moderate', 
                    desc: '3-5 hours per week - Balanced and consistent',
                    icon: '⭐'
                  },
                  { 
                    value: 'intensive', 
                    label: 'Intensive', 
                    desc: '6+ hours per week - Deep dive into learning',
                    icon: '🚀'
                  },
                ].map((pace) => (
                  <button
                    key={pace.value}
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, learningPace: pace.value as any }))
                    }
                    className={`p-5 border-2 rounded-lg text-left transition-all ${
                      formData.learningPace === pace.value
                        ? 'border-emerald-600 bg-emerald-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="text-3xl">{pace.icon}</div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <div>{pace.label}</div>
                          {formData.learningPace === pace.value && (
                            <Check className="w-5 h-5 text-emerald-600" />
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{pace.desc}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </Card>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={step === 1}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </Button>
          <Button
            onClick={handleNext}
            disabled={!canProceed()}
            className="gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
          >
            {step === totalSteps ? (
              <>Begin Journey <Sparkles className="w-4 h-4" /></>
            ) : (
              <>Continue <ArrowRight className="w-4 h-4" /></>
            )}
          </Button>
        </div>

        {/* Encouragement */}
        {step === totalSteps && (
          <div className="mt-6 p-4 bg-emerald-50 rounded-lg text-center">
            <p className="text-sm text-emerald-900">
              You're all set, {formData.name}! Let's begin your journey to understanding Islam 🌟
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
