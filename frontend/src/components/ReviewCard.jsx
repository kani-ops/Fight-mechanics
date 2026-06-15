import { Star } from 'lucide-react';

const ReviewCard = ({ name, role, review, rating }) => {
  return (
    <div className="glass p-8 rounded-2xl relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-12 -mt-12 transition-transform group-hover:scale-150" />
      
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            size={16} 
            className={i < rating ? "fill-primary text-primary" : "text-white/20"} 
          />
        ))}
      </div>

      <p className="text-white/80 italic mb-6 relative z-10">"{review}"</p>
      
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-accent" />
        <div>
          <h4 className="font-bold text-sm">{name}</h4>
          <p className="text-primary text-xs uppercase tracking-widest">{role}</p>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
