import { useState } from 'react';
import { Search, Filter, MoreVertical, Check, X, Shield, Users, Calendar, MessageSquare, ExternalLink } from 'lucide-react';
import Navbar from '../components/Navbar';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('bookings');
  
  const bookings = [
    { id: '1', user: 'Alex Rivera', phone: '+1 234 567 890', slot: '06:30 PM - 08:00 PM', status: 'confirmed', date: 'Oct 16, 2024' },
    { id: '2', user: 'Sarah Chen', phone: '+1 987 654 321', slot: '04:30 PM - 06:00 PM', status: 'pending', date: 'Oct 16, 2024' },
    { id: '3', user: 'Mike Tyson', phone: '+1 555 444 333', slot: '08:00 AM - 09:30 AM', status: 'cancelled', date: 'Oct 17, 2024' },
    { id: '4', user: 'Connor McGregor', phone: '+1 111 222 333', slot: '10:00 AM - 11:30 AM', status: 'confirmed', date: 'Oct 17, 2024' },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 bg-background">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 mt-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-black uppercase tracking-tight flex items-center gap-3">
              <img src="/logo.png" alt="Logo" className="h-10 w-auto" /> Command Center
            </h1>
            <p className="text-muted text-sm uppercase tracking-widest">Platform Administration</p>
          </div>
          <div className="flex gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
              <input 
                type="text" 
                placeholder="Search bookings or users..." 
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 outline-none focus:border-primary text-sm"
              />
            </div>
            <button className="glass p-3 rounded-xl hover:border-primary/50 transition-colors">
              <Filter size={20} />
            </button>
          </div>
        </div>

        {/* Admin Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Total Bookings', value: '142', icon: Calendar },
            { label: 'Pending Trials', value: '12', icon: Users },
            { label: 'Active Members', value: '380', icon: Shield },
            { label: 'New Reviews', value: '5', icon: MessageSquare },
          ].map((stat, i) => (
            <div key={i} className="glass p-6 rounded-2xl border-white/5">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] uppercase tracking-widest font-black text-muted">{stat.label}</span>
                <stat.icon size={16} className="text-primary" />
              </div>
              <div className="text-2xl font-black tracking-tight">{stat.value}</div>
            </div>
          ))}
        </div>

        {/* Content Table */}
        <div className="glass rounded-3xl border-white/5 overflow-hidden">
          <div className="flex border-b border-white/5">
            {['bookings', 'reviews', 'members', 'slots'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-4 text-xs font-black uppercase tracking-[0.2em] transition-all ${activeTab === tab ? 'bg-primary/10 text-primary border-b-2 border-primary' : 'text-muted hover:text-white'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/5 bg-white/2">
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted">User</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted">Slot Details</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted">Date</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted">Status</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {bookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-white/2 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary text-xs">
                          {booking.user.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-sm">{booking.user}</p>
                          <p className="text-xs text-muted">{booking.phone}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium">{booking.slot}</td>
                    <td className="px-6 py-4 text-sm text-muted">{booking.date}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                        booking.status === 'confirmed' ? 'bg-green-500/10 text-green-500' :
                        booking.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500' :
                        'bg-red-500/10 text-red-500'
                      }`}>
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 hover:bg-green-500/10 hover:text-green-500 rounded-lg transition-colors">
                          <Check size={16} />
                        </button>
                        <button className="p-2 hover:bg-red-500/10 hover:text-red-500 rounded-lg transition-colors">
                          <X size={16} />
                        </button>
                        <button className="p-2 hover:bg-white/10 rounded-lg transition-colors text-muted hover:text-white">
                          <MoreVertical size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="p-6 border-t border-white/5 flex justify-between items-center text-xs text-muted">
            <p className="uppercase tracking-widest font-bold">Showing 4 of 142 bookings</p>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-white/5 rounded-md hover:bg-white/10 transition-colors">Prev</button>
              <button className="px-3 py-1 bg-white/10 rounded-md text-primary font-bold">1</button>
              <button className="px-3 py-1 bg-white/5 rounded-md hover:bg-white/10 transition-colors">Next</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
