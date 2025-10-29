import { Button } from './ui/button';
import { BookOpen, MessageSquare, DollarSign } from 'lucide-react';
import phoneImage from 'figma:asset/cf7691cedcca723d5ad2e7fe0d1c6d61c6fe243a.png';

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const features = [
    {
      icon: BookOpen,
      title: 'Comprehensive Knowledge',
      description: 'Tailored to Kenyan law with explanations designed for maximumklarshun.',
    },
    {
      icon: MessageSquare,
      title: 'Designed for Everyone',
      description: 'Explain legal topics in Swahili, English, Sheng, to understand by all Kenyans.',
    },
    {
      icon: DollarSign,
      title: 'Accessible & Free',
      description: 'Just one free tool to help you get an instant sense of help all Kenyans need.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f3ed]">
      {/* Header */}
      <header className="px-6 lg:px-12 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-gray-900">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
              <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <span className="text-xl">Sheria Wise</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-700 hover:text-gray-900">Features</a>
            <a href="#about" className="text-gray-700 hover:text-gray-900">About</a>
          </nav>

          <Button 
            onClick={onGetStarted}
            className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-6"
          >
            Get Started
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="px-6 lg:px-12 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl lg:text-6xl leading-tight">
              Your Personal Guide to{' '}
              <span className="text-[#14b8a6]">Kenyan Law</span>
            </h1>
            
            <p className="text-lg text-gray-700 leading-relaxed max-w-lg">
              Demo explains in Swahili, English for accurate LAW - Understand the Kenyan Constitution, your rights, and legal processes with clear, plain-language assistance.
            </p>

            <Button 
              onClick={onGetStarted}
              className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8 py-6 text-lg mt-4"
            >
              Get Started
            </Button>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <img 
                src={phoneImage} 
                alt="Sheria Wise mobile app interface"
                className="w-full max-w-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-6 lg:px-12 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {features.map((feature, index) => (
              <div key={feature.title} className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                    index === 0 ? 'bg-[#a7f3d0]' :
                    index === 1 ? 'bg-[#fde68a]' :
                    'bg-[#fca5a5]'
                  }`}>
                    <feature.icon className="w-8 h-8 text-gray-900" />
                  </div>
                </div>
                <h3 className="text-xl">{feature.title}</h3>
                <p className="text-gray-700 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 lg:px-12 py-16 lg:py-24">
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#e7f5f3] rounded-3xl p-12 lg:p-16 text-center space-y-6">
            <h2 className="text-4xl lg:text-5xl">
              Start your journey with Sheria Wise
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Ready to take your future into your own hand? Download Sheria for real-time responsive instant Aid knowledge.
            </p>
            <Button 
              onClick={onGetStarted}
              className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8 py-6 text-lg mt-4"
            >
              Start for Free
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 lg:px-12 py-8 border-t border-gray-300">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-gray-900">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
              <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <span>Sheria Wise</span>
          </div>
          <p className="text-sm text-gray-600">
            © 2025 Sheria Wise. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}