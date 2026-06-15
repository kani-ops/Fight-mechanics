import { motion } from 'framer-motion';
import { LayoutDashboard, Calendar, CreditCard, MessageSquare, LogOut, ChevronRight, TrendingUp, Clock, User } from 'lucide-react';
import Navbar from '../components/Navbar';

const Dashboard = () => {
  const stats = [
    { label: 'Attended Classes', value: '24', icon: TrendingUp, color: 'text-green-500' },
    { label: 'Next Session', value: 'Today, 06:30 PM', icon: Clock, color: 'text-primary' },
    { label: 'Membership', value: 'Elite (Active)', icon: CreditCard, color: 'text-blue-500' },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 bg-background">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 mt-8 flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <div className="lg:w-64 space-y-2">
          {[
            { name: 'Overview', icon: LayoutDashboard, active: true },
            { name: 'My Bookings', icon: Calendar },
            { name: 'Membership', icon: CreditCard },
            { name: 'Messages', icon: MessageSquare },
          ].map((item) => (
            <button 
              key={item.name}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${item.active ? 'bg-primary text-background font-bold' : 'text-muted hover:bg-white/5'}`}
            >
              <item.icon size={20} />
              <span className="text-sm uppercase tracking-widest">{item.name}</span>
            </button>
          ))}
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-500/10 transition-all mt-10">
            <LogOut size={20} />
            <span className="text-sm uppercase tracking-widest">Logout</span>
          </button>
        </div>

        {/* Main Content */}
        <div className="flex-1 space-y-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-black uppercase tracking-tight">Warrior Dashboard</h1>
              <p className="text-muted text-sm uppercase tracking-widest">Welcome back, Alex</p>
            </div>
            <button className="btn-primary flex items-center gap-2">
              Book New Slot <ChevronRight size={18} />
            </button>
          </div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {stats.map((stat, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -5 }}
                className="glass p-6 rounded-2xl border-white/5"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className={`p-3 rounded-xl bg-white/5 ${stat.color}`}>
                    <stat.icon size={24} />
                  </div>
                  <span className="text-xs uppercase tracking-[0.2em] font-bold text-muted">{stat.label}</span>
                </div>
                <div className="text-2xl font-black uppercase">{stat.value}</div>
              </motion.div>
            ))}
          </div>

          {/* Upcoming Class & Notes */}
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="glass-gold p-8 rounded-3xl border-primary/20">
              <h3 className="text-xl font-bold uppercase mb-6 flex items-center gap-3">
                <Calendar className="text-primary" /> Upcoming Training
              </h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-background/50 rounded-2xl border border-white/5">
                  <div>
                    <p className="text-xs text-primary font-bold uppercase mb-1">Muay Thai Advanced</p>
                    <p className="font-bold">Coach Marcus</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">06:30 PM</p>
                    <p className="text-xs text-muted font-bold uppercase">Mat Area A</p>
                  </div>
                </div>
                <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10">
                  <p className="text-xs uppercase tracking-widest font-bold text-primary mb-2">Trainer's Note</p>
                  <p className="text-sm italic text-white/80 leading-relaxed">
                    "Work on the pivot during your roundhouse kicks. Focus on keeping the hands up during the rotation. Great progress on the clinch work last week!"
                  </p>
                </div>
              </div>
            </div>

            <div className="glass p-8 rounded-3xl border-white/5">
              <h3 className="text-xl font-bold uppercase mb-6 flex items-center gap-3">
                <LayoutDashboard className="text-primary" /> Performance History
              </h3>
              <div className="space-y-4">
                {[
                  { date: '12 Apr', activity: 'BJJ Fundamentals', duration: '90m' },
                  { date: '10 Apr', activity: 'MMA Sparring', duration: '120m' },
                  { date: '08 Apr', activity: 'Strength Protocol', duration: '60m' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-4 border-b border-white/5 last:border-0">
                    <div className="flex items-center gap-4">
                      <div className="text-center w-12 py-1 bg-white/5 rounded-lg">
                        <p className="text-[10px] font-bold uppercase text-muted leading-tight">{item.date.split(' ')[1]}</p>
                        <p className="font-bold text-sm leading-tight">{item.date.split(' ')[0]}</p>
                      </div>
                      <p className="font-bold text-sm uppercase">{item.activity}</p>
                    </div>
                    <span className="text-xs font-bold text-primary">{item.duration}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
