import { motion } from 'framer-motion';
import { Shield, Target, Users, Zap, ArrowRight, Calendar, Clock, MapPin, Mail, Phone } from 'lucide-react';
import Navbar from '../components/Navbar';
import TrainingCard from '../components/TrainingCard';
import ReviewCard from '../components/ReviewCard';

const LandingPage = () => {
  const trainingMethods = [
    {
      title: 'Muay Thai',
      description: 'The "Art of Eight Limbs" – master explosive striking, clinching, and power kicks with our elite coaches.',
      icon: Zap,
      image: '/training/muay-thai.jpg'
    },
    {
      title: 'Brazilian Jiu-Jitsu',
      description: 'The gentle art. Learn submission grappling and defensive positioning from black belt instructors.',
      icon: Shield,
      image: '/training/bjj.jpg'
    },
    {
      title: 'Mixed Martial Arts',
      description: 'The ultimate hybrid combat sport. Seamlessly combine striking, wrestling, and ground game.',
      icon: Target,
      image: '/training/mma.jpg'
    },
    {
      title: 'Strength & Conditioning',
      description: 'Elite athletic performance training designed specifically for combat sports longevity and power.',
      icon: Users,
      image: '/training/strength.jpg'
    }
  ];

  const reviews = [
    {
      name: 'Praga Kumar',
      role: 'Trainee',
      review: `A fantastic place to train for all levels! I've been training at fight mechanics for six months now, and I can't recommend it enough. As a beginner, I was a little intimidated at first, but the coaches Dinesh / Mani made me feel welcome from day one. The facility is clean and well-equipped, with a great range of bags and plenty of mat space.`,
      rating: 5
    },
    {
      name: 'Mohan',
      role: 'Trainee',
      review: 'Fight mechanics has truly changed my life. The club members are very nice. They teach various martial arts each day like boxing, kick-boxing, muyai thai, judo and wrestling. This coaching is very nice would recommend for all ages for self defence',
      rating: 5
    },
    {
      name: 'Kani',
      role: 'Fighter',
      review: 'Became a true warrior in just a year thanks to my coach dinesh and mani',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/training/mma.jpg"
            alt="Hero MMA"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/60 to-background" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-bold tracking-[0.3em] uppercase mb-4 block">Engineered for Performance</span>
            <h1 className="text-5xl md:text-8xl font-black mb-6 tracking-tighter uppercase leading-[0.9]">
              Fight <br />
              <span className="text-primary drop-shadow-[0_0_15px_rgba(210,31,31,0.5)]">Mechanics</span>
            </h1>
            <p className="max-w-2xl mx-auto text-muted text-lg md:text-xl mb-10 leading-relaxed font-light">
              Elevate your combat intelligence. Join the premier MMA training ecosystem where science meets the cage.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <a 
                href="https://forms.gle/45hGinxgXRu2VxRT9"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex items-center gap-2 group px-10 py-4 text-lg"
              >
                Book Free Trial <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="https://www.google.com/maps/search/?api=1&query=14th+St,+near+sai+baba+temple,+Soumya+Nagar,+Medavakkam,+Chennai,+Tamil+Nadu+600100"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline flex items-center gap-2 px-10 py-4 text-lg"
              >
                <MapPin size={18} /> Find Us on Maps
              </a>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white rounded-full" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-y border-white/5 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-10">
          {[
            { label: 'Champions', value: '7+' },
            { label: 'Training Slots', value: '4' },
            { label: 'Elite Coaches', value: '2' },
            { label: 'Pro Fights', value: '25+' },
          ].map((stat, i) => (
            <div key={i} className="text-center group">
              <h4 className="text-4xl md:text-5xl font-black text-primary mb-2 group-hover:scale-110 transition-transform">{stat.value}</h4>
              <p className="text-muted uppercase tracking-[0.2em] text-xs font-bold">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Story */}
      <section id="story" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 lg:flex items-center gap-20">
          <div className="lg:w-1/2 mb-12 lg:mb-0">
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full" />
              <img
                src="https://images.unsplash.com/photo-1544033527-b192daee1f5b?auto=format&fit=crop&q=80&w=800"
                className="relative rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
                alt="Story"
              />
            </div>
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-primary font-bold uppercase tracking-widest mb-4">Our Story</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">Built by Fighters, <br /> For the Next Generation.</h3>
            <p className="text-muted text-lg mb-8 leading-relaxed">
              Founded in 2018, Fight Mechanics was established to bridge the gap between traditional martial arts and modern athletic science. We don't just teach techniques; we build human machines capable of peak performance under pressure.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                'Standard of Excellence',
                'Method-Based Training',
                'Elite Athlete Recovery',
                'Community Driven'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="font-bold text-sm uppercase tracking-wide">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Training Methods */}
      <section id="training" className="py-24 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-primary font-bold uppercase tracking-widest mb-4">Training Methods</h2>
            <h3 className="text-4xl md:text-5xl font-bold">Forge Your Skillset</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trainingMethods.map((method, i) => (
              <TrainingCard key={i} {...method} />
            ))}
          </div>
        </div>
      </section>

      {/* Events & Offers */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Side: Flyer Image */}
            <div className="relative group flex justify-center">
              <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full transition-all group-hover:bg-primary/30" />
              <img
                src="/events/offer-poster.jpg"
                alt="Fight Mechanics 6+3 Month Offer Flyer"
                className="relative rounded-2xl border border-white/10 shadow-2xl shadow-primary/10 transition-transform duration-500 group-hover:scale-[1.02] max-h-[550px] w-auto object-contain"
              />
            </div>

            {/* Right Card: Exciting Offers */}
            <div className="glass-gold p-8 md:p-12 rounded-3xl border-primary/20 flex flex-col justify-between relative overflow-hidden group h-full">
              <div className="absolute -right-16 -top-16 w-32 h-32 bg-brand-red/10 rounded-full blur-2xl group-hover:bg-brand-red/20 transition-all duration-500" />
              <div>
                <span className="text-primary font-bold uppercase tracking-widest text-xs mb-3 block">Special Offer</span>
                <h3 className="text-3xl md:text-4xl font-black uppercase mb-2 tracking-tight leading-none text-white">
                  6 + 3 Month <br />
                  <span className="text-primary">Membership</span>
                </h3>
                <p className="text-muted text-sm mb-6 uppercase tracking-wider font-bold">
                  Join 6 Months + Get 3 Months Extra Free
                </p>
                
                <div className="my-6 p-6 rounded-2xl bg-white/5 border border-white/10 text-center relative overflow-hidden">
                  <div className="absolute -inset-10 bg-brand-red/5 blur-xl" />
                  <span className="text-5xl font-black text-white tracking-tighter block mb-1">6 + 3</span>
                  <span className="text-xs uppercase tracking-widest font-black text-primary">Limited-Time Promotion</span>
                </div>
                
                <div className="space-y-4 mb-8 text-sm text-muted uppercase tracking-wide font-bold">
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    <span>Great for Self-Defence</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    <span>Build Strength & Fitness</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    <span>MMA Training for All Levels</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    <span>Mental Toughness That Lasts</span>
                  </div>
                </div>
                
                <p className="text-xs text-muted mb-8 italic text-center uppercase tracking-wider">
                  "Train Today, Defend Tomorrow."
                </p>
              </div>
              
              <a
                href="https://wa.me/6369579589"
                target="_blank"
                className="btn-primary w-full text-center inline-flex justify-center items-center gap-2"
              >
                Claim Offer Now <ArrowRight size={16} />
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* Membership Packages */}
      <section id="packages" className="py-24 bg-secondary/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          
          <div className="text-center mb-16">
            <h2 className="text-primary font-bold uppercase tracking-widest mb-4">Membership Plans</h2>
            <h3 className="text-4xl md:text-5xl font-bold uppercase tracking-tight">Choose Your path</h3>
          </div>

          {/* Registration / Welcome Kit Box */}
          <div className="max-w-4xl mx-auto mb-16 p-8 rounded-3xl glass border-primary/20 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-2 h-full bg-primary" />
            <div className="absolute -right-16 -top-16 w-32 h-32 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-all duration-500" />
            
            <div>
              <span className="bg-primary/10 text-primary text-xs px-3 py-1 rounded-full uppercase tracking-wider font-extrabold mb-3 inline-block">
                Required for New Joiners
              </span>
              <h4 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight">
                One-Time Registration: <span className="text-primary">₹999</span>
              </h4>
              <p className="text-muted text-sm mt-2 uppercase tracking-widest font-bold">
                Includes Official Gear: Hand Wraps, Mouth Guard & Groin Guard
              </p>
            </div>
            
            <a
              href="https://wa.me/6369579589"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-sm shrink-0 px-8 py-4 flex items-center gap-2 group-hover:scale-105 transition-transform"
            >
              Get Started <ArrowRight size={16} />
            </a>
          </div>

          {/* Packages Grid */}
          <div className="grid md:grid-cols-3 gap-8 items-stretch">
            
            {/* Adult Packages */}
            <div className="glass p-8 rounded-3xl border-white/10 flex flex-col justify-between relative overflow-hidden group hover:border-primary/30 transition-all duration-500">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-primary font-bold uppercase tracking-widest text-xs">Ages 13+ to Adults</span>
                  <div className="p-3 bg-primary/10 rounded-xl text-primary">
                    <Zap size={24} />
                  </div>
                </div>
                
                <h3 className="text-3xl font-black uppercase mb-6 tracking-tight text-white">
                  Adult Training
                </h3>
                
                {/* Pricing List */}
                <div className="space-y-4 mb-8">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-bold text-muted uppercase tracking-wide">3 Months</span>
                      <span className="text-xl font-black text-white">₹8,999</span>
                    </div>
                    <span className="text-xs text-muted/80 block">~ ₹3,000 / month</span>
                  </div>

                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-bold text-muted uppercase tracking-wide">6 Months</span>
                      <span className="text-xl font-black text-white">₹16,999</span>
                    </div>
                    <span className="text-xs text-muted/80 block">~ ₹2,833 / month</span>
                  </div>

                  <div className="p-4 rounded-xl bg-primary/10 border border-primary/25 relative overflow-hidden">
                    <div className="absolute right-0 top-0 bg-primary text-background font-black text-[10px] uppercase tracking-widest px-3 py-0.5 rounded-bl-lg">
                      Best Value
                    </div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-black text-primary uppercase tracking-wide">1 Year</span>
                      <span className="text-2xl font-black text-primary">₹25,000</span>
                    </div>
                    <span className="text-xs text-primary/80 block">~ ₹2,083 / month</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8 text-xs text-muted uppercase tracking-wider font-bold">
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>Access to Muay Thai, BJJ & MMA</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>Elite Coaching by Dinesh & Mani</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>Full facility & mat access</span>
                  </li>
                </ul>
              </div>

              <a
                href="https://wa.me/6369579589?text=Hi%2C%20I'm%20interested%20in%20Adult%20Training%20packages%20at%20Fight%20Mechanics"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full text-center inline-flex justify-center items-center gap-2"
              >
                Join Now <ArrowRight size={16} />
              </a>
            </div>

            {/* Kids Packages */}
            <div className="glass p-8 rounded-3xl border-white/10 flex flex-col justify-between relative overflow-hidden group hover:border-primary/30 transition-all duration-500">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-primary font-bold uppercase tracking-widest text-xs">Ages 8 to 13 Kids</span>
                  <div className="p-3 bg-primary/10 rounded-xl text-primary">
                    <Users size={24} />
                  </div>
                </div>
                
                <h3 className="text-3xl font-black uppercase mb-6 tracking-tight text-white">
                  Kids MMA
                </h3>
                
                {/* Pricing List */}
                <div className="space-y-4 mb-8">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors h-[188px] flex flex-col justify-center">
                    <span className="text-sm font-bold text-muted uppercase tracking-wide mb-1 block">Monthly Plan</span>
                    <span className="text-4xl font-black text-white mb-2">₹2,000</span>
                    <span className="text-xs text-muted/80 uppercase tracking-widest font-bold">1 Month Recurrent Access</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8 text-xs text-muted uppercase tracking-wider font-bold">
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>Self-Defense & Confidence</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>Discipline & Athletic Fitness</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>Safe & Supervised Environment</span>
                  </li>
                </ul>
              </div>

              <a
                href="https://wa.me/6369579589?text=Hi%2C%20I'm%20interested%20in%20Kids%20MMA%20packages%20at%20Fight%20Mechanics"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full text-center inline-flex justify-center items-center gap-2"
              >
                Join Now <ArrowRight size={16} />
              </a>
            </div>

            {/* Personal Training */}
            <div className="glass-gold p-8 rounded-3xl border-primary/20 flex flex-col justify-between relative overflow-hidden group hover:border-primary/40 transition-all duration-500">
              <div className="absolute -right-16 -top-16 w-32 h-32 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-all duration-500" />
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-primary font-bold uppercase tracking-widest text-xs">1-on-1 Private Coaching</span>
                  <div className="p-3 bg-primary/10 rounded-xl text-primary">
                    <Shield size={24} />
                  </div>
                </div>
                
                <h3 className="text-3xl font-black uppercase mb-6 tracking-tight text-white">
                  Personal Training
                </h3>
                
                {/* Pricing List */}
                <div className="space-y-4 mb-8">
                  <div className="p-4 rounded-xl bg-primary/10 border border-primary/25 relative overflow-hidden h-[188px] flex flex-col justify-center">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-black text-primary uppercase tracking-wide">5 Days / Week</span>
                      <span className="text-2xl font-black text-primary">₹8,500</span>
                    </div>
                    <span className="text-xs text-primary/80 block">1 Month · 20 Sessions total</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8 text-xs text-muted uppercase tracking-wider font-bold">
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>Custom workout & fight plans</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>Dedicated 1-on-1 coach focus</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>Flexible scheduling slots</span>
                  </li>
                </ul>
              </div>

              <a
                href="https://wa.me/6369579589?text=Hi%2C%20I'm%20interested%20in%20Personal%20Training%20packages%20at%20Fight%20Mechanics"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full text-center inline-flex justify-center items-center gap-2"
              >
                Inquire Now <ArrowRight size={16} />
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-16">
            <div>
              <h2 className="text-primary font-bold uppercase tracking-widest mb-4">Inside the Cage</h2>
              <h3 className="text-4xl md:text-5xl font-bold">Gallery</h3>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              '/gallery/gallery-1.jpg',
              '/gallery/gallery-2.jpg',
              '/gallery/gallery-3.jpg',
              '/gallery/gallery-4.jpg',
              '/gallery/gallery-5.jpg',
              '/gallery/gallery-6.jpg',
              '/gallery/gallery-7.jpg',
              '/gallery/gallery-8.jpg',
              '/gallery/gallery-10.jpg',
            ].map((img, i) => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden glass group cursor-pointer">
                <img
                  src={img}
                  alt={`Gallery ${i + 1}`}
                  className="w-full h-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-primary font-bold uppercase tracking-widest mb-4">Testimonials</h2>
            <h3 className="text-4xl md:text-5xl font-bold">Warrior Stories</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, i) => (
              <ReviewCard key={i} {...review} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <div className="flex items-center mb-6 cursor-pointer" onClick={() => window.location.href = '/'}>
              <img
                src="/logo.png"
                alt="Fight Mechanics Logo"
                className="h-20 w-auto"
              />
            </div>
            <p className="text-muted max-w-sm mb-8">
              The premium destination for Mixed Martial Arts, Brazilian Jiu-Jitsu, and Strength training. Engineered for the modern athlete.
            </p>
            <div className="space-y-4">
              <h5 className="font-bold uppercase tracking-widest text-xs text-white">Location</h5>
              <p className="text-muted text-sm leading-relaxed max-w-sm">
                14th St, near Sai Baba Temple,<br />
                Soumya Nagar, Medavakkam,<br />
                Chennai, Tamil Nadu 600100
              </p>
              <a 
                href="https://www.google.com/maps/search/?api=1&query=14th+St,+near+sai+baba+temple,+Soumya+Nagar,+Medavakkam,+Chennai,+Tamil+Nadu+600100"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline text-xs tracking-widest py-2.5 px-5 rounded inline-flex items-center gap-2"
              >
                <MapPin size={14} /> View on Google Maps
              </a>
            </div>
          </div>
          
          <div>
            <h5 className="font-bold uppercase tracking-widest text-sm mb-6">Contact Us</h5>
            <ul className="space-y-6 text-muted text-sm uppercase tracking-wider font-bold">
              <li>
                <span className="text-white text-xs block mb-1 font-bold">Email</span>
                <a href="mailto:fightmechanicsfc@gmail.com" className="hover:text-primary transition-colors text-xs lowercase break-all">
                  fightmechanicsfc@gmail.com
                </a>
              </li>
              <li>
                <span className="text-white text-xs block mb-1 font-bold">Phone / WhatsApp</span>
                <a href="https://wa.me/6369579589" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors text-xs">
                  +91 63695 79589
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h5 className="font-bold uppercase tracking-widest text-sm mb-6">Connect</h5>
            <ul className="space-y-4 text-muted text-sm uppercase tracking-tight">
              <li>
                <a 
                  href="https://www.instagram.com/fightmechanics_official?igsh=cHlzMnZmc29vcW8y" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-primary transition-colors"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between text-muted text-xs uppercase tracking-widest">
          <p>© 2024 Fight Mechanics Academy. All Rights Reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
