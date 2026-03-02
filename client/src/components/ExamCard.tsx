import { Calendar, Clock, MapPin, Hash, BookOpen } from "lucide-react";
import { type ExamResponse } from "@shared/routes";
import { format, parseISO } from "date-fns";

interface ExamCardProps {
  exam: ExamResponse;
}

export function ExamCard({ exam }: ExamCardProps) {
  const examDate = parseISO(exam.date);

  return (
    <div className="bg-card rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow p-5 flex flex-col h-full hover-elevate">
      <div className="flex items-start gap-4 mb-4">
        <div className="bg-secondary/10 text-secondary p-3 rounded-xl">
          <BookOpen className="h-6 w-6" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-bold text-lg text-foreground truncate" title={exam.subject}>
            {exam.subject}
          </h3>
          <p className="text-sm text-muted-foreground flex items-center gap-1.5 mt-1">
            <Calendar className="h-3.5 w-3.5" />
            {format(examDate, "MMM do, yyyy")}
          </p>
        </div>
      </div>

      <div className="mt-auto space-y-3 pt-4 border-t border-border/50">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center text-muted-foreground gap-1.5">
            <Clock className="h-4 w-4 text-foreground/50" />
            <span>Time</span>
          </div>
          <span className="font-medium text-foreground">{exam.time}</span>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center text-muted-foreground gap-1.5">
            <MapPin className="h-4 w-4 text-foreground/50" />
            <span>Room</span>
          </div>
          <span className="font-medium text-foreground">{exam.roomNumber}</span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center text-muted-foreground gap-1.5">
            <Hash className="h-4 w-4 text-foreground/50" />
            <span>Seat</span>
          </div>
          <span className="font-medium text-foreground">{exam.seatNumber}</span>
        </div>
      </div>
    </div>
  );
}
