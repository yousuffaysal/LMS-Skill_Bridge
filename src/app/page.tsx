import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import TrustedBy from "@/components/sections/TrustedBy";
import WhySkillBridge from "@/components/sections/WhySkillBridge";
import Pricing from "@/components/sections/Pricing";
import FAQ from "@/components/sections/FAQ";
import Newsletter from "@/components/sections/Newsletter";
import StatsBar from "@/components/sections/StatsBar";
import HowItWorks from "@/components/sections/HowItWorks";
import Testimonials from "@/components/sections/Testimonials";
import CTABanner from "@/components/sections/CTABanner";
import { Button } from "@/components/ui/button";
import { Star, ArrowRight, GraduationCap } from "lucide-react";
import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { TutorProfile, Review } from "@/types";
import { getCategories } from "@/lib/actions/category.actions";
import { CategoriesCarousel } from "@/components/categories/CategoriesCarousel";
import { SectionHeader } from "@/components/ui/section-header";

async function getTopTutors(): Promise<TutorProfile[]> {
  try {
    const res = await fetch(`https://skillbridge-server-nu.vercel.app/api/tutors?limit=3`, {
      next: { revalidate: 60 }
    });
    if (!res.ok) return [];
    const json = await res.json();
    return json.data || [];
  } catch (err) {
    console.error("Failed to fetch top tutors", err);
    return [];
  }
}

async function getTutorReviews(tutorId: string): Promise<Review[]> {
  try {
    const res = await fetch(`https://skillbridge-server-nu.vercel.app/api/reviews/${tutorId}`, {
      next: { revalidate: 60 }
    });
    if (!res.ok) return [];
    const json = await res.json();
    return json.data || [];
  } catch (err) {
    console.error(`Failed to fetch reviews for tutor ${tutorId}`, err);
    return [];
  }
}

export default async function Home() {
  const [topTutors, categories] = await Promise.all([
    getTopTutors(),
    getCategories()
  ]);

  let actualReviews: Review[] = [];
  if (topTutors.length > 0) {
    const reviewsPromises = topTutors.map((t) => getTutorReviews(t.userId));
    const reviewsArrays = await Promise.all(reviewsPromises);
    actualReviews = reviewsArrays.flat().slice(0, 3);
  }

  return (
    <div className="flex min-h-screen flex-col selection:bg-primary/30 selection:text-primary">
      <Navbar />

      <main className="flex-1 relative overflow-hidden">
        <Hero />
        <TrustedBy />
        <StatsBar />
        <WhySkillBridge />

        {/* ─────────────────────────── CATEGORIES ────────────────────── */}
        <section className="py-24 bg-background relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-64 bg-accent/5 blur-[120px] rounded-full pointer-events-none" />
          <div className="container mx-auto px-4 relative z-10">
            <SectionHeader
              label="Browse by Subject"
              title={<>Explore <span className="gradient-text">Top Categories</span></>}
              subtitle="From academic studies to professional skills — we have world-class tutors across every field."
            />

            <div className="mt-12">
              <CategoriesCarousel categories={categories} />
            </div>

            <div className="text-center mt-12">
              <Button variant="outline" asChild className="rounded-full px-8 glass-card hover:bg-white/5 border-white/10 h-12">
                <Link href={ROUTES.CATEGORIES}>View All Categories</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* ─────────────────────────── FEATURED TUTORS ───────────────── */}
        <section className="py-24 bg-card border-y border-border/50 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[150px] rounded-full pointer-events-none" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-end mb-14">
              <div className="text-left">
                <SectionHeader
                  centered={false}
                  label="Top Educators"
                  title={<>Featured <span className="gradient-text">Tutors</span></>}
                  subtitle="Learn from the highest-rated educators on our platform."
                  className="mb-0"
                />
              </div>
              <Button variant="ghost" className="mt-6 md:mt-0 rounded-full hover:bg-primary/10 hover:text-primary transition-colors group" asChild>
                <Link href={ROUTES.TUTORS}>See all tutors <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" /></Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {topTutors.map((tutor) => (
                <div
                  key={tutor.id}
                  className="group rounded-2xl glass-card overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(45,212,191,0.15)] hover:border-primary/30 flex flex-col h-full"
                >
                  {/* Gradient header stripe */}
                  <div className="h-1.5 w-full bg-gradient-to-r from-primary to-accent" />
                  
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          <Avatar className="h-14 w-14 ring-2 ring-primary/20 shadow-lg group-hover:ring-primary/50 transition-colors">
                            <AvatarImage src={tutor.user?.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(tutor.user?.name || "Tutor")}&background=0ea5e9&color=fff`} alt={tutor.user?.name || "Tutor"} />
                            <AvatarFallback className="gradient-btn text-white font-bold font-display">{tutor.user?.name?.[0] || "T"}</AvatarFallback>
                          </Avatar>
                          <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-emerald-500 rounded-full border-2 border-card shadow-sm" />
                        </div>
                        <div>
                          <h3 className="font-bold font-display text-lg tracking-tight group-hover:text-primary transition-colors">{tutor.user?.name || "Expert Tutor"}</h3>
                          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{tutor.categories?.[0]?.name || "Specialist"}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 bg-amber-500/10 border border-amber-500/20 rounded-full px-2.5 py-1 backdrop-blur-sm">
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                        <span className="text-xs font-bold text-amber-500">
                          {tutor.rating?.toFixed(1) || "New"}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-foreground/80 line-clamp-3 mb-6 flex-1 leading-relaxed">
                      {tutor.bio || "Passionate educator ready to share knowledge and help you achieve your learning goals."}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {tutor.categories?.slice(0, 3).map((cat) => (
                        <span
                          key={cat.id}
                          className="text-xs bg-primary/10 text-primary border border-primary/20 rounded-full px-3 py-1 font-bold tracking-wide"
                        >
                          {cat.name}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-5 border-t border-white/5">
                      <div>
                        <span className="text-2xl font-display font-bold text-foreground">${tutor.hourlyRate || 0}</span>
                        <span className="text-xs font-medium text-muted-foreground ml-1">/ hr</span>
                      </div>
                      <Button size="sm" className="rounded-full gradient-btn border-0 shadow-lg shadow-primary/20 hover:shadow-primary/40 px-5 font-semibold transition-all duration-300" asChild>
                        <Link href={`${ROUTES.TUTORS}/${tutor.userId || tutor.user?.id}`}>Book Session</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
              {topTutors.length === 0 && (
                <div className="col-span-1 md:col-span-3 text-center py-20 text-muted-foreground glass-card rounded-3xl border-dashed">
                  <div className="w-16 h-16 rounded-2xl bg-muted/50 flex items-center justify-center mx-auto mb-4">
                    <GraduationCap className="h-8 w-8 text-muted-foreground/50" />
                  </div>
                  <h3 className="text-xl font-display font-bold mb-2">No tutors found</h3>
                  <p>Be the first to join as a tutor on SkillBridge!</p>
                </div>
              )}
            </div>
          </div>
        </section>

        <Pricing />
        <HowItWorks />
        <Testimonials reviews={actualReviews} />
        <FAQ />
        <Newsletter />
        <CTABanner />

      </main>

      <Footer />
    </div>
  );
}
