import { CalendarClock, MapPin, Hash, BookOpen } from "lucide-react";
import { type ExamResponse } from "@shared/routes";
import { format, parseISO } from "date-fns";

interface NextExamCardProps {
  exam: ExamResponse;
}

export function NextExamCard({ exam }: NextExamCardProps) {
  // Parse date safely
  const examDate = parseISO(exam.date);
  
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-primary/90 text-primary-foreground shadow-xl shadow-primary/20 p-6 sm:p-8 hover-elevate transition-all">
      {/* Decorative background element */}
      <div className="absolute -right-20 -top-20 opacity-10 pointer-events-none">
        <BookOpen className="w-64 h-64" />
      </div>
      
      <div className="relative z-10">
        <div className="inline-flex items-center rounded-full bg-white/20 px-3 py-1 text-sm font-medium backdrop-blur-sm mb-4">
          <CalendarClock className="mr-2 h-4 w-4" />
          Next Upcoming Exam
        </div>
        
        <h2 className="text-3xl sm:text-4xl font-bold font-display mb-6">
          {exam.subject}
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-8 bg-black/10 rounded-xl p-4 sm:p-6 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="bg-white/10 p-2.5 rounded-lg">
              <CalendarClock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-primary-foreground/70 text-sm font-medium">Date & Time</p>
              <p className="font-semibold text-lg">{format(examDate, "MMM d, yyyy")}</p>
              <p className="text-primary-foreground/90">{exam.time}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="bg-white/10 p-2.5 rounded-lg">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="text-primary-foreground/70 text-sm font-medium">Location</p>
              <p className="font-semibold text-lg">Room {exam.roomNumber}</p>
              <p className="text-primary-foreground/90 flex items-center gap-1">
                <Hash className="h-3 w-3" /> Seat {exam.seatNumber}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
