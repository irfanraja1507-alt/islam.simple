import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { 
  BookOpen, 
  Users, 
  Sparkles, 
  Heart, 
  TrendingUp, 
  Shield,
  Linkedin,
  Youtube,
  Instagram,
  ExternalLink,
  ChevronUp,
  MessageCircle,
  Feather,
  Compass,
  Languages,
  BookMarked,
  FileText,
  UserCircle,
  Flower2
} from 'lucide-react';
import logoImage from 'figma:asset/3c9a592f8946f88bba06c0fdc7386637551842f7.png';
import qrCodeImage from 'figma:asset/e46ca05f44a65ae56a935faac5618784c56588c9.png';
import heroArtImage from 'figma:asset/ff001ad4fbefd755c987a24bb5e0e628cc97e3de.png';

const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfWfPkng1YOfq6KmJJwZfy1IjhTlYXyaauV4_eK_43cFCLMoQ/viewform?usp=sharing&ouid=116815079457794248871';
const LINKTREE_URL = 'https://linktr.ee/islam.simple?utm_source=linktree_profile_share&ltsid=eea903bf-c230-480a-afd8-e75ad615b320';

export function WaitlistLanding() {
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showFloatingCTA, setShowFloatingCTA] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [scrollTimeout, setScrollTimeout] = useState<NodeJS.Timeout | null>(null);

  // Track scroll to show/hide header and floating CTA
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Show floating CTA after scrolling past hero
      setShowFloatingCTA(currentScrollY > 500);
      
      // Hide header when scrolling down
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setHeaderVisible(false);
      }
      
      lastScrollY = currentScrollY;

      // Clear existing timeout
      if (scrollTimeout) {
        clearTimeout(scrollTimeout);
      }

      // Show header when user stops scrolling
      const timeout = setTimeout(() => {
        setHeaderVisible(true);
      }, 150);
      
      setScrollTimeout(timeout);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeout) {
        clearTimeout(scrollTimeout);
      }
    };
  }, [scrollTimeout]);

  const openGoogleForm = () => {
    window.open(GOOGLE_FORM_URL, '_blank');
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 120;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-sm transition-transform duration-300 ${
          headerVisible ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button onClick={scrollToTop} className="transition-transform hover:scale-105">
              <img src={logoImage} alt="Islam.Simple" className="h-16 md:h-20 lg:h-24" />
            </button>
            
            <nav className="hidden md:flex items-center gap-8">
              <button 
                onClick={() => scrollToSection('about')}
                className="text-[#333333] hover:text-[#00A651] transition-colors"
              >
                About Us
              </button>
              <button 
                onClick={() => scrollToSection('courses')}
                className="text-[#333333] hover:text-[#00A651] transition-colors"
              >
                Courses
              </button>
              <button 
                onClick={() => scrollToSection('why')}
                className="text-[#333333] hover:text-[#00A651] transition-colors"
              >
                Why Islam.Simple
              </button>
            </nav>

            <div className="flex items-center gap-4">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#00A651] transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#00A651] transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#00A651] transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#00A651] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Spacer for fixed header */}
      <div className="h-24 md:h-28 lg:h-32"></div>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-white to-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="mb-6 text-[#0F172A]">
                Making Islamic Learning Simple.
              </h1>
              <p className="text-xl text-[#333333] mb-8 leading-relaxed">
                Authentic, accessible, and structured courses designed for everyone, Muslims and non-Muslims alike.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <Button 
                  size="lg"
                  onClick={openGoogleForm}
                  className="bg-[#00A651] hover:bg-[#008a44] transition-all hover:shadow-lg hover:shadow-green-200 text-lg px-8"
                >
                  Join the Waitlist
                </Button>
              </div>
              <p className="text-sm text-gray-500 mb-8">
                Be the first to know when we launch. No spam, we promise 🤝
              </p>
              
              <button 
                onClick={openGoogleForm}
                className="text-[#00A651] hover:text-[#008a44] transition-colors inline-flex items-center gap-2"
              >
                Start your journey with Islam.Simple 🌙
              </button>
            </div>

            <div className="relative">
              <div className="mb-2">
                <p className="text-xs text-gray-500 text-right italic">
                  Image: Gustav Bauernfeind - Market in Jaffa
                </p>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={heroArtImage}
                  alt="Islamic Learning Heritage"
                  className="w-full h-auto"
                />
              </div>
              {/* Quote Card */}
              <div className="absolute -bottom-8 -left-6 bg-gradient-to-br from-[#FFF8E7] to-[#F5E6D3] p-6 rounded-xl shadow-xl max-w-md border-l-4 border-[#00A651]">
                <p className="text-sm italic text-[#333333] mb-3 leading-relaxed">
                  "The gap in knowledge between Muslims and non-Muslims, scholars and the average person needs to get smaller."
                </p>
                <p className="text-xs text-[#666666]">Irfan Raja, Co-Founder of Islam.Simple</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-6 text-[#0F172A]">About Islam.Simple</h2>
          <p className="text-lg text-[#333333] text-center mb-8 leading-relaxed">
            We're building the "Udemy of Islamic knowledge," a simple, structured way to learn directly 
            from verified, qualified scholars. Our aim is to make authentic Islamic learning accessible to 
            everyone, regardless of background. That includes both Muslims and non-Muslims.
          </p>

          <p className="text-center text-[#333333] mb-12 leading-relaxed">
            This mission is deeply rooted in the teachings of the Holy Qur'an. 
            As Allah (SWT) reminds us, the pursuit of knowledge is not limited by who we are, 
            but by our willingness to seek truth and grow closer to Him.
          </p>

          {/* Quranic Verses */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200">
              <div className="text-center">
                <div className="text-sm text-emerald-700 mb-3">Surah Al-'Alaq 96:1</div>
                <p className="text-lg mb-2 leading-relaxed" dir="rtl">
                  ٱقْرَأْ بِٱسْمِ رَبِّكَ ٱلَّذِى خَلَقَ
                </p>
                <p className="text-[#333333] italic text-sm">
                  "Read in the name of your Lord who created."
                </p>
              </div>
            </Card>
            <Card className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
              <div className="text-center">
                <div className="text-sm text-blue-700 mb-3">Surah Al-Baqarah 2:269</div>
                <p className="text-lg mb-2 leading-relaxed" dir="rtl">
                  يُؤْتِى ٱلْحِكْمَةَ مَن يَشَآءُ
                </p>
                <p className="text-[#333333] italic text-sm">
                  "He gives wisdom to whom He wills."
                </p>
              </div>
            </Card>
            <Card className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
              <div className="text-center">
                <div className="text-sm text-purple-700 mb-3">Surah Al-Mujādalah 58:11</div>
                <p className="text-lg mb-2 leading-relaxed" dir="rtl">
                  يَرْفَعِ ٱللَّهُ ٱلَّذِينَ ءَامَنُوا۟ مِنكُمْ
                </p>
                <p className="text-[#333333] italic text-sm">
                  "Allah will raise those who believe and those given knowledge in rank."
                </p>
              </div>
            </Card>
          </div>

          <p className="text-center text-[#333333] leading-relaxed mb-8">
            Each of these verses highlights a unique purpose yet leads to the same truth. 
            Whether it's the first command ever revealed to the Prophet ﷺ in <em>Surah Al-'Alaq</em>, 
            or the wisdom and elevation mentioned in <em>Al-Baqarah</em> and <em>Al-Mujādalah</em>, 
            true nearness to Allah (SWT) comes through seeking knowledge, understanding His words, 
            His creation, and the path to righteousness.
          </p>

          <div className="text-center">
            <Button 
              onClick={openGoogleForm}
              variant="outline"
              className="border-[#00A651] text-[#00A651] hover:bg-[#00A651] hover:text-white"
            >
              Begin learning the simple way
            </Button>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-20 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-4 text-[#0F172A]">Our First 3 Courses</h2>
          <p className="text-center text-[#333333] mb-12 max-w-2xl mx-auto">
            Starting with the essentials that matter most to learners worldwide
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Course 1 - Umrah */}
            <Card className="overflow-hidden hover:shadow-xl transition-shadow flex flex-col h-full">
              <div className="aspect-video bg-gradient-to-br from-emerald-100 to-teal-100 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1704104501136-8f35402af395?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrYWFiYSUyMG1lY2NhJTIwY2xvc2V1cHxlbnwxfHx8fDE3NjI2NDk2ODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="How to Perform Umrah"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="mb-3 text-[#0F172A]">How to Perform Umrah</h3>
                <p className="text-[#333333] mb-4 flex-1">
                  Serving millions worldwide, covering all 4 madhabs, with step-by-step visual guidance. 
                  <em className="block mt-2 text-sm">35.6 million people performed Umrah last year, including 16.92 million non-Saudis. This course guides every pilgrim, in shā' Allāh.</em>
                </p>
                <Button 
                  onClick={openGoogleForm}
                  variant="outline" 
                  className="w-full border-[#00A651] text-[#00A651] hover:bg-[#00A651] hover:text-white"
                >
                  Start Your Pilgrimage Journey
                </Button>
              </div>
            </Card>

            {/* Course 2 - Fard Ayn */}
            <Card className="overflow-hidden hover:shadow-xl transition-shadow flex flex-col h-full">
              <div className="aspect-video bg-gradient-to-br from-blue-100 to-indigo-100 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1744521671297-6662c1b02210?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNsaW0lMjBwcm9zdHJhdGlvbiUyMHByYXllcnxlbnwxfHx8fDE3NjI2NTAwMzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Fard 'Ayn"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="mb-3 text-[#0F172A]">Fard ʿAyn (Obligatory Knowledge)</h3>
                <p className="text-[#333333] mb-4 flex-1">
                  The foundation every Muslim should know, made accessible to all levels. Ideal for reverts, born Muslims, and those looking for a quick refresher.
                </p>
                <Button 
                  onClick={openGoogleForm}
                  variant="outline" 
                  className="w-full border-[#00A651] text-[#00A651] hover:bg-[#00A651] hover:text-white"
                >
                  Learn the Essentials
                </Button>
              </div>
            </Card>

            {/* Course 3 - Makhraj */}
            <Card className="overflow-hidden hover:shadow-xl transition-shadow flex flex-col h-full">
              <div className="aspect-video bg-gradient-to-br from-purple-100 to-pink-100 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1585036156171-384164a8c675?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxxdXJhbiUyMHBhZ2VzJTIwYXJhYmljfGVufDF8fHx8MTc2MjQzNjk4N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Makhraj & Sifat"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="mb-3 text-[#0F172A]">Makhraj & Sifat</h3>
                <p className="text-[#333333] mb-4 flex-1">
                  Master the pronunciation and attributes of Arabic letters, the key to proper Tajweed and Qur'an recitation. 
                  <em className="block mt-2 text-sm">Learn how each letter's unique qualities create the beauty and rhythm of recitation.</em>
                </p>
                <Button 
                  onClick={openGoogleForm}
                  variant="outline" 
                  className="w-full border-[#00A651] text-[#00A651] hover:bg-[#00A651] hover:text-white"
                >
                  Perfect Your Recitation
                </Button>
              </div>
            </Card>
          </div>

          {/* Unified CTA Block */}
          <div className="bg-gradient-to-br from-[#F3F7F5] to-[#E8F5E9] rounded-2xl p-12 text-center">
            <h3 className="mb-4 text-[#0F172A]">Ready to start learning?</h3>
            <p className="text-[#333333] mb-8 max-w-2xl mx-auto leading-relaxed">
              Be among the first to access our launch courses, from performing Umrah to mastering Fard 'Ayn and Tajweed.
            </p>
            <Button 
              onClick={openGoogleForm}
              size="lg"
              className="bg-[#00A651] hover:bg-[#008a44] transition-all hover:shadow-lg hover:shadow-green-200"
            >
              Join the Waitlist
            </Button>
          </div>
        </div>
      </section>

      {/* The 9 Islamic Sciences */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-4 text-[#0F172A]">The 9 Islamic Sciences: Our Framework for Knowledge</h2>
          <p className="text-center text-[#333333] mb-16 max-w-3xl mx-auto">
            A comprehensive approach to Islamic learning, covering all essential disciplines
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {/* Science 1 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-[#00A651]" />
              </div>
              <h3 className="mb-2 text-[#0F172A]">Aqeedah</h3>
              <p className="text-sm text-[#333333]">
                Core beliefs and understanding of Allah's attributes.
              </p>
            </Card>

            {/* Science 2 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="mb-2 text-[#0F172A]">Fiqh</h3>
              <p className="text-sm text-[#333333]">
                Practical rulings guiding worship and daily life.
              </p>
            </Card>

            {/* Science 3 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                <Compass className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="mb-2 text-[#0F172A]">Usul al-Fiqh</h3>
              <p className="text-sm text-[#333333]">
                Principles behind deriving rulings.
              </p>
            </Card>

            {/* Science 4 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-4">
                <Languages className="w-6 h-6 text-amber-600" />
              </div>
              <h3 className="mb-2 text-[#0F172A]">Language</h3>
              <p className="text-sm text-[#333333]">
                Arabic grammar and vocabulary for comprehension.
              </p>
            </Card>

            {/* Science 5 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mb-4">
                <Feather className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="mb-2 text-[#0F172A]">Tajweed & Qira'at</h3>
              <p className="text-sm text-[#333333]">
                Art of Qur'anic recitation and pronunciation.
              </p>
            </Card>

            {/* Science 6 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-4">
                <BookMarked className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="mb-2 text-[#0F172A]">Tafseer</h3>
              <p className="text-sm text-[#333333]">
                Understanding the meanings and lessons of the Qur'an.
              </p>
            </Card>

            {/* Science 7 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center mb-4">
                <FileText className="w-6 h-6 text-rose-600" />
              </div>
              <h3 className="mb-2 text-[#0F172A]">Hadeeth</h3>
              <p className="text-sm text-[#333333]">
                Teachings and sayings of the Prophet ﷺ.
              </p>
            </Card>

            {/* Science 8 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center mb-4">
                <UserCircle className="w-6 h-6 text-cyan-600" />
              </div>
              <h3 className="mb-2 text-[#0F172A]">Seerah</h3>
              <p className="text-sm text-[#333333]">
                The life, mission, and example of the Prophet ﷺ.
              </p>
            </Card>

            {/* Science 9 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center mb-4">
                <Flower2 className="w-6 h-6 text-pink-600" />
              </div>
              <h3 className="mb-2 text-[#0F172A]">Tazkiyah</h3>
              <p className="text-sm text-[#333333]">
                Purification of the heart and soul.
              </p>
            </Card>
          </div>

          <div className="text-center">
            <Button 
              onClick={openGoogleForm}
              className="bg-[#00A651] hover:bg-[#008a44]"
            >
              Help shape these courses, Join the Waitlist
            </Button>
          </div>
        </div>
      </section>

      {/* Why Islam.Simple Section */}
      <section id="why" className="py-20 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-4 text-[#0F172A]">Why Islam.Simple?</h2>
          <p className="text-center text-[#333333] mb-16 max-w-2xl mx-auto">
            Six core values that make us different
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {/* USP 1 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-[#00A651]" />
              </div>
              <h3 className="mb-3 text-[#0F172A]">Qualified, Authentic Scholars</h3>
              <p className="text-[#333333]">
                Verified and background-checked. Every instructor brings authentic Islamic scholarship you can trust.
              </p>
            </div>

            {/* USP 2 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="mb-3 text-[#0F172A]">Beginner Friendly</h3>
              <p className="text-[#333333]">
                Open to all, judgement-free. No prior knowledge needed, just genuine curiosity.
              </p>
            </div>

            {/* USP 3 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="mb-3 text-[#0F172A]">Curiosity-Driven</h3>
              <p className="text-[#333333]">
                Learn what interests you most. Follow your path at your own pace.
              </p>
            </div>

            {/* USP 4 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-100 to-amber-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="mb-3 text-[#0F172A]">Supportive Community</h3>
              <p className="text-[#333333]">
                Live sessions, Q&A, and peer support. Grow together with fellow learners.
              </p>
            </div>

            {/* USP 5 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-teal-100 to-teal-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="mb-3 text-[#0F172A]">Structured Learning</h3>
              <p className="text-[#333333]">
                Clear learning pathways. Track progress with assessments and milestones.
              </p>
            </div>

            {/* USP 6 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-rose-100 to-rose-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-rose-600" />
              </div>
              <h3 className="mb-3 text-[#0F172A]">Madhab-Friendly</h3>
              <p className="text-[#333333]">
                Inclusive of all four madhabs. Respect for diverse Islamic scholarship.
              </p>
            </div>
          </div>

          <div className="text-center">
            <Button 
              onClick={openGoogleForm}
              className="bg-[#00A651] hover:bg-[#008a44]"
            >
              Join our early learner community 🌙
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section - Join Waitlist */}
      <section id="waitlist" className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-4 text-[#0F172A]">Join the Waitlist</h2>
          <p className="text-lg text-[#333333] mb-8 leading-relaxed">
            Register now for early access and beta invites. Be part of the Islam.Simple community from day one.
          </p>
          
          <Button 
            onClick={openGoogleForm}
            size="lg"
            className="bg-[#00A651] hover:bg-[#008a44] transition-all hover:shadow-lg hover:shadow-green-200 text-lg px-12 mb-6"
          >
            Complete Registration Form
          </Button>

          <p className="text-sm text-gray-500">
            Your information helps us build courses that truly serve your learning journey.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0F172A] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="text-lg text-gray-300 italic mb-6">
              May Allah bless your journey of learning and growth.
            </p>
            <Button 
              onClick={() => window.open(LINKTREE_URL, '_blank')}
              variant="outline"
              className="mb-6 border-white text-white bg-transparent hover:bg-white hover:text-[#0F172A]"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Find Us on Socials
            </Button>
            <p className="text-sm text-gray-400 mb-6">
              <a href="mailto:info@islamsimple.com" className="hover:text-[#00A651] transition-colors">
                info@islamsimple.com
              </a>
            </p>
            <div className="flex items-center justify-center gap-6 mb-6">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#00A651] transition-colors">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#00A651] transition-colors">
                <Youtube className="w-6 h-6" />
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#00A651] transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#00A651] transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
            </div>
          </div>
          <div className="text-center text-sm text-gray-500 border-t border-gray-800 pt-8">
            © Islam.Simple 2025. Learning authentic Islam, simplified for everyone.
          </div>
        </div>
      </footer>

      {/* Success Modal (Shown when clicking from floating CTA or other actions) */}
      <Dialog open={showSuccessModal} onOpenChange={setShowSuccessModal}>
        <DialogContent className="sm:max-w-md bg-gradient-to-br from-white to-[#FFF8E7] border-[#00A651]">
          <DialogHeader>
            <DialogTitle className="text-center text-2xl text-[#0F172A]">
              Thank you for your support! 🌙
            </DialogTitle>
          </DialogHeader>
          <div className="py-6">
            <p className="text-center text-[#333333] mb-8 leading-relaxed">
              Keep an eye out for our progress and launch updates.
            </p>

            {/* Linktree Button */}
            <Button 
              onClick={() => window.open(LINKTREE_URL, '_blank')}
              className="w-full bg-[#00A651] hover:bg-[#008a44] mb-6"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Follow Us on Socials
            </Button>

            {/* QR Code */}
            <div className="text-center mb-6">
              <div className="inline-block p-4 bg-white rounded-lg border-2 border-gray-200">
                <img src={qrCodeImage} alt="QR Code to Islam.Simple Linktree" className="w-32 h-32" />
              </div>
              <p className="text-xs text-gray-600 mt-2">Scan to follow us instantly!</p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button 
                onClick={() => setShowSuccessModal(false)}
                className="flex-1 bg-[#0F172A] hover:bg-gray-800"
              >
                Close
              </Button>
              <Button 
                onClick={() => {
                  setShowSuccessModal(false);
                  scrollToTop();
                }}
                variant="outline"
                className="flex-1 gap-2"
              >
                Back to Top <ChevronUp className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Floating Mobile CTA */}
      {showFloatingCTA && (
        <Button
          onClick={openGoogleForm}
          className="fixed bottom-6 right-6 md:hidden bg-[#00A651] hover:bg-[#008a44] shadow-2xl z-40 rounded-full w-14 h-14 p-0"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      )}
    </div>
  );
}
