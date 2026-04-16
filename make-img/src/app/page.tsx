import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background relative">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <div className="max-w-2xl mx-auto text-center px-4">
        <div className="mb-6">
          <span className="text-4xl font-bold text-primary">rubl</span>
          <span className="text-4xl font-light text-foreground"> studio</span>
        </div>
        <h1 className="text-5xl font-bold tracking-tight text-foreground mb-6">
          AI Image Generation
        </h1>
        <p className="text-xl text-muted-foreground mb-8">
          Create stunning images with AI-powered templates. Upload your images,
          choose a template, and let AI do the rest.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/register">
            <Button size="lg">Get Started</Button>
          </Link>
          <Link href="/login">
            <Button variant="outline" size="lg">
              Sign In
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
