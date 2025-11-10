import { Button } from './ui/button';
import { BookOpen, Users, Award, Heart, ArrowRight, CheckCircle2, Play, Sparkles, Moon, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-lg flex items-center justify-center">
              <Moon className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl tracking-tight">Ilm Path</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-gray-600 hover:text-gray-900">About</a>
            <a href="#courses" className="text-gray-600 hover:text-gray-900">Courses</a>
            <a href="#scholars" className="text-gray-600 hover:text-gray-900">Scholars</a>
          </nav>
          <div className="flex items-center gap-4">
            <Button variant="ghost">Sign In</Button>
            <Button onClick={onGetStarted}>Start Learning</Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm">Learn Islam with Authentic Guidance</span>
            </div>
            <h1 className="mb-6">
              Begin Your Journey to Understanding Islam
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Learn from qualified Islamic scholars in a simple, curiosity-driven way. 
              Whether you're a complete beginner or seeking to deepen your knowledge, 
              start your authentic Islamic education today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button size="lg" onClick={onGetStarted} className="gap-2">
                Start Your Journey <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <Play className="w-4 h-4" /> Watch Introduction
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>100% Free to start</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>Learn at your pace</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>Authentic sources</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1725561754903-b31678069c45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjByZWFkaW5nJTIwcXVyYW58ZW58MXx8fHwxNzYyMzUzNjM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Person reading Quran"
                className="w-full h-auto"
              />
            </div>
            {/* Floating Stats */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <div>25,000+</div>
                  <div className="text-sm text-gray-600">Students Enrolled</div>
                </div>
              </div>
            </div>
            <div className="absolute -top-6 -right-6 bg-white p-4 rounded-xl shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                  <Star className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <div>50+</div>
                  <div className="text-sm text-gray-600">Expert Scholars</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Learn With Us */}
      <section id="about" className="bg-gradient-to-b from-emerald-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Why Learn Islam With Us?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We understand that learning Islam can feel overwhelming. That's why we've created 
              a simple, welcoming path for complete beginners to learn with confidence.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="w-7 h-7 text-emerald-600" />
              </div>
              <h3 className="mb-3">Authentic Scholarship</h3>
              <p className="text-gray-600">
                Learn from qualified scholars who base their teachings on the Quran and authentic Sunnah. 
                Every lesson is verified and rooted in traditional Islamic knowledge.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Heart className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="mb-3">Beginner-Friendly</h3>
              <p className="text-gray-600">
                No prior knowledge needed. We start from the very basics and build your understanding 
                step by step. Ask questions freely in a welcoming, judgment-free environment.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Sparkles className="w-7 h-7 text-purple-600" />
              </div>
              <h3 className="mb-3">Curiosity-Driven</h3>
              <p className="text-gray-600">
                Learn in a way that encourages your natural curiosity. Explore topics that interest you, 
                at your own pace, with clear explanations that make sense.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-7 h-7 text-amber-600" />
              </div>
              <h3 className="mb-3">Supportive Community</h3>
              <p className="text-gray-600">
                Join thousands of learners on the same journey. Connect with fellow students, 
                share insights, and grow together in your Islamic knowledge.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-rose-100 rounded-lg flex items-center justify-center mb-4">
                <Award className="w-7 h-7 text-rose-600" />
              </div>
              <h3 className="mb-3">Structured Learning Path</h3>
              <p className="text-gray-600">
                Follow a carefully designed curriculum that takes you from foundational concepts 
                to deeper understanding, ensuring solid Islamic knowledge at every level.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                <Moon className="w-7 h-7 text-teal-600" />
              </div>
              <h3 className="mb-3">Practical Application</h3>
              <p className="text-gray-600">
                Learn how to apply Islamic teachings in your daily life. Understand not just 
                what to do, but why, with wisdom that benefits you in this life and the next.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Course Topics Preview */}
      <section id="courses" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">What You'll Learn</h2>
            <p className="text-xl text-gray-600">
              Explore fundamental topics in Islamic knowledge
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Aqeedah (Belief)', desc: 'Understand the core beliefs of Islam and strengthen your faith', color: 'emerald' },
              { title: 'Quran Studies', desc: 'Learn to read, understand, and reflect on the words of Allah', color: 'blue' },
              { title: 'Seerah (Prophet\'s Life)', desc: 'Discover the life and example of Prophet Muhammad ﷺ', color: 'purple' },
              { title: 'Fiqh (Islamic Law)', desc: 'Learn the practical rulings for worship and daily life', color: 'amber' },
              { title: 'Hadith Sciences', desc: 'Study the authentic sayings and teachings of the Prophet ﷺ', color: 'rose' },
              { title: 'Arabic Language', desc: 'Build foundational Arabic skills to connect with Islamic texts', color: 'teal' },
            ].map((topic, index) => (
              <div key={index} className="bg-white border-2 border-gray-100 p-6 rounded-xl hover:border-emerald-200 hover:shadow-md transition-all">
                <h3 className="mb-2">{topic.title}</h3>
                <p className="text-gray-600 mb-4">{topic.desc}</p>
                <Button variant="ghost" size="sm" className="gap-2 text-emerald-600 hover:text-emerald-700">
                  Explore <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For Complete Beginners */}
      <section className="bg-gradient-to-br from-emerald-600 to-teal-600 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-4 text-white">Never Studied Islam Before? Perfect.</h2>
          <p className="text-xl text-emerald-50 mb-8">
            Our courses are specifically designed for adults who are new to Islamic knowledge. 
            You don't need any background - just genuine curiosity and a desire to learn. 
            We'll guide you every step of the way with patience and clarity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" onClick={onGetStarted} className="gap-2">
              Begin Your Learning Journey <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">What Our Students Say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Aisha R.',
                text: 'I knew almost nothing about Islam before starting. The way concepts are explained made everything so clear and accessible. I finally understand the basics of my faith.',
              },
              {
                name: 'Omar K.',
                text: 'As a revert, I was overwhelmed by where to start. This platform gave me a structured path and patient teachers. The beginner courses changed my life.',
              },
              {
                name: 'Fatima L.',
                text: 'The scholars here truly care about making knowledge easy to understand. I can ask questions without feeling judged, and the community is so supportive.',
              },
            ].map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">"{testimonial.text}"</p>
                <div className="text-sm">— {testimonial.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-4">Ready to Begin?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Take the first step towards understanding Islam. Start your free journey today.
          </p>
          <Button size="lg" onClick={onGetStarted} className="gap-2">
            Start Learning Now <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-lg flex items-center justify-center">
                  <Moon className="w-4 h-4 text-white" />
                </div>
                <span className="tracking-tight">Ilm Path</span>
              </div>
              <p className="text-sm text-gray-600">
                Authentic Islamic education for everyone, everywhere.
              </p>
            </div>
            <div>
              <h4 className="mb-4">Learn</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-900">Courses</a></li>
                <li><a href="#" className="hover:text-gray-900">Scholars</a></li>
                <li><a href="#" className="hover:text-gray-900">Resources</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">About</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-900">Our Mission</a></li>
                <li><a href="#" className="hover:text-gray-900">Methodology</a></li>
                <li><a href="#" className="hover:text-gray-900">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-900">Help Center</a></li>
                <li><a href="#" className="hover:text-gray-900">FAQs</a></li>
                <li><a href="#" className="hover:text-gray-900">Privacy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-gray-600">
            © 2025 Ilm Path. Learning authentic Islam, simplified.
          </div>
        </div>
      </footer>
    </div>
  );
}
