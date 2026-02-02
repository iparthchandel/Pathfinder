import { Brain, MapPin, Filter, Star, Users, Shield } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Matching",
    description: "Our advanced machine learning algorithm analyzes your profile to find colleges that perfectly match your academic goals and preferences."
  },
  {
    icon: MapPin,
    title: "Global Reach",
    description: "Discover opportunities from local community colleges to prestigious international universities across the globe."
  },
  {
    icon: Filter,
    title: "Smart Filtering",
    description: "Refine your search with intelligent filters for tuition, acceptance rates, programs, campus life, and more."
  },
  {
    icon: Star,
    title: "Personalized Rankings",
    description: "Get customized college rankings based on your unique profile and what matters most to you."
  },
  {
    icon: Users,
    title: "Student Reviews",
    description: "Access authentic reviews and insights from current students and alumni to make informed decisions."
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description: "Your personal information is protected with enterprise-grade security and privacy measures."
  }
];

const Features = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Why Choose Pathfinder College?
          </h2>
          <p className="text-lg text-muted-foreground">
            We've revolutionized college discovery with cutting-edge technology and 
            comprehensive data to help you find your perfect educational match.
          </p>
        </div>
        
        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-6 bg-card rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-border/50"
            >
              <div className="w-12 h-12 gradient-hero rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;