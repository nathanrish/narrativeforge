import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const styles = [
  {
    name: "The New Yorker",
    description: "Literary storytelling with cultural depth and narrative elegance",
    traits: ["Immersive scenes", "Cultural commentary", "Subtle wit"],
  },
  {
    name: "The New York Times",
    description: "Authoritative reporting with clear thesis and analytical depth",
    traits: ["Evidence-driven", "Expert sourcing", "Clear structure"],
  },
  {
    name: "Los Angeles Times",
    description: "Human-centered narratives with regional context",
    traits: ["Character profiles", "Community voices", "Investigative depth"],
  },
  {
    name: "The Boston Globe",
    description: "Community-focused journalism with policy analysis",
    traits: ["Civic-minded", "Policy + human stories", "Accountability"],
  },
];

const features = [
  {
    title: "Multi-Step Generation",
    description: "Articles are crafted through outline creation, narrative expansion, and editorial polish for maximum coherence.",
  },
  {
    title: "Style Profiles",
    description: "Each publication voice is defined by detailed characteristics including narrative depth, pacing, and tone.",
  },
  {
    title: "Rich Editor",
    description: "Edit and refine your articles with a full-featured editor. Regenerate sections or adjust tone as needed.",
  },
  {
    title: "Export Options",
    description: "Download your articles as Markdown, DOCX, or PDF. Copy to clipboard with a single click.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
              NarrativeForge
            </span>
          </div>
          <nav className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/register">
              <Button>Get Started</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
          Write Like the
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {" "}Masters
          </span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          Generate long-form articles in the distinctive voices of major publishers. 
          From The New Yorker&apos;s literary elegance to the NYT&apos;s analytical precision.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link href="/register">
            <Button size="lg" className="text-lg px-8">
              Start Writing
            </Button>
          </Link>
          <Link href="#styles">
            <Button size="lg" variant="outline" className="text-lg px-8">
              Explore Styles
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Styles Section */}
      <section id="styles" className="container mx-auto px-4 py-16 scroll-mt-20">
        <h2 className="text-3xl font-bold text-center mb-4">Writing Styles</h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Each style captures the unique voice and editorial approach of renowned publications, 
          from narrative structure to tone and pacing.
        </p>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {styles.map((style, index) => (
            <Card key={index} className="border-gray-200 hover:border-gray-300 transition-colors">
              <CardHeader>
                <CardTitle>{style.name}</CardTitle>
                <CardDescription>{style.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {style.traits.map((trait, traitIndex) => (
                    <span
                      key={traitIndex}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Writing?</h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Join writers, journalists, and content creators who use NarrativeForge 
            to craft compelling long-form articles.
          </p>
          <Link href="/register">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              Create Your First Article
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-gray-600">
              2024 NarrativeForge. For creative and entertainment purposes.
            </div>
            <div className="flex items-center gap-6 text-gray-600">
              <Link href="#" className="hover:text-gray-900">About</Link>
              <Link href="#" className="hover:text-gray-900">Privacy</Link>
              <Link href="#" className="hover:text-gray-900">Terms</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
