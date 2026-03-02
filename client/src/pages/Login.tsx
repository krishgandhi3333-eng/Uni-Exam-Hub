import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { api, type LoginRequest } from "@shared/routes";
import { useLogin, useUser } from "@/hooks/use-auth";
import { GraduationCap, LogIn, KeyRound, UserCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Login() {
  const [, setLocation] = useLocation();
  const { data: user, isLoading: isUserLoading } = useUser();
  const { mutate: login, isPending } = useLogin();

  // If already logged in, redirect
  useEffect(() => {
    if (!isUserLoading && user) {
      setLocation("/dashboard");
    }
  }, [user, isUserLoading, setLocation]);

  const form = useForm<LoginRequest>({
    resolver: zodResolver(api.auth.login.input),
    defaultValues: {
      enrollmentNumber: "",
      password: "",
    },
  });

  const onSubmit = (data: LoginRequest) => {
    login(data);
  };

  if (isUserLoading || user) {
    return null; // Will redirect or is checking session
  }

  return (
    <div className="min-h-screen flex w-full bg-background font-sans">
      
      {/* Left side - Decorative Image/Branding */}
      <div className="hidden lg:flex w-1/2 bg-primary flex-col justify-between relative overflow-hidden">
        {/* landing page hero scenic university campus building architecture */}
        <div className="absolute inset-0 z-0 opacity-40 mix-blend-overlay">
          <img 
            src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop" 
            alt="University Campus" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent z-0"></div>
        
        <div className="relative z-10 p-12 mt-auto">
          <div className="inline-flex p-3 rounded-2xl bg-white/10 backdrop-blur-md mb-8">
            <GraduationCap className="h-12 w-12 text-primary-foreground" />
          </div>
          <h1 className="text-5xl font-bold text-primary-foreground mb-4 font-display">
            Student Exam Portal
          </h1>
          <p className="text-primary-foreground/80 text-lg max-w-md leading-relaxed">
            Access your academic schedule, verify examination venues, and manage your academic timeline with ease.
          </p>
        </div>
      </div>

      {/* Right side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 relative">
        {/* Mobile-only subtle background pattern */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none lg:hidden flex items-center justify-center">
          <GraduationCap className="w-96 h-96" />
        </div>

        <div className="w-full max-w-md space-y-8 relative z-10">
          <div className="text-center lg:text-left mb-8">
            <div className="lg:hidden inline-flex p-3 rounded-2xl bg-primary/10 mb-6">
              <GraduationCap className="h-10 w-10 text-primary" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground font-display">
              Welcome back
            </h2>
            <p className="text-muted-foreground mt-2">
              Please enter your details to sign in.
            </p>
          </div>

          <Card className="border-none shadow-xl shadow-black/5 bg-card/50 backdrop-blur-sm p-2 sm:p-4 rounded-2xl">
            <CardHeader className="px-4 pt-4 pb-0">
              <CardTitle className="sr-only">Login Form</CardTitle>
              <CardDescription className="sr-only">Enter enrollment number and password.</CardDescription>
            </CardHeader>
            <CardContent className="p-4 sm:p-6">
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="enrollmentNumber">Enrollment Number</Label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <UserCircle className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <Input
                        id="enrollmentNumber"
                        placeholder="e.g., STU-2023-001"
                        className={`pl-10 h-12 bg-background border-border/50 focus:border-primary transition-colors ${
                          form.formState.errors.enrollmentNumber ? "border-destructive focus-visible:ring-destructive" : ""
                        }`}
                        {...form.register("enrollmentNumber")}
                      />
                    </div>
                    {form.formState.errors.enrollmentNumber && (
                      <p className="text-sm text-destructive mt-1">
                        {form.formState.errors.enrollmentNumber.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="password">Password</Label>
                    </div>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <KeyRound className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <Input
                        id="password"
                        type="password"
                        placeholder="••••••••"
                        className={`pl-10 h-12 bg-background border-border/50 focus:border-primary transition-colors ${
                          form.formState.errors.password ? "border-destructive focus-visible:ring-destructive" : ""
                        }`}
                        {...form.register("password")}
                      />
                    </div>
                    {form.formState.errors.password && (
                      <p className="text-sm text-destructive mt-1">
                        {form.formState.errors.password.message}
                      </p>
                    )}
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 text-base font-semibold shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all hover-elevate rounded-xl"
                  disabled={isPending}
                >
                  {isPending ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Signing in...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <LogIn className="h-5 w-5" />
                      Sign In
                    </span>
                  )}
                </Button>
                
              </form>
            </CardContent>
          </Card>
          
          <p className="text-center text-sm text-muted-foreground">
            Having trouble? Contact the administration office.
          </p>
        </div>
      </div>
    </div>
  );
}
