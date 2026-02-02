import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Users, DollarSign, Star, ExternalLink } from "lucide-react";

interface CollegeCardProps {
  college: {
    id: string;
    name: string;
    location: string;
    image: string;
    type: string;
    matchScore: number;
    tuition: string;
    acceptanceRate: string;
    studentCount: string;
    programs: string[];
    rating: number;
    description: string;
  };
}

const CollegeCard = ({ college }: CollegeCardProps) => {
  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return "bg-success text-success-foreground";
    if (score >= 75) return "bg-secondary text-secondary-foreground";
    return "bg-muted text-muted-foreground";
  };

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={college.image} 
          alt={college.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3">
          <Badge className={`${getMatchScoreColor(college.matchScore)} font-semibold`}>
            {college.matchScore}% Match
          </Badge>
        </div>
        <div className="absolute top-3 left-3">
          <Badge variant="secondary" className="bg-white/90 text-foreground">
            {college.type}
          </Badge>
        </div>
      </div>
      
      <CardHeader className="pb-3">
        <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
          {college.name}
        </CardTitle>
        <div className="flex items-center gap-1 text-muted-foreground">
          <MapPin className="w-4 h-4" />
          <span className="text-sm">{college.location}</span>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star 
                key={star} 
                className={`w-4 h-4 ${star <= college.rating ? 'text-secondary fill-current' : 'text-muted'}`} 
              />
            ))}
          </div>
          <span className="text-sm text-muted-foreground">({college.rating}/5)</span>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-muted-foreground" />
            <span className="text-muted-foreground">{college.tuition}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-muted-foreground" />
            <span className="text-muted-foreground">{college.studentCount}</span>
          </div>
        </div>
        
        {/* Acceptance Rate */}
        <div className="text-sm">
          <span className="text-muted-foreground">Acceptance Rate: </span>
          <span className="font-medium text-foreground">{college.acceptanceRate}</span>
        </div>
        
        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-2">
          {college.description}
        </p>
        
        {/* Programs */}
        <div className="flex flex-wrap gap-1">
          {college.programs.slice(0, 3).map((program, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {program}
            </Badge>
          ))}
          {college.programs.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{college.programs.length - 3} more
            </Badge>
          )}
        </div>
      </CardContent>
      
      <CardFooter className="pt-0">
        <Button className="w-full" variant="default">
          View Details
          <ExternalLink className="w-4 h-4 ml-2" />
        </Button>
      </CardFooter>
    </Card>
  );
};

export default CollegeCard;