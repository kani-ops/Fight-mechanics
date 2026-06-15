import { motion } from 'framer-motion';

const TrainingCard = ({ title, description, icon: Icon, image }) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="glass overflow-hidden rounded-2xl group"
    >
      <div className="h-48 overflow-hidden relative">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60" />
        <div className="absolute bottom-4 left-4">
          <div className="w-10 h-10 bg-primary/20 backdrop-blur-md rounded-lg flex items-center justify-center border border-primary/30">
            <Icon className="text-primary w-6 h-6" />
          </div>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{title}</h3>
        <p className="text-muted text-sm leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
};

export default TrainingCard;
