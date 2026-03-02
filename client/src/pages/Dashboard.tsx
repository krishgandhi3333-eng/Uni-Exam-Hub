import { useUser } from "@/hooks/use-auth";
import { useExams } from "@/hooks/use-exams";
import { Layout } from "@/components/Layout";
import { NextExamCard } from "@/components/NextExamCard";
import { ExamCard } from "@/components/ExamCard";
import { useLocation } from "wouter";
import { useEffect, useMemo } from "react";
import { format } from "date-fns";
import { CalendarDays, Loader2 } from "lucide-react";

export default function Dashboard() {
  const { data: user, isLoading: isUserLoading } = useUser();
  const { data: exams, isLoading: isExamsLoading, error } = useExams();
  const [, setLocation] = useLocation();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isUserLoading && !user) {
      setLocation("/");
    }
  }, [user, isUserLoading, setLocation]);

  // Compute upcoming exams
  const { nextExam, upcomingExams } = useMemo(() => {
    if (!exams || exams.length === 0) {
      return { nextExam: null, upcomingExams: [] };
    }

    // Get today's date strictly as YYYY-MM-DD string for comparison
    const todayStr = format(new Date(), "yyyy-MM-dd");

    // Filter exams that are today or in the future
    const futureExams = exams
      .filter((exam) => exam.date >= todayStr)
      .sort((a, b) => a.date.localeCompare(b.date));

    if (futureExams.length === 0) {
      return { nextExam: null, upcomingExams: [] };
    }

    return {
      nextExam: futureExams[0],
      upcomingExams: futureExams.slice(1),
    };
  }, [exams]);

  if (isUserLoading || isExamsLoading) {
    return (
      <Layout>
        <div className="flex-1 flex flex-col items-center justify-center p-8">
          <Loader2 className="h-10 w-10 text-primary animate-spin mb-4" />
          <p className="text-muted-foreground animate-pulse">Loading dashboard...</p>
        </div>
      </Layout>
    );
  }

  if (!user) return null; // Will redirect via useEffect

  return (
    <Layout>
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Welcome Section */}
        <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">
              Welcome back, {user.name.split(" ")[0]}
            </h2>
            <p className="text-muted-foreground mt-2 text-lg">
              Here's your academic schedule overview.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2.5 rounded-xl font-medium shadow-sm">
            <CalendarDays className="h-5 w-5" />
            {format(new Date(), "EEEE, MMMM do, yyyy")}
          </div>
        </section>

        {/* Error state */}
        {error && (
          <div className="bg-destructive/10 border border-destructive/20 text-destructive px-6 py-4 rounded-xl">
            <p className="font-semibold">Failed to load exams.</p>
            <p className="text-sm opacity-90 mt-1">Please try refreshing the page.</p>
          </div>
        )}

        {/* Content Area */}
        {!error && (
          <div className="space-y-12">
            
            {/* NEXT EXAM Section */}
            {nextExam ? (
              <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <NextExamCard exam={nextExam} />
              </section>
            ) : (
              <section className="bg-card border-2 border-dashed border-border rounded-2xl p-12 text-center flex flex-col items-center justify-center animate-in fade-in duration-500">
                <div className="bg-primary/5 p-4 rounded-full mb-4">
                  <CalendarDays className="h-12 w-12 text-primary/60" />
                </div>
                <h3 className="text-2xl font-display font-bold text-foreground mb-2">
                  No Upcoming Exams
                </h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  You don't have any upcoming exams scheduled at the moment. Enjoy your free time or use it to prepare for the future!
                </p>
              </section>
            )}

            {/* OTHER UPCOMING EXAMS Section */}
            {upcomingExams.length > 0 && (
              <section className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150 fill-mode-both">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-display font-bold text-foreground flex items-center gap-2">
                    Further Ahead
                    <span className="bg-muted text-muted-foreground text-sm py-0.5 px-2.5 rounded-full font-sans font-medium">
                      {upcomingExams.length}
                    </span>
                  </h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {upcomingExams.map((exam) => (
                    <ExamCard key={exam.id} exam={exam} />
                  ))}
                </div>
              </section>
            )}

          </div>
        )}
      </div>
    </Layout>
  );
}
