import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import CollegeCard from "./CollegeCard";
import { MapPin, Sparkles } from "lucide-react";

// Mock data for demonstration
const mockColleges = [
  {
    id: "1",
    name: "Stanford University",
    location: "Stanford, CA",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=400&h=300&fit=crop",
    type: "Private",
    matchScore: 95,
    tuition: "$56,169/year",
    acceptanceRate: "4.3%",
    studentCount: "17,249",
    programs: ["Computer Science", "Engineering", "Business", "Medicine"],
    rating: 5,
    description: "A prestigious private research university known for innovation and academic excellence in Silicon Valley."
  },
  {
    id: "2",
    name: "University of California, Berkeley",
    location: "Berkeley, CA",
    image: "https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=400&h=300&fit=crop",
    type: "Public",
    matchScore: 88,
    tuition: "$14,226/year",
    acceptanceRate: "16.3%",
    studentCount: "45,057",
    programs: ["Engineering", "Computer Science", "Business", "Liberal Arts"],
    rating: 5,
    description: "Top-ranked public university with world-class research facilities and diverse academic programs."
  },
  {
    id: "3",
    name: "MIT",
    location: "Cambridge, MA",
    image: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=400&h=300&fit=crop",
    type: "Private",
    matchScore: 92,
    tuition: "$57,986/year",
    acceptanceRate: "6.7%",
    studentCount: "11,934",
    programs: ["Engineering", "Computer Science", "Physics", "Mathematics"],
    rating: 5,
    description: "Leading technology institute renowned for cutting-edge research and innovation."
  }
];

const categories = [
  {
    title: "Best Colleges Near You",
    subtitle: "Local opportunities within 50 miles",
    icon: MapPin,
    count: 12,
    color: "text-primary"
  },
  {
    title: "Top Choices in Your State",
    subtitle: "State universities and colleges",
    icon: Sparkles,
    count: 8,
    color: "text-secondary"
  },
  {
    title: "National Opportunities",
    subtitle: "Top-ranked universities nationwide",
    icon: Sparkles,
    count: 25,
    color: "text-success"
  },
  {
    title: "Global Universities",
    subtitle: "International education options",
    icon: Sparkles,
    count: 15,
    color: "text-muted-foreground"
  }
];

const RecommendationSection = () => {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Your Personalized Recommendations
          </h2>
          <p className="text-lg text-muted-foreground">
            Based on your profile and preferences, we've found these perfect matches 
            across different geographic regions.
          </p>
        </div>
        
        {/* Category Navigation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {categories.map((category, index) => (
            <div 
              key={index}
              className="p-4 bg-card rounded-lg border border-border hover:shadow-md transition-all duration-300 cursor-pointer group"
            >
              <div className="flex items-center gap-3 mb-2">
                <category.icon className={`w-5 h-5 ${category.color}`} />
                <Badge variant="secondary" className="text-xs">
                  {category.count}
                </Badge>
              </div>
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                {category.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {category.subtitle}
              </p>
            </div>
          ))}
        </div>
        
        {/* College Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {mockColleges.map((college) => (
            <CollegeCard key={college.id} college={college} />
          ))}
        </div>
        
        {/* Load More */}
        <div className="text-center">
          <Button variant="outline" size="lg">
            Load More Recommendations
          </Button>
        </div>
      </div>
    </section>
  );
};

export default RecommendationSection;