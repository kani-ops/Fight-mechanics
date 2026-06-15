import { motion } from 'framer-motion';
import { Shield, Target, Users, Zap, ArrowRight, Play, Upload, Calendar, Clock } from 'lucide-react';
import Navbar from '../components/Navbar';
import TrainingCard from '../components/TrainingCard';
import ReviewCard from '../components/ReviewCard';
import WhatsAppFAB from '../components/WhatsAppFAB';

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
            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              <button className="btn-primary flex items-center gap-2 group px-10 py-4 text-lg">
                Book Free Trial <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="flex items-center gap-2 font-bold uppercase tracking-widest text-sm hover:text-primary transition-colors">
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center">
                  <Play fill="white" size={14} />
                </div>
                Watch Trailer
              </button>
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

      {/* Upcoming Events */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-primary font-bold uppercase tracking-widest mb-4">Featured Event</h2>
              <h3 className="text-4xl md:text-5xl font-bold mb-8">Master the Art: <br /><span className="text-primary tracking-tighter uppercase font-black">Beginner Technical Camp</span></h3>
              <p className="text-muted text-lg mb-10 leading-relaxed">
                Join our intensive technical camp designed for practitioners looking to elevate their Precision, Timing, and Fight IQ. Perfect for beginners and advanced students alike.
              </p>

              <div className="space-y-6 mb-10">
                {[
                  { label: 'Date', value: 'Every Saturday', icon: Calendar },
                  { label: 'Timing', value: '06:00 PM - 08:30 PM', icon: Clock },
                  { label: 'Level', value: 'Beginner to Advanced', icon: Shield },
                  { label: 'Focus', value: 'Precision • Timing • Fight IQ', icon: Target },
                ].map((detail, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
                      <detail.icon className="text-primary w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest font-black text-muted leading-tight">{detail.label}</p>
                      <p className="font-bold text-white uppercase tracking-tight">{detail.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <a
                href="https://wa.me/6369579589"
                target="_blank"
                className="btn-primary inline-flex items-center gap-2 px-10"
              >
                DM to Book Your Spot <ArrowRight size={18} />
              </a>
            </div>

            <div className="lg:w-1/2 relative group">
              <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full transition-all group-hover:bg-primary/30" />
              <img
                src="/events/camp-poster.jpg"
                alt="Muay Thai Technical Camp Poster"
                className="relative rounded-2xl border border-white/10 shadow-2xl shadow-primary/10 transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-primary font-bold uppercase tracking-widest mb-4">Inside the Cage</h2>
              <h3 className="text-4xl md:text-5xl font-bold">Gallery</h3>
            </div>
            <button className="btn-outline flex items-center gap-2">
              <Upload size={18} /> Upload Story
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              '/gallery/gallery-1.jpg',
              '/gallery/gallery-2.jpg',
              '/gallery/gallery-3.jpg',
              '/gallery/gallery-4.jpg',
              '/gallery/gallery-5.jpg',
              'https://images.unsplash.com/photo-1599058917232-d750c1859d7c?auto=format&fit=crop&q=80&w=800',
              'https://images.unsplash.com/photo-1517438322307-e67111335449?auto=format&fit=crop&q=80&w=800',
              'https://images.unsplash.com/photo-1549476464-37392f717551?auto=format&fit=crop&q=80&w=800'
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

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {reviews.map((review, i) => (
              <ReviewCard key={i} {...review} />
            ))}
          </div>

          <div className="glass max-w-2xl mx-auto p-10 rounded-2xl border-primary/20">
            <h4 className="text-2xl font-bold mb-6 text-center">Share Your Experience</h4>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Your Name" className="bg-white/5 border border-white/10 rounded-lg p-3 outline-none focus:border-primary transition-colors" />
                <input type="text" placeholder="Your Role" className="bg-white/5 border border-white/10 rounded-lg p-3 outline-none focus:border-primary transition-colors" />
              </div>
              <textarea placeholder="Your Message" rows={4} className="w-full bg-white/5 border border-white/10 rounded-lg p-3 outline-none focus:border-primary transition-colors"></textarea>
              <button className="btn-primary w-full">Submit Review</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <div className="flex items-center mb-6" onClick={() => window.location.href = '/'}>
              <img
                src="/logo.png"
                alt="Fight Mechanics Logo"
                className="h-20 w-auto"
              />
            </div>
            <p className="text-muted max-w-sm mb-8">
              The premium destination for Mixed Martial Arts, Brazilian Jiu-Jitsu, and Strength training. Engineered for the modern athlete.
            </p>
          </div>
          <div>
            <h5 className="font-bold uppercase tracking-widest text-sm mb-6">Explore</h5>
            <ul className="space-y-4 text-muted text-sm uppercase tracking-tight">
              <li><a href="#" className="hover:text-primary transition-colors">Training</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Memberships</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Team</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold uppercase tracking-widest text-sm mb-6">Connect</h5>
            <ul className="space-y-4 text-muted text-sm uppercase tracking-tight">
              <li><a href="#" className="hover:text-primary transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">YouTube</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Facebook</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Twitter</a></li>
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

      <WhatsAppFAB />
    </div>
  );
};

export default LandingPage;
