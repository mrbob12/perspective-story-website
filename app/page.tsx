import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Portfolio, { PortfolioItem } from "./components/Portfolio";
import Services from "./components/Services";
import ProcessFAQ from "./components/ProcessFAQ";
import Testimonials from "./components/Testimonials";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import { createClient as createSupabaseJsClient } from "@supabase/supabase-js";

async function getPortfolioItems(): Promise<PortfolioItem[] | undefined> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return undefined;
  }

  try {
    const supabase = createSupabaseJsClient(supabaseUrl, supabaseKey, {
      auth: { persistSession: false },
    });

    // Timeout after 400ms to guarantee instant page response
    const fetchPromise = supabase
      .from("portfolio_items")
      .select("*")
      .order("created_at", { ascending: false });

    const timeoutPromise = new Promise<{ data: null; error: Error }>((resolve) =>
      setTimeout(() => resolve({ data: null, error: new Error("Supabase fetch timeout") }), 400)
    );

    const result = await Promise.race([fetchPromise, timeoutPromise]);

    if (result.error || !result.data) {
      return undefined;
    }

    return (result.data as PortfolioItem[]) || undefined;
  } catch {
    return undefined;
  }
}

export default async function Home() {
  const items = await getPortfolioItems();

  return (
    <main className="min-h-screen bg-matte-black selection:bg-champagne selection:text-matte-black">
      <Navbar />
      <Hero />
      <About />
      <Portfolio items={items} />
      <Services />
      <ProcessFAQ />
      <Testimonials />
      <ContactForm />
      <Footer />
    </main>
  );
}
