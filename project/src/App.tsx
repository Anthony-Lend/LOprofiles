import React, { useState } from 'react';
import { Star, Phone, Mail, Clock, Shield, TrendingUp, Users, Award, CheckCircle, ArrowRight, Home, Facebook, Instagram, Download, DollarSign, ChevronLeft, ChevronRight, ChevronDown, Smartphone, Monitor, QrCode, FileText, Linkedin } from 'lucide-react';

// Custom TikTok icon component
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg 
    className={className} 
    viewBox="0 0 24 24" 
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const CustomerTestimonials = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const testimonials = [
    {
      id: 1,
      name: "Michael & Jennifer Rodriguez",
      rating: 5,
      review: "Sarah made our first home purchase incredibly smooth. Her expertise and dedication helped us secure an excellent rate and navigate the process with confidence. We couldn't have asked for a better experience!",
      company: "[Test City], [Test State]",
      loanType: "First-Time Home Buyer"
    },
    {
      id: 2,
      name: "David Thompson",
      rating: 5,
      review: "Professional, responsive, and genuinely caring. Sarah helped us refinance and save over $400 monthly. Her attention to detail is unmatched and she made the entire process stress-free.",
      company: "[Test City 2], [Test State]",
      loanType: "Refinance"
    },
    {
      id: 3,
      name: "Lisa Chen",
      rating: 5,
      review: "Exceptional service from start to finish. Sarah's expertise in investment properties helped us expand our portfolio with the perfect loan structure. Highly recommend her services!",
      company: "[Test City 3], [Test State]",
      loanType: "Investment Property"
    },
    {
      id: 4,
      name: "Robert & Maria Gonzalez",
      rating: 5,
      review: "Fantastic results and incredible support. Sarah really understands what customers need and delivers consistently. Made our dream home possible with her expert guidance!",
      company: "[Test City 4], [Test State]",
      loanType: "Conventional Loan"
    }
  ];

  const nextTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
      setIsAnimating(false);
    }, 150);
  };

  const prevTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
      setIsAnimating(false);
    }, 150);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${
          i < rating 
            ? 'fill-amber-500 text-amber-500' 
            : 'text-gray-300'
        }`}
      />
    ))
  };

  return (
    <div className="max-w-6xl mx-auto px-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">
          What Our Clients Say
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Real stories from satisfied clients who trusted us with their mortgage needs
        </p>
      </div>

      <div className="relative bg-gradient-to-br from-emerald-50 to-amber-50 rounded-3xl p-8 shadow-xl border border-emerald-100">
        {/* Navigation arrows */}
        <button
          onClick={prevTestimonial}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center hover:scale-110 border-2 border-emerald-200 hover:border-emerald-400 z-10"
        >
          <ChevronLeft className="w-6 h-6 text-emerald-600" />
        </button>
        
        <button
          onClick={nextTestimonial}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center hover:scale-110 border-2 border-emerald-200 hover:border-emerald-400 z-10"
        >
          <ChevronRight className="w-6 h-6 text-emerald-600" />
        </button>

        {/* Main testimonial display */}
        <div className={`transition-all duration-300 ${isAnimating ? 'opacity-0 transform scale-95' : 'opacity-100 transform scale-100'}`}>
          <div className="max-w-4xl mx-auto text-center px-16">
            {/* Stars */}
            <div className="flex justify-center mb-6">
              {renderStars(testimonials[activeTestimonial].rating)}
            </div>
            
            {/* Quote */}
            <blockquote className="text-2xl leading-relaxed text-slate-700 mb-8 font-medium italic">
              "{testimonials[activeTestimonial].review}"
            </blockquote>
            
            {/* Author info */}
            <div className="flex flex-col items-center">
              <h4 className="text-xl font-bold text-slate-900 mb-2">
                {testimonials[activeTestimonial].name}
              </h4>
              <div className="flex items-center space-x-3 text-slate-600">
                <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">
                  {testimonials[activeTestimonial].loanType}
                </span>
                <span className="text-sm">•</span>
                <span className="text-sm">{testimonials[activeTestimonial].company}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dots indicator */}
        <div className="flex justify-center mt-8 space-x-3">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                if (!isAnimating) {
                  setIsAnimating(true);
                  setTimeout(() => {
                    setActiveTestimonial(index);
                    setIsAnimating(false);
                  }, 150);
                }
              }}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === activeTestimonial
                  ? 'bg-emerald-500 scale-125'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>

    </div>
  );
};

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    loanAmount: '',
    propertyType: ''
  });

  const [animatedStats, setAnimatedStats] = useState({ clients: 0, volume: 0 });
  const [hasAnimated, setHasAnimated] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);
  const [showContactDropdown, setShowContactDropdown] = useState(false);
  const [showGmailInstructions, setShowGmailInstructions] = useState(false);
  const [currentSeason, setCurrentSeason] = useState('');
  const [devSeasonOverride, setDevSeasonOverride] = useState<string | null>(null);

  // Season detection function
  const getCurrentSeason = () => {
    const month = new Date().getMonth() + 1; // getMonth() returns 0-11, so add 1
    if (month >= 3 && month <= 5) return 'spring';
    if (month >= 6 && month <= 8) return 'summer';
    if (month >= 9 && month <= 11) return 'fall';
    return 'winter';
  };

  // Set season on component mount
  React.useEffect(() => {
    setCurrentSeason(getCurrentSeason());
  }, []);


  // Get active season (dev override or natural season)
  const getActiveSeason = () => {
    return devSeasonOverride || currentSeason;
  };

  // Load saved profile image on component mount
  React.useEffect(() => {
    const savedImage = localStorage.getItem('profileImage');
    if (savedImage) {
      setProfileImage(savedImage);
    }
  }, []);


  // Set body data-season attribute for CSS styling
  React.useEffect(() => {
    const currentSeason = getActiveSeason();
    document.body.setAttribute('data-season', currentSeason);
    
    return () => {
      document.body.removeAttribute('data-season');
    };
  }, []);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            
            // Animate clients count
            let clientsCount = 0;
            const clientsTarget = 500;
            const clientsIncrement = clientsTarget / 100;
            const clientsTimer = setInterval(() => {
              clientsCount += clientsIncrement;
              if (clientsCount >= clientsTarget) {
                clientsCount = clientsTarget;
                clearInterval(clientsTimer);
              }
              setAnimatedStats(prev => ({ ...prev, clients: Math.floor(clientsCount) }));
            }, 20);
            
            // Animate volume count
            let volumeCount = 0;
            const volumeTarget = 150;
            const volumeIncrement = volumeTarget / 100;
            const volumeTimer = setInterval(() => {
              volumeCount += volumeIncrement;
              if (volumeCount >= volumeTarget) {
                volumeCount = volumeTarget;
                clearInterval(volumeTimer);
              }
              setAnimatedStats(prev => ({ ...prev, volume: Math.floor(volumeCount) }));
            }, 25);
          }
        });
      },
      { threshold: 0.5 }
    );

    const statsElement = document.getElementById('animated-stats');
    if (statsElement) {
      observer.observe(statsElement);
    }

    return () => observer.disconnect();
  }, [hasAnimated, getActiveSeason]);
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Check if all form fields are filled
  const allFieldsFilled = formData.name && formData.email && formData.phone && formData.message;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In a real app, you would send the data to your server here
      console.log('Form submitted:', formData);
      
      setSubmitStatus('success');
      
      // Show celebration if all fields were filled
      if (allFieldsFilled) {
        setShowCelebration(true);
      }
      
      // Reset form after successful submission
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          phone: '',
          message: '',
          loanAmount: '',
          propertyType: ''
        });
        setSubmitStatus('idle');
      }, 3000);
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };


  const handleCardMouseMove = React.useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;
    
    const rotateX = (mouseY / rect.height) * -45; // More dramatic tilt
    const rotateY = (mouseX / rect.width) * 45;   // More dramatic tilt
    
    // Use CSS custom properties instead of React state to avoid re-renders
    card.style.setProperty('--rotate-x', `${rotateX}deg`);
    card.style.setProperty('--rotate-y', `${rotateY}deg`);
    card.style.setProperty('--shadow-x', `${3 + rotateY * 0.2}px`);
    card.style.setProperty('--shadow-y', `${3 + rotateX * 0.2}px`);
  }, []);

  const handleCardMouseLeave = React.useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    // Reset to default values
    card.style.setProperty('--rotate-x', '0deg');
    card.style.setProperty('--rotate-y', '0deg');
    card.style.setProperty('--shadow-x', '3px');
    card.style.setProperty('--shadow-y', '3px');
  }, []);

  const handleProfileImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageData = reader.result as string;
        setProfileImage(imageData);
        // Save to localStorage for persistence
        localStorage.setItem('profileImage', imageData);
      };
      reader.readAsDataURL(file);
    }
  };

  const downloadVCard = (type = 'general') => {
    let fileName = 'sarah-johnson-contact.vcf';
    let vCardData = `BEGIN:VCARD
VERSION:3.0
FN:[LO Name]
N:[LO Last Name];[LO First Name];;;
ORG:Lendwise Mortgage
TITLE:[LO Title]
TEL;TYPE=WORK,VOICE:[LO Phone]
EMAIL;TYPE=WORK:[LO Email]
URL:https://[LO Name].lendwise.com
ADR;TYPE=WORK:;;[LO Address];[LO City];[LO State];[LO Zip];USA
NOTE:[LO Title] specializing in personalized mortgage solutions for [LO Location] homebuyers and investors. NMLS# [LO NMLS]
END:VCARD`;

    // Customize for different platforms
    if (type === 'outlook') {
      fileName = 'sarah-johnson-outlook.vcf';
      // Outlook-optimized format
      vCardData = `BEGIN:VCARD
VERSION:2.1
N:[LO Last Name];[LO First Name];;;
FN:[LO Name]
ORG:Lendwise Mortgage
TITLE:[LO Title]
TEL;WORK;VOICE:[LO Phone]
EMAIL;PREF;INTERNET:[LO Email]
URL:https://[LO Name].lendwise.com
ADR;WORK:;;[LO Address];[LO City];[LO State];[LO Zip];USA
NOTE:[LO Title] specializing in personalized mortgage solutions for [LO Location] homebuyers and investors. NMLS# [LO NMLS]
END:VCARD`;
    } else if (type === 'mobile') {
      fileName = 'sarah-johnson-mobile.vcf';
      // Mobile-optimized format with fewer fields
      vCardData = `BEGIN:VCARD
VERSION:3.0
FN:[LO Name]
ORG:Lendwise Mortgage
TITLE:[LO Title]
TEL:[LO Phone]
EMAIL:[LO Email]
URL:https://[LO Name].lendwise.com
END:VCARD`;
    }

    try {
      // Create blob with vCard data
      const blob = new Blob([vCardData], { type: 'text/vcard;charset=utf-8' });
      
      // Create download link
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = fileName;
      
      // Trigger download
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Clean up object URL
      URL.revokeObjectURL(link.href);
      
      // Close dropdown
      setShowContactDropdown(false);
    } catch (error) {
      console.error('Error downloading vCard:', error);
      alert('An error occurred while downloading the contact card. Please try again.');
    }
  };

  const addToGmailEnhanced = () => {
    // 1. Auto-download Gmail-optimized vCard
    const vCardData = `BEGIN:VCARD
VERSION:3.0
FN:[LO Name]
N:[LO Last Name];[LO First Name];;;
ORG:Lendwise Mortgage
TITLE:[LO Title]
TEL;TYPE=WORK,VOICE:[LO Phone]
EMAIL;TYPE=WORK:[LO Email]
URL:https://[LO Name].lendwise.com
ADR;TYPE=WORK:;;[LO Address];[LO City];[LO State];[LO Zip];USA
NOTE:[LO Title] specializing in personalized mortgage solutions for [LO Location] homebuyers and investors. NMLS# [LO NMLS]
END:VCARD`;

    try {
      // Create and download Gmail-optimized vCard
      const blob = new Blob([vCardData], { type: 'text/vcard;charset=utf-8' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'sarah-johnson-gmail.vcf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(link.href);

      // 2. Open Gmail contacts import page
      window.open('https://contacts.google.com/u/0/?hl=en&tab=mC#settings/importexport', '_blank');
      
      // 3. Copy contact info to clipboard as backup
      const contactText = `[LO Name]\nLendwise Mortgage - [LO Title]\nPhone: [LO Phone]\nEmail: [LO Email]\nWebsite: https://[LO Name].lendwise.com`;
      navigator.clipboard.writeText(contactText).catch(() => {
        // Fallback if clipboard fails
        console.log('Clipboard copy failed, but vCard downloaded');
      });
      
      // 4. Show enhanced instructions modal
      setShowGmailInstructions(true);
      setShowContactDropdown(false);
      
    } catch (error) {
      console.error('Error with Gmail integration:', error);
      alert('Error preparing Gmail import. Please try the standard vCard download.');
    }
  };

  const copyContactInfo = () => {
    const contactText = `[LO Name]\nLendwise Mortgage - [LO Title]\nPhone: [LO Phone]\nEmail: [LO Email]\nWebsite: https://[LO Name].lendwise.com`;
    
    navigator.clipboard.writeText(contactText).then(() => {
      alert('✅ Contact information copied to clipboard!');
    }).catch(() => {
      alert('Unable to copy to clipboard. Please copy manually from the instructions.');
    });
  };

  const generateQRCode = () => {
    // Generate QR code with contact info
    const contactData = `BEGIN:VCARD\nVERSION:3.0\nFN:[LO Name]\nORG:Lendwise Mortgage\nTITLE:[LO Title]\nTEL:[LO Phone]\nEMAIL:[LO Email]\nURL:https://[LO Name].lendwise.com\nEND:VCARD`;
    
    // Open QR code generator (using a free service)
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(contactData)}`;
    
    // Open in new window
    const qrWindow = window.open('', '_blank', 'width=400,height=450');
    qrWindow?.document.write(`
      <html>
        <head><title>[LO Name] - Contact QR Code</title></head>
        <body style="margin:0;padding:20px;text-align:center;font-family:Arial,sans-serif;">
          <h3>Scan to Add Contact</h3>
          <img src="${qrUrl}" alt="Contact QR Code" style="border:1px solid #ccc;border-radius:8px;">
          <p style="color:#666;font-size:14px;margin-top:15px;">Scan with your phone's camera to add [LO Name] to your contacts</p>
          <button onclick="window.print()" style="margin-top:15px;padding:8px 16px;background:#10b981;color:white;border:none;border-radius:6px;cursor:pointer;">Print QR Code</button>
        </body>
      </html>
    `);
    
    setShowContactDropdown(false);
  };

  return (
    <div className="min-h-screen bg-white" onClick={(e) => {
      // Close dropdown when clicking outside
      if (!e.target.closest('.relative')) {
        setShowContactDropdown(false);
      }
    }}>
      {/* Navigation */}
      <nav className={`${getActiveSeason() === 'fall' ? 'fall-season-nav' : getActiveSeason() === 'winter' ? 'winter-season-nav' : getActiveSeason() === 'summer' ? 'summer-season-nav' : 'bg-white/95 backdrop-blur-sm border-b border-slate-200'} sticky top-0 z-50`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center bg-gradient-to-br from-emerald-400 to-emerald-600">
                {profileImage ? (
                  <img 
                    src={profileImage} 
                    alt="[LO Name]" 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Home className="w-5 h-5 text-white" />
                )}
              </div>
              <span className="text-xl font-semibold text-slate-900">Lendwise Mortgage</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <span className="text-sm text-slate-600">NMLS #[LO NMLS]</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className={`relative ${getActiveSeason() === 'fall' || getActiveSeason() === 'winter' ? 'bg-transparent' : 'bg-gradient-to-br from-emerald-900 to-emerald-800'} py-16 lg:py-24 overflow-hidden`}>
        {/* Animated shine effect */}
        <div className="absolute inset-0 overflow-hidden" style={{top: '20px'}}>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full animate-shine"></div>
        </div>
        
        {/* Isolated Seasonal Animation Container */}
        <div className="seasonal-animation-container">
          {getActiveSeason() === 'spring' && (
            <>
              {/* Spring Scene - Cherry Blossoms and Flower Field */}
              <div className="spring-scene">
                {/* Sky gradient */}
                <div className="spring-sky"></div>
                
                {/* Flying Bird */}
                <div className="spring-bird">🕊️</div>
                
                {/* Flower Field */}
                <div className="flower-field">
                  {/* Rows of flowers */}
                  {[...Array(5)].map((_, row) => (
                    <div key={`flower-row-${row}`} className="flower-row" style={{
                      bottom: `${15 + row * 8}%`,
                      zIndex: 5 - row
                    }}>
                      {[...Array(12)].map((_, i) => {
                        const flowerTypes = ['tulip', 'daisy', 'lavender', 'poppy'];
                        const flowerType = flowerTypes[Math.floor(Math.random() * flowerTypes.length)];
                        return (
                          <div
                            key={`flower-${row}-${i}`}
                            className={`flower flower-${flowerType}`}
                            style={{
                              left: `${i * 9 + Math.random() * 4}%`,
                              animationDelay: `${Math.random() * 3}s`
                            }}
                          >
                            <div className="flower-stem"></div>
                            <div className="flower-petals"></div>
                            <div className="flower-center"></div>
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
                
                
                {/* Simple 6-Petal Flower */}
                <div className="hero-corner-flower">
                  <div className="simple-flower">
                    <div className="simple-petal petal-1"></div>
                    <div className="simple-petal petal-2"></div>
                    <div className="simple-petal petal-3"></div>
                    <div className="simple-petal petal-4"></div>
                    <div className="simple-petal petal-5"></div>
                    <div className="simple-petal petal-6"></div>
                    <div className="simple-center"></div>
                  </div>
                </div>
                
                {/* Grass foreground */}
                <div className="spring-grass"></div>
              </div>
            </>
          )}
          
          {getActiveSeason() === 'summer' && (
            <>
              {/* Animated Beach Scene - Full Hero Coverage */}
              <div className="beach-scene">
                {/* Sky Background */}
                <div className="beach-sky"></div>
                
                {/* Red Beach Towel */}
                <div className="beach-towel-red">
                  <div style={{
                    position: 'absolute',
                    bottom: '0px',
                    left: '50%',
                    transform: 'translateX(-50%) rotate(-5deg)',
                    width: '180px',
                    height: '90px',
                    background: 'repeating-linear-gradient(0deg, #DC143C 0px, #DC143C 8px, #FFFFFF 8px, #FFFFFF 16px)',
                    borderRadius: '8px',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
                    border: '2px solid #B22222'
                  }}></div>
                </div>

                {/* Blue Beach Towel */}
                <div className="beach-towel-blue">
                  <div style={{
                    position: 'absolute',
                    bottom: '0px',
                    left: '50%',
                    transform: 'translateX(-50%) rotate(8deg)',
                    width: '170px',
                    height: '85px',
                    background: 'repeating-linear-gradient(0deg, #1E90FF 0px, #1E90FF 8px, #FFFFFF 8px, #FFFFFF 16px)',
                    borderRadius: '8px',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
                    border: '2px solid #0052CC'
                  }}></div>
                </div>

                {/* Big Surfboard */}
                <div className="surfboard">
                  <div style={{ position: 'relative' }}>
                    {/* Surfboard body */}
                    <div style={{ 
                      position: 'absolute', 
                      bottom: '0px', 
                      left: '50%', 
                      transform: 'translateX(-50%) rotate(15deg)',
                      width: '120px',
                      height: '350px',
                      background: 'linear-gradient(45deg, #FF6B35 0%, #F7931E 25%, #FFD23F 50%, #06D6A0 75%, #118AB2 100%)',
                      borderRadius: '50% 50% 20% 20% / 60% 60% 40% 40%',
                      boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
                      border: '4px solid #fff',
                      clipPath: 'ellipse(50% 100% at 50% 50%)'
                    }}></div>
                    {/* Surfboard fin */}
                    <div style={{ 
                      position: 'absolute', 
                      bottom: '20px', 
                      left: '50%', 
                      transform: 'translateX(-50%) rotate(15deg)',
                      width: '20px',
                      height: '35px',
                      background: '#2C3E50',
                      borderRadius: '0 0 10px 10px',
                      marginLeft: '0px'
                    }}></div>
                  </div>
                </div>
                
                {/* Ocean Water */}
                <div className="ocean-water">
                  {/* Animated Waves - More waves for fuller effect */}
                  <div className="wave"></div>
                  <div className="wave"></div>
                  <div className="wave"></div>
                  <div className="wave"></div>
                  <div className="wave"></div>
                  
                  {/* Wave Foam - More foam for realistic effect */}
                  <div className="wave-foam"></div>
                  <div className="wave-foam"></div>
                  <div className="wave-foam"></div>
                  <div className="wave-foam"></div>
                  <div className="wave-foam"></div>
                </div>
                
                {/* Shore Foam - Flows onto sand */}
                <div className="shore-foam"></div>
                <div className="shore-foam"></div>
                <div className="shore-foam"></div>
                
                {/* Beach Sand */}
                <div className="beach-sand"></div>
                
                {/* Rotating Sun */}
                <div className="beach-sun">
                  <div style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    width: '60px',
                    height: '60px',
                    background: 'radial-gradient(circle, #FFD700 30%, #FFA500 60%, #FF8C00 100%)',
                    borderRadius: '50%',
                    boxShadow: '0 0 20px rgba(255, 215, 0, 0.8), 0 0 40px rgba(255, 215, 0, 0.4)',
                    animation: 'sun-rotate 10s linear infinite'
                  }}>
                    {/* Sun rays */}
                    <div style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: '80px',
                      height: '80px',
                      background: 'conic-gradient(from 0deg, transparent 0deg, rgba(255, 215, 0, 0.3) 20deg, transparent 40deg, rgba(255, 215, 0, 0.3) 60deg, transparent 80deg, rgba(255, 215, 0, 0.3) 100deg, transparent 120deg, rgba(255, 215, 0, 0.3) 140deg, transparent 160deg, rgba(255, 215, 0, 0.3) 180deg, transparent 200deg, rgba(255, 215, 0, 0.3) 220deg, transparent 240deg, rgba(255, 215, 0, 0.3) 260deg, transparent 280deg, rgba(255, 215, 0, 0.3) 300deg, transparent 320deg, rgba(255, 215, 0, 0.3) 340deg, transparent 360deg)',
                      borderRadius: '50%',
                      zIndex: -1
                    }}></div>
                  </div>
                </div>
                
              </div>
              
              {/* Optional: Few floating summer elements for ambiance */}
              {[...Array(8)].map((_, i) => {
                const elements = ['🐚', '⭐', '🏖️', '🐠', '🐟'];
                const element = elements[Math.floor(Math.random() * elements.length)];
                const positions = [10, 20, 30, 40, 60, 70, 80, 90];
                const basePosition = positions[i % positions.length] + (Math.random() * 5 - 2.5);
                const staggerDelay = Math.random() * 12;
                return (
                  <div
                    key={`summer-float-${i}`}
                    className="absolute animate-fall-summer"
                    style={{
                      left: `${basePosition}%`,
                      top: `${-200 - (Math.random() * 500)}px`,
                      opacity: 0.3,
                      animationDelay: `${staggerDelay}s`,
                      fontSize: '1.2rem',
                      animationDuration: '15s'
                    }}
                  >
                    {element}
                  </div>
                );
              })}
            </>
          )}
          
          {getActiveSeason() === 'fall' && (
            <div className="fall-scene">
              {/* White clouds in grey sky */}
              <div className="fall-clouds">
                <div className="fall-cloud"></div>
                <div className="fall-cloud"></div>
                <div className="fall-cloud"></div>
              </div>
              
              {/* Fall Trees */}
              <div className="fall-trees">
                {/* Left Tree */}
                <div className="fall-tree tree-left">
                  <div className="tree-foliage"></div>
                  <div className="tree-trunk"></div>
                </div>
                
                {/* Right Tree */}
                <div className="fall-tree tree-right">
                  <div className="tree-foliage"></div>
                  <div className="tree-trunk"></div>
                </div>
                
                {/* Middle Tree (smaller) */}
                <div className="fall-tree tree-middle">
                  <div className="tree-foliage"></div>
                  <div className="tree-trunk"></div>
                </div>
              </div>
              
              {/* Falling Leaves */}
              <div className="falling-leaves">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={`leaf-${i}`}
                    className="fall-leaf"
                    style={{
                      left: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 10}s`,
                      animationDuration: `${8 + Math.random() * 4}s`
                    }}
                  >
                    <div className="leaf-shape"></div>
                  </div>
                ))}
              </div>
              
              {/* Pumpkins */}
              <div className="fall-pumpkins">
                <div className="pumpkin pumpkin-1">
                  <div className="pumpkin-body"></div>
                  <div className="pumpkin-stem"></div>
                </div>
                <div className="pumpkin pumpkin-2">
                  <div className="pumpkin-body"></div>
                  <div className="pumpkin-stem"></div>
                </div>
                <div className="pumpkin pumpkin-3">
                  <div className="pumpkin-body"></div>
                  <div className="pumpkin-stem"></div>
                </div>
              </div>
              
              {/* Scarecrow */}
              <div className="scarecrow">
                <div className="scarecrow-head"></div>
                <div className="scarecrow-hat"></div>
                <div className="scarecrow-body">
                  <div className="scarecrow-shirt"></div>
                  <div className="scarecrow-arms"></div>
                </div>
                <div className="scarecrow-pole"></div>
              </div>
              
              {/* Ground/Grass */}
              <div className="fall-ground"></div>
            </div>
          )}
          
          {getActiveSeason() === 'winter' && (
            <div className="winter-scene">
              {/* Aurora Borealis */}
              <div className="aurora-borealis">
                <div className="aurora-stream aurora-stream-1"></div>
                <div className="aurora-stream aurora-stream-2"></div>
                <div className="aurora-stream aurora-stream-3"></div>
                <div className="aurora-stream aurora-stream-4"></div>
                <div className="aurora-stream aurora-stream-5"></div>
              </div>
              
              {/* Snowy Mountain Landscape */}
              <div className="winter-mountains">
                <div className="mountain mountain-1"></div>
                <div className="mountain mountain-2"></div>
                <div className="mountain mountain-3"></div>
                <div className="mountain mountain-4"></div>
                <div className="winter-ground"></div>
              </div>
              
              {/* Falling Snow */}
              <div className="winter-snow">
                {[...Array(50)].map((_, i) => {
                  const leftPosition = Math.random() * 100;
                  const animationDuration = 8 + Math.random() * 10;
                  const animationDelay = Math.random() * 10;
                  
                  return (
                    <div
                      key={`snowflake-${i}`}
                      className="snowflake"
                      style={{
                        left: `${leftPosition}%`,
                        animationDuration: `${animationDuration}s`,
                        animationDelay: `${animationDelay}s`,
                      }}
                    />
                  );
                })}
              </div>

              {/* Main Snowman */}
              <div className="winter-snowman">
                <div className="snowman-base"></div>
                <div className="snowman-middle"></div>
                <div className="snowman-head"></div>
                
                {/* Snowman Details */}
                <div className="snowman-eyes">
                  <div className="snowman-eye"></div>
                  <div className="snowman-eye"></div>
                </div>
                <div className="snowman-nose"></div>
                <div className="snowman-buttons">
                  <div className="snowman-button"></div>
                  <div className="snowman-button"></div>
                  <div className="snowman-button"></div>
                </div>
                <div className="snowman-hat"></div>
              </div>

              {/* Twin Snowman */}
              <div className="winter-snowman-twin">
                <div className="snowman-base"></div>
                <div className="snowman-middle"></div>
                <div className="snowman-head"></div>
                
                {/* Twin Details */}
                <div className="snowman-eyes">
                  <div className="snowman-eye"></div>
                  <div className="snowman-eye"></div>
                </div>
                <div className="snowman-nose"></div>
                <div className="snowman-buttons">
                  <div className="snowman-button"></div>
                  <div className="snowman-button"></div>
                  <div className="snowman-button"></div>
                </div>
                <div className="snowman-hat"></div>
              </div>

            </div>
          )}
        </div>
        
        {/* Additional decorative elements */}
        <div className="absolute inset-0 pointer-events-none">
          
          {/* Subtle grid pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="w-full h-full" style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
              backgroundSize: '40px 40px'
            }}></div>
          </div>
        </div>
        
        <div className={`hero-content max-w-7xl mx-auto px-6 lg:px-8 ${getActiveSeason() === 'summer' ? 'summer-active' : ''} ${getActiveSeason() === 'winter' ? 'winter-text-style' : ''}`}>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Profile Information */}
            <div className="text-center lg:text-left">
              {/* Profile Photo and Name Section */}
              <div className="flex flex-col lg:flex-row lg:items-center gap-6 mb-6">
                <div className="relative group flex-shrink-0 mx-auto lg:mx-0">
                  <div 
                    className="w-44 h-44 lg:w-48 lg:h-48 bg-gradient-to-br from-slate-200 to-slate-300 rounded-full flex items-center justify-center border-4 border-amber-400 shadow-lg group-hover:shadow-2xl group-hover:scale-105 transition-all duration-500 cursor-pointer"
                  >
                    <img 
                      src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop" 
                      alt="[LO Name] - [LO Title]" 
                      className="w-full h-full rounded-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"%3E%3Crect width="400" height="400" fill="%23e0e0e0"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="20" fill="%23666"%3E[LO Name]%3C/text%3E%3C/svg%3E';
                      }}
                    />
                  </div>
                  
                  
                </div>
                
                <div className="text-center lg:text-left">
                  <div className="inline-flex items-center bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-4 animate-pulse">
                    <Award className="w-4 h-4 mr-2" />
                    Top-Rated Loan Officer
                  </div>
                  
                  <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                    <span className="whitespace-nowrap">[LO Name]</span>
                  </h1>
                  
                  <div className="flex items-center justify-center lg:justify-start mb-6">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => {
                        const rating = 4.9;
                        const isFilled = i < Math.floor(rating);
                        const isPartial = i === Math.floor(rating) && rating % 1 !== 0;
                        const partialPercent = isPartial ? (rating % 1) * 100 : 0;
                        
                        return (
                          <div key={i} className="relative">
                            <Star className="w-5 h-5 text-gray-300" />
                            {(isFilled || isPartial) && (
                              <div 
                                className="absolute inset-0 overflow-hidden"
                                style={{ width: isFilled ? '100%' : `${partialPercent}%` }}
                              >
                                <Star className="w-5 h-5 text-amber-400 fill-current" />
                              </div>
                            )}
                          </div>
                        );
                      })}
                      <span 
                        className="ml-3 text-xl font-semibold text-white cursor-pointer hover:text-amber-300 transition-colors duration-300"
                        onClick={() => {
                          document.getElementById('testimonials-section')?.scrollIntoView({
                            behavior: 'smooth'
                          });
                        }}
                      >
                        4.9 Client Rating
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              <p className={`text-xl mb-8 leading-relaxed ${
                getActiveSeason() === 'winter' 
                  ? 'text-black' 
                  : 'text-white'
              }`} style={{
                textShadow: getActiveSeason() === 'winter' ? 'none' : '0 2px 4px rgba(0,0,0,0.5)'
              }}>
                [LO Title] specializing in personalized mortgage solutions 
                for [LO Location] homebuyers and investors.
              </p>
              
              <div className="flex justify-center lg:justify-start lg:pl-12 mb-12">
                <button 
                  onClick={() => {
                    const formSection = document.querySelector('#contact-form');
                    if (formSection) {
                      formSection.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="bg-white text-yellow-600 border-2 border-yellow-500 px-14 py-5 rounded-xl text-lg font-semibold hover:bg-yellow-500 hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110"
                >
                  <FileText className="w-6 h-6 inline mr-3" />
                  Apply Now!
                </button>
              </div>
              
              {/* Development Season Toggle - Only visible in development */}
              {process.env.NODE_ENV === 'development' && (
                <div className="mb-6 flex justify-center lg:justify-start lg:pl-12">
                  <div className="bg-black/20 backdrop-blur-sm rounded-lg p-3 flex items-center space-x-2">
                    <span className="text-white text-sm font-medium">Dev Season:</span>
                    {['spring', 'summer', 'fall', 'winter'].map((season) => (
                      <button
                        key={season}
                        onClick={() => setDevSeasonOverride(devSeasonOverride === season ? null : season)}
                        className={`px-3 py-1 rounded text-xs font-medium transition-all duration-200 ${
                          getActiveSeason() === season
                            ? 'bg-amber-500 text-white'  
                            : 'bg-white/20 text-white hover:bg-white/30'
                        }`}
                      >
                        {season.charAt(0).toUpperCase() + season.slice(1)}
                      </button>
                    ))}
                    <button
                      onClick={() => setDevSeasonOverride(null)}
                      className="px-2 py-1 rounded text-xs font-medium bg-gray-500 text-white hover:bg-gray-600 transition-all duration-200"
                      title="Reset to natural season"
                    >
                      Auto
                    </button>
                  </div>
                </div>
              )}
              
              <div className="grid grid-cols-2 gap-8 max-w-sm mx-auto lg:mx-0">
                <div className="text-center lg:text-left">
                  <div className={`text-4xl font-bold mb-2 ${getActiveSeason() === 'summer' ? 'text-amber-900' : getActiveSeason() === 'winter' ? 'text-black' : 'text-white'}`}>500+</div>
                  <div className={`text-base ${getActiveSeason() === 'summer' ? 'text-amber-800' : getActiveSeason() === 'winter' ? 'text-black' : 'text-slate-300'}`}>Loans Closed</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className={`text-4xl font-bold mb-2 ${getActiveSeason() === 'summer' ? 'text-amber-900' : getActiveSeason() === 'winter' ? 'text-black' : 'text-white'}`}>$150M+</div>
                  <div className={`text-base ${getActiveSeason() === 'summer' ? 'text-amber-800' : getActiveSeason() === 'winter' ? 'text-black' : 'text-slate-300'}`}>Volume Funded</div>
                </div>
              </div>
            </div>
            
            {/* Right Column - Business Card */}
            <div className="flex justify-center lg:justify-end">
            {/* Download and Social Media Buttons */}
            <div className="absolute top-4 right-4 z-20 flex items-center space-x-6">
              <a 
                href="https://facebook.com/[LO Facebook]" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/90 backdrop-blur-sm text-blue-600 p-3 rounded-full shadow-lg hover:bg-white hover:shadow-xl transition-all duration-300 group"
                title="Follow on Facebook"
              >
                <Facebook className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
              </a>
              <a 
                href="https://instagram.com/[LO Instagram]" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/90 backdrop-blur-sm text-pink-500 p-3 rounded-full shadow-lg hover:bg-white hover:shadow-xl transition-all duration-300 group"
                title="Follow on Instagram"
              >
                <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
              </a>
              <a 
                href="https://linkedin.com/in/[LO LinkedIn]" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/90 backdrop-blur-sm text-blue-700 p-3 rounded-full shadow-lg hover:bg-white hover:shadow-xl transition-all duration-300 group"
                title="Connect on LinkedIn"
              >
                <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
              </a>
              <a 
                href="https://tiktok.com/@[LO TikTok]" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/90 backdrop-blur-sm text-red-600 p-3 rounded-full shadow-lg hover:bg-white hover:shadow-xl transition-all duration-300 group"
                title="Follow on TikTok"
              >
                <TikTokIcon className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
              </a>
              <div className="w-px h-8 bg-white/30"></div>
              <div className="relative">
                <button
                  onClick={() => setShowContactDropdown(!showContactDropdown)}
                  className="bg-white/90 backdrop-blur-sm text-emerald-900 p-3 rounded-full shadow-lg hover:bg-white hover:shadow-xl transition-all duration-300 group flex items-center"
                  title="Add to Contacts"
                >
                  <Download className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                  <ChevronDown className="w-3 h-3 ml-1 group-hover:scale-110 transition-transform duration-300" />
                </button>
                
                {/* Dropdown Menu */}
                {showContactDropdown && (
                  <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden z-30">
                    <div className="py-2">
                      <button
                        onClick={() => downloadVCard('outlook')}
                        className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center space-x-3 transition-colors duration-200"
                      >
                        <Monitor className="w-4 h-4 text-blue-600" />
                        <div>
                          <div className="font-medium text-gray-900">Download for Outlook</div>
                          <div className="text-xs text-gray-500">Optimized for desktop Outlook</div>
                        </div>
                      </button>
                      
                      <button
                        onClick={addToGmailEnhanced}
                        className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center space-x-3 transition-colors duration-200"
                      >
                        <Mail className="w-4 h-4 text-red-600" />
                        <div>
                          <div className="font-medium text-gray-900">Add to Gmail</div>
                          <div className="text-xs text-gray-500">Auto-download + import guide</div>
                        </div>
                      </button>
                      
                      <button
                        onClick={() => downloadVCard('mobile')}
                        className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center space-x-3 transition-colors duration-200"
                      >
                        <Smartphone className="w-4 h-4 text-green-600" />
                        <div>
                          <div className="font-medium text-gray-900">Download for Mobile</div>
                          <div className="text-xs text-gray-500">Optimized for phones</div>
                        </div>
                      </button>
                      
                      <button
                        onClick={generateQRCode}
                        className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center space-x-3 transition-colors duration-200"
                      >
                        <QrCode className="w-4 h-4 text-purple-600" />
                        <div>
                          <div className="font-medium text-gray-900">Generate QR Code</div>
                          <div className="text-xs text-gray-500">Scan to add contact</div>
                        </div>
                      </button>
                      
                      <div className="border-t border-gray-100 mt-2 pt-2">
                        <button
                          onClick={() => downloadVCard('general')}
                          className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center space-x-3 transition-colors duration-200"
                        >
                          <Download className="w-4 h-4 text-gray-600" />
                          <div>
                            <div className="font-medium text-gray-900">Standard vCard</div>
                            <div className="text-xs text-gray-500">Universal format</div>
                          </div>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            <div 
              className="relative group" 
              style={{ 
                perspective: '1200px',
                '--rotate-x': '0deg',
                '--rotate-y': '0deg',
                '--shadow-x': '3px',
                '--shadow-y': '3px'
              } as React.CSSProperties}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
            >
              {/* Modern Business Card Container with 3D effect */}
              <div 
                className="relative w-[500px] h-[300px] transform-gpu transition-all duration-200 ease-out hover:scale-105" 
                style={{ 
                  transformStyle: 'preserve-3d',
                  transform: `rotateX(var(--rotate-x)) rotateY(var(--rotate-y)) scale(1.05)`
                }}
              >
                {/* Enhanced Card Shadow */}
                <div 
                  className="absolute inset-0 bg-black/20 rounded-3xl transform transition-all duration-200 ease-out"
                  style={{
                    transform: `translate3d(var(--shadow-x), var(--shadow-y), -10px)`
                  }}
                ></div>
                
                {/* Modern Business Card with Curved Design */}
                <div className="relative w-full h-full bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden transform-gpu transition-all duration-500 ease-out" style={{ transformStyle: 'preserve-3d' }}>
                  
                  {/* Add ID for download functionality */}
                  <div id="contact-card" className="absolute inset-0">
                  {/* Curved Background Design */}
                  <div className="absolute inset-0">
                    {/* Main curved shape */}
                    <div className="absolute inset-0">
                      <svg viewBox="0 0 500 300" className="w-full h-full">
                        <defs>
                          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#fbbf24" />
                            <stop offset="100%" stopColor="#fde047" />
                          </linearGradient>
                          <linearGradient id="greenGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#fde047" />
                            <stop offset="100%" stopColor="#fef08a" />
                          </linearGradient>
                        </defs>
                        
                        {/* Light gold curved background */}
                        <path 
                          d="M0,150 Q125,100 250,125 T500,150 L500,300 L0,300 Z" 
                          fill="url(#goldGradient)"
                        />
                        
                        {/* Light green secondary curve */}
                        <path 
                          d="M0,175 Q187,125 375,162 T500,175 L500,300 L0,300 Z" 
                          fill="url(#greenGradient)"
                        />
                      </svg>
                    </div>
                  </div>
                  
                  {/* Profile Photo Circle */}
                  <div className="absolute top-8 right-8">
                    <div className="relative">
                      {/* Outer ring with gradient */}
                      <div className="w-32 h-32 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-600 p-1 transition-all duration-300 group-hover:scale-115">
                        {/* Inner white ring */}
                        <div className="w-full h-full rounded-full bg-white p-1">
                          {/* Profile photo */}
                          <div className="w-full h-full rounded-full bg-gradient-to-br from-slate-400 to-slate-500 flex items-center justify-center text-xs text-white font-medium transition-all duration-300 overflow-hidden">
                            <span>Profile<br/>Picture</span>
                          </div>
                        </div>
                      </div>
                      
                    </div>
                  </div>
                  
                  {/* Card Content */}
                  <div className="relative z-10 p-12 h-full flex flex-col justify-between">
                    {/* Name and Title Section */}
                    <div className="mb-4 pr-36">
                      <h3 className="text-3xl font-bold text-slate-900 mb-3 group-hover:text-yellow-800 transition-colors duration-500 whitespace-nowrap">
                        [LO Name]
                      </h3>
                      <div className="w-16 h-0.5 bg-yellow-600 mb-4 group-hover:w-20 transition-all duration-300"></div>
                      <p className="text-xl text-slate-700 font-medium group-hover:text-yellow-800 transition-colors duration-300">
                        [LO Title]
                      </p>
                      <p className="text-sm text-slate-600 mt-2 font-medium">
                        NMLS #[LO NMLS]
                      </p>
                    </div>
                    
                    {/* Contact Information with Icons */}
                    <div className="space-y-3">
                      {/* Phone */}
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-yellow-600 rounded-full flex items-center justify-center transition-colors duration-300">
                          <Phone className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-lg text-slate-700 font-medium group-hover:text-slate-800 transition-colors duration-300">
                          [LO Phone]
                        </span>
                      </div>
                      
                      {/* Email & Website */}
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-yellow-600 rounded-full flex items-center justify-center transition-colors duration-300">
                          <Mail className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-sm text-slate-600 group-hover:text-slate-700 transition-colors duration-300">
                            Lendwisemortgage.com
                          </span>
                          <span className="text-sm text-slate-600 group-hover:text-slate-700 transition-colors duration-300 break-all">
                            [LO Email]
                          </span>
                        </div>
                      </div>
                      
                    </div>
                    
                    {/* NMLS and Company Info */}
                    <div className="flex items-center justify-between pt-4 border-t border-slate-200 transition-colors duration-300">
                      <div className="flex flex-col space-y-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <div className="w-8 h-8 bg-gradient-to-br from-yellow-600 to-yellow-700 rounded-md flex items-center justify-center transition-all duration-300">
                            <Home className="w-6 h-6 text-white" />
                          </div>
                          <span className="text-base font-bold text-yellow-800 group-hover:text-yellow-700 transition-colors duration-300">
                            Lendwise
                          </span>
                        </div>
                        <div className="text-xs text-slate-500 font-medium group-hover:text-yellow-600 transition-colors duration-300">
                          NMLS #[LO NMLS]
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-semibold text-yellow-800 group-hover:text-yellow-700 transition-colors duration-300 mb-1">
                          Specialty Loans
                        </div>
                        <div className="text-xs text-slate-600 group-hover:text-slate-700 transition-colors duration-300 space-y-0.5">
                          <div>• VA & FHA Loans</div>
                          <div>• Jumbo Mortgages</div>
                          <div>• Investment Properties</div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Removed old NMLS section since it's now integrated above */}
                    <div className="hidden">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-yellow-600 to-yellow-700 rounded-md flex items-center justify-center group-hover:from-yellow-500 group-hover:to-yellow-600 transition-all duration-300">
                          <Home className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-base font-bold text-yellow-800 group-hover:text-yellow-700 transition-colors duration-300">
                          Lendwise
                        </span>
                      </div>
                      <div className="text-sm text-slate-500 font-medium group-hover:text-yellow-600 transition-colors duration-300">
                        NMLS #[LO NMLS]
                      </div>
                    </div>
                  </div>
                  
                  {/* Enhanced shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-500 ease-out"></div>
                  </div>
                </div>
              </div>
              
            </div>
          </div>
          
          </div>
          
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Your <span className="bg-gradient-to-r from-emerald-700 to-amber-600 bg-clip-text text-transparent">Mortgage Professional</span><br />
            </h2>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left Column - About Content */}
            <div className="prose prose-xl max-w-none text-slate-700 leading-relaxed">
              <p className="text-xl mb-8 text-slate-600">
                Hi, I'm <span className="font-semibold text-emerald-900">[LO Name]</span>, and I'm here to make your mortgage journey smooth, smart, and successful.
              </p>
              
              <div className="space-y-6">
                <p>
                  As a proud Loan Officer serving <strong className="text-emerald-900">[LO Location]</strong>, I'm passionate about helping people in my community achieve their homeownership and financial goals. Whether you're buying your first home, refinancing, or investing in real estate, I'm committed to guiding you every step of the way.
                </p>
                
                <p>
                  At <strong className="text-emerald-900">Lendwise Mortgage</strong>, we combine personalized service with cutting-edge technology to deliver an experience that's both efficient and empowering. You'll always get clear answers, timely updates, and expert guidance tailored to your situation – no jargon, no guesswork.
                </p>
                
                <p>
                  We offer a wide variety of loan programs, including Conventional, FHA, VA, and Jumbo loans, along with exclusive options designed to fit unique scenarios. Whatever your needs, we'll work together to find the right solution.
                </p>
                
                <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-6 rounded-2xl border border-emerald-200">
                  <p className="text-emerald-900 font-semibold text-lg mb-0">
                    Let's make your next move a smart one. Reach out today and experience what it's like to work with a <span className="bg-gradient-to-r from-emerald-700 to-emerald-900 bg-clip-text text-transparent font-bold text-xl">lender that's built for today's borrower</span> – Lendwise Mortgage.
                  </p>
                </div>
              </div>
            </div>
            
            {/* Right Column - Specialties */}
            <div>
              <h3 className="text-3xl font-bold text-slate-900 mb-8">My Specialties</h3>
              
              <div className="grid gap-3">
                {[
                  {
                    icon: Users,
                    title: "First-Time Homebuyers",
                    description: "Guiding new buyers through every step with patience and expertise",
                    gradient: "from-emerald-500/15 via-emerald-400/10 to-amber-400/15",
                    iconGradient: "from-emerald-600 to-emerald-700"
                  },
                  {
                    icon: TrendingUp,
                    title: "Investment Properties",
                    description: "Maximizing returns with strategic financing for real estate investors",
                    gradient: "from-amber-500/15 via-amber-400/10 to-emerald-400/15",
                    iconGradient: "from-amber-600 to-amber-700"
                  },
                  {
                    icon: Shield,
                    title: "VA Loans",
                    description: "Honoring our veterans with specialized VA loan expertise",
                    gradient: "from-emerald-600/15 via-slate-500/10 to-emerald-500/15",
                    iconGradient: "from-slate-600 to-emerald-700"
                  }
                ].map((specialty, index) => {
                  const IconComponent = specialty.icon;
                  return (
                    <div 
                      key={index} 
                      className="group relative overflow-hidden"
                    >
                      {/* Expandable Card */}
                      <div className={`relative bg-gradient-to-br ${specialty.gradient} backdrop-blur-sm border border-emerald-200/40 rounded-lg transition-all duration-500 cursor-pointer hover:shadow-lg hover:bg-white/60 hover:border-emerald-300/60`}>
                        
                        {/* Hover glow effect */}
                        <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-emerald-500/5 via-transparent to-amber-500/5"></div>
                        
                        {/* Collapsed State - Title Only */}
                        <div className="p-4 flex items-center space-x-3 relative z-10">
                          {/* Icon */}
                          <div className={`flex-shrink-0 w-10 h-10 bg-gradient-to-br ${specialty.iconGradient} rounded-lg flex items-center justify-center group-hover:scale-110 transition-all duration-500 shadow-md group-hover:shadow-lg`}>
                            <IconComponent className="w-5 h-5 text-white" />
                          </div>
                          
                          {/* Title */}
                          <h4 className="text-base font-semibold text-slate-900 group-hover:text-emerald-900 transition-colors duration-300 flex-1">
                            {specialty.title}
                          </h4>
                          
                          {/* Expand indicator */}
                          <div className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
                            <ChevronDown className="w-3 h-3 text-emerald-600 group-hover:text-white group-hover:rotate-180 transition-all duration-500" />
                          </div>
                        </div>
                        
                        {/* Expanded State - Description */}
                        <div className="overflow-hidden transition-all duration-500 max-h-0 group-hover:max-h-24">
                          <div className="px-4 pb-4">
                            <div className="pl-13 pr-8">
                              <p className="text-sm text-slate-600 leading-relaxed group-hover:text-slate-700 transition-colors duration-300">
                                {specialty.description}
                              </p>
                            </div>
                          </div>
                        </div>
                        
                        {/* Animated border */}
                        <div className="absolute inset-0 rounded-lg border border-emerald-500/0 group-hover:border-emerald-500/30 transition-all duration-500"></div>
                      </div>
                    </div>
                  );
                })}
              </div>
              
              {/* Professional Office Image - Positioned to align with left column end */}
              <div className="mt-auto pt-8">
                <div className="relative group overflow-hidden rounded-xl">
                  <img 
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&h=400&q=80" 
                    alt="Professional mortgage office environment"
                    className="w-full h-48 object-cover transition-all duration-500 group-hover:scale-105"
                  />
                  {/* Overlay for professional feel */}
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/20 via-transparent to-transparent"></div>
                  
                  {/* Subtle border overlay */}
                  <div className="absolute inset-0 rounded-xl border border-white/20 group-hover:border-emerald-500/30 transition-colors duration-500"></div>
                </div>
              </div>
              
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact-form" className="py-20 bg-gradient-to-br from-slate-50 to-white relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-full opacity-30 animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-24 h-24 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full opacity-40 animate-bounce"></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-gradient-to-br from-emerald-200 to-amber-200 rounded-full opacity-20 animate-ping"></div>
        </div>
        
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          {/* Header Section */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-gradient-to-r from-emerald-50 to-amber-50 text-emerald-800 px-6 py-3 rounded-full text-sm font-semibold mb-6 border border-emerald-200 animate-pulse">
              <Clock className="w-5 h-5 mr-2 text-emerald-600" />
              Response within 2 hours guaranteed
            </div>
            <h2 className="text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Ready to <span className="bg-gradient-to-r from-emerald-700 to-amber-600 bg-clip-text text-transparent">Get Started</span>?
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Take the first step toward your mortgage goals with personalized guidance from [LO Location]'s trusted loan officer.
            </p>
          </div>
          
          {/* Main Card */}
          <div className="relative group">
            {/* Card shadow with animation */}
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 via-emerald-500 to-amber-500 rounded-3xl transform rotate-1 group-hover:rotate-2 transition-all duration-500 opacity-60 blur-sm group-hover:opacity-80 group-hover:blur-md scale-105 group-hover:scale-110"></div>
            
            {/* Additional shadow layers for depth */}
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-amber-400 rounded-3xl transform rotate-2 group-hover:rotate-3 transition-all duration-700 opacity-30 blur-lg scale-110 group-hover:scale-115"></div>
            
            <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200 group-hover:shadow-3xl transition-all duration-500">
              {/* Animated shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
              
              <div className="grid lg:grid-cols-2">
                {/* Left Column - Benefits */}
                <div className="p-12 lg:p-16 bg-gradient-to-br from-emerald-900 to-emerald-800 relative overflow-hidden">
                  {/* Background pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="w-full h-full" style={{
                      backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                      backgroundSize: '30px 30px'
                    }}></div>
                  </div>
                  
                  {/* Additional animated background elements */}
                  <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-10 right-10 w-32 h-32 bg-gradient-to-br from-emerald-400/20 to-amber-400/20 rounded-full animate-pulse"></div>
                    <div className="absolute bottom-20 left-10 w-24 h-24 bg-gradient-to-br from-amber-400/20 to-emerald-400/20 rounded-full animate-bounce"></div>
                    <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-gradient-to-br from-emerald-300/20 to-amber-300/20 rounded-full animate-ping"></div>
                  </div>
                  
                  <div className="relative z-10">
                    <h3 className="text-3xl font-bold text-white mb-6">Let's Make It Happen</h3>
                    <p className="text-white text-lg mb-8 leading-relaxed">
                      Experience the difference of working with [LO Location]'s most trusted mortgage professional.
                    </p>
                    
                    <div className="space-y-6">
                      {[
                        { icon: CheckCircle, text: "Free consultation with no obligations", delay: "0ms" },
                        { icon: Clock, text: "Pre-approval in as little as 24 hours", delay: "100ms" },
                        { icon: DollarSign, text: "Competitive rates and flexible terms", delay: "200ms" },
                        { icon: Shield, text: "Expert guidance throughout the process", delay: "300ms" }
                      ].map((benefit, index) => {
                        const IconComponent = benefit.icon;
                        return (
                          <div 
                            key={index} 
                            className="flex items-center text-white group-hover:translate-x-2 transition-transform duration-500"
                            style={{ transitionDelay: benefit.delay }}
                          >
                            <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                              <IconComponent className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-white group-hover:text-emerald-100 transition-colors duration-300">{benefit.text}</span>
                          </div>
                        );
                      })}
                    </div>
                    
                    {/* Stats */}
                    <div id="animated-stats" className="grid grid-cols-2 gap-6 mt-12 pt-8 border-t border-emerald-700">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-white mb-1 group-hover:scale-110 transition-transform duration-300 font-mono">
                          {animatedStats.clients}+
                        </div>
                        <div className="text-sm text-emerald-200">Happy Clients</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-white mb-1 group-hover:scale-110 transition-transform duration-300 font-mono">
                          ${animatedStats.volume}M+
                        </div>
                        <div className="text-sm text-emerald-200">Loans Funded</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Right Column - Form */}
                <div className="p-12 lg:p-16 bg-white">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="group">
                      <label className={`block text-sm font-semibold ${allFieldsFilled ? 'text-amber-600' : (formData.name ? 'text-emerald-600' : 'text-slate-700')} mb-3 group-focus-within:${allFieldsFilled ? 'text-amber-600' : 'text-emerald-600'} transition-colors duration-300`}>Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-4 border-2 ${allFieldsFilled ? 'border-amber-500' : (formData.name ? 'border-emerald-500' : 'border-slate-200')} rounded-xl focus:ring-2 ${allFieldsFilled ? 'focus:ring-amber-500 focus:border-amber-500' : 'focus:ring-emerald-500 focus:border-emerald-500'} focus:outline-none transition-all duration-300 text-slate-900 hover:border-slate-300 group-hover:shadow-md`}
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                    
                    <div className="group">
                      <label className={`block text-sm font-semibold ${allFieldsFilled ? 'text-amber-600' : (formData.email ? 'text-emerald-600' : 'text-slate-700')} mb-3 group-focus-within:${allFieldsFilled ? 'text-amber-600' : 'text-emerald-600'} transition-colors duration-300`}>Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-4 border-2 ${allFieldsFilled ? 'border-amber-500' : (formData.email ? 'border-emerald-500' : 'border-slate-200')} rounded-xl focus:ring-2 ${allFieldsFilled ? 'focus:ring-amber-500 focus:border-amber-500' : 'focus:ring-emerald-500 focus:border-emerald-500'} focus:outline-none transition-all duration-300 text-slate-900 hover:border-slate-300 group-hover:shadow-md`}
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>
                    
                    <div className="group">
                      <label className={`block text-sm font-semibold ${allFieldsFilled ? 'text-amber-600' : (formData.phone ? 'text-emerald-600' : 'text-slate-700')} mb-3 group-focus-within:${allFieldsFilled ? 'text-amber-600' : 'text-emerald-600'} transition-colors duration-300`}>Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-4 border-2 ${allFieldsFilled ? 'border-amber-500' : (formData.phone ? 'border-emerald-500' : 'border-slate-200')} rounded-xl focus:ring-2 ${allFieldsFilled ? 'focus:ring-amber-500 focus:border-amber-500' : 'focus:ring-emerald-500 focus:border-emerald-500'} focus:outline-none transition-all duration-300 text-slate-900 hover:border-slate-300 group-hover:shadow-md`}
                        placeholder="(555) 123-4567"
                        required
                      />
                    </div>
                    
                    <div className="group">
                      <label className={`block text-sm font-semibold ${allFieldsFilled ? 'text-amber-600' : (formData.message ? 'text-emerald-600' : 'text-slate-700')} mb-3 group-focus-within:${allFieldsFilled ? 'text-amber-600' : 'text-emerald-600'} transition-colors duration-300`}>Message</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={4}
                        className={`w-full px-4 py-4 border-2 ${allFieldsFilled ? 'border-amber-500' : (formData.message ? 'border-emerald-500' : 'border-slate-200')} rounded-xl focus:ring-2 ${allFieldsFilled ? 'focus:ring-amber-500 focus:border-amber-500' : 'focus:ring-emerald-500 focus:border-emerald-500'} focus:outline-none transition-all duration-300 text-slate-900 resize-none hover:border-slate-300 group-hover:shadow-md`}
                        placeholder="Tell me about your mortgage goals and timeline..."
                      ></textarea>
                    </div>
                    
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full ${
                        isSubmitting 
                          ? 'bg-gray-400 cursor-not-allowed' 
                          : allFieldsFilled 
                            ? 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700' 
                            : 'bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800'
                      } text-white py-5 px-8 rounded-xl font-semibold transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 shadow-lg hover:shadow-2xl group relative overflow-hidden ${allFieldsFilled ? 'animate-bounce shadow-2xl shadow-amber-200/50' : ''}`}
                    >
                      
                      <span className="relative flex items-center justify-center">
                        {isSubmitting ? (
                          <>
                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Message
                            <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform duration-300" />
                          </>
                        )}
                      </span>
                    </button>
                    
                    {/* Status Messages */}
                    {submitStatus === 'success' && (
                      <div className="mt-4 p-4 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-700 flex items-center">
                        <CheckCircle className="w-5 h-5 mr-2" />
                        Thank you! Your message has been sent successfully.
                      </div>
                    )}
                    {submitStatus === 'error' && (
                      <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                        An error occurred. Please try again later.
                      </div>
                    )}
                    
                    <div className="text-center pt-4">
                      <p className="text-sm text-slate-500">
                        <Shield className="w-4 h-4 inline mr-1" />
                        Your information is secure and confidential
                      </p>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials-section" className="py-20 bg-gradient-to-br from-slate-50 to-white">
        <CustomerTestimonials />
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 rounded-xl overflow-hidden flex items-center justify-center bg-gradient-to-br from-amber-400 to-amber-600">
                  {profileImage ? (
                    <img 
                      src={profileImage} 
                      alt="[LO Name]" 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Home className="w-6 h-6 text-white" />
                  )}
                </div>
                <span className="text-2xl font-bold">Lendwise Mortgage</span>
              </div>
              <p className="text-slate-400 mb-6 leading-relaxed max-w-md">
                Built for today's borrower. We combine personalized service with cutting-edge technology to deliver exceptional mortgage experiences.
              </p>
              <div className="text-sm text-slate-500">
                <p>Equal Housing Opportunity</p>
                <p>Licensed by the Department of Financial Protection and Innovation</p>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-6">[LO Name]</h3>
              <div className="space-y-3 text-slate-400">
                <p>[LO Title]</p>
                <p>NMLS #[LO NMLS]</p>
                <p>[LO Location]</p>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-6">Contact</h3>
              <div className="space-y-3 text-slate-400">
                <p>[LO Phone]</p>
                <p>[LO Email]</p>
                <p>Response within 2 hours</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-slate-400 text-sm">
                © 2024 Lendwise Mortgage. All rights reserved.
              </p>
              <div className="flex items-center space-x-6 mt-4 md:mt-0">
                <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Privacy Policy</a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Terms of Service</a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">NMLS Consumer Access</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Celebration Popup */}
      {showCelebration && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="relative bg-white rounded-3xl p-12 max-w-md mx-4 text-center shadow-2xl">
            {/* Main Content */}
            <div className="relative z-10">
              {/* Profile Image */}
              <div className="w-24 h-24 mx-auto mb-6 relative">
                <div className="w-full h-full bg-gradient-to-br from-amber-400 to-amber-600 rounded-full p-1">
                  <div className="w-full h-full bg-white rounded-full p-1">
                    <div className="w-full h-full rounded-full bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center text-sm text-slate-500 font-medium overflow-hidden">
                      {profileImage ? (
                        <img 
                          src={profileImage} 
                          alt="Profile" 
                          className="w-full h-full object-cover rounded-full"
                        />
                      ) : (
                        <span>Photo</span>
                      )}
                    </div>
                  </div>
                </div>
                {/* Success checkmark overlay */}
                <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-white fill-current" />
                </div>
              </div>
              
              <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-emerald-600 to-amber-600 bg-clip-text text-transparent">
                Congratulations!
              </h3>
              
              {/* Animated Gold Line */}
              <div className="w-0 h-0.5 bg-gradient-to-r from-amber-400 to-amber-600 mx-auto mb-6 transition-all duration-700 ease-out" 
                   style={{ 
                     animation: 'expandLine 0.7s ease-out 1s forwards'
                   }}></div>
              
              <p className="text-lg text-slate-600 mb-6">
                Your message has been sent successfully! Sarah will get back to you within 2 hours.
              </p>
              
              <div className="bg-gradient-to-r from-amber-50 to-emerald-50 rounded-2xl p-4 border border-amber-200">
                <p className="text-sm text-amber-800 font-medium">
                  Thank you for considering Lendwise Mortgage!
                </p>
              </div>
              
              <button
                onClick={() => setShowCelebration(false)}
                className="mt-6 px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Gmail Instructions Modal */}
      {showGmailInstructions && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 max-w-2xl mx-4 shadow-2xl transform transition-all duration-500 max-h-[90vh] overflow-y-auto">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Adding to Gmail Contacts
              </h3>
              <p className="text-gray-600">
                We've downloaded the contact file and opened Gmail for you!
              </p>
            </div>

            <div className="space-y-6">
              {/* Step-by-step instructions */}
              <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                <div className="flex items-center mb-2">
                  <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                    ✓
                  </div>
                  <h4 className="font-semibold text-green-800">Files Ready!</h4>
                </div>
                <p className="text-green-800 text-sm ml-9">
                  • Contact file downloaded: <code className="bg-green-100 px-2 py-1 rounded text-xs">sarah-johnson-gmail.vcf</code><br/>
                  • Contact info copied to clipboard<br/>
                  • Gmail contacts page opened in new tab
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-4 mt-1 flex-shrink-0">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">In the Gmail tab that opened:</h4>
                    <p className="text-gray-600 text-sm mt-1">Look for the "Import" button (usually on the left side or at the top)</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-4 mt-1 flex-shrink-0">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Click "Import" and select the downloaded file:</h4>
                    <p className="text-gray-600 text-sm mt-1">Choose <code className="bg-gray-100 px-2 py-1 rounded text-xs">sarah-johnson-gmail.vcf</code> from your Downloads folder</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-4 mt-1 flex-shrink-0">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Done! Contact added to Gmail</h4>
                    <p className="text-gray-600 text-sm mt-1">[LO Name] will now be in your Gmail contacts</p>
                  </div>
                </div>
              </div>

              {/* Alternative method */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                <h4 className="font-semibold text-amber-800 mb-2">Alternative: Manual Entry</h4>
                <p className="text-amber-800 text-sm mb-3">
                  If the import doesn't work, we've copied the contact info to your clipboard. Just paste it into a new Gmail contact:
                </p>
                <div className="bg-white border border-amber-300 rounded-lg p-3 text-sm font-mono text-gray-700">
                  [LO Name]<br/>
                  Lendwise Mortgage - Senior Loan Officer<br/>
                  Phone: [LO Phone]<br/>
                  Email: [LO Email]<br/>
                  Website: https://sarahjohnson.lendwise.com
                </div>
                <button
                  onClick={copyContactInfo}
                  className="mt-3 bg-amber-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-amber-600 transition-colors duration-200"
                >
                  📋 Copy Contact Info Again
                </button>
              </div>
            </div>

            <div className="flex space-x-3 mt-8">
              <button
                onClick={() => window.open('https://contacts.google.com/u/0/?hl=en&tab=mC#settings/importexport', '_blank')}
                className="flex-1 bg-red-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-red-600 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                🔗 Open Gmail Contacts Again
              </button>
              <button
                onClick={() => setShowGmailInstructions(false)}
                className="flex-1 bg-gray-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-600 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;