import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Shield,
  Brain,
  Mic,
  Database,
  Users,
  FileText,
  Heart,
  Stethoscope,
  Lock,
  Zap,
  ArrowRight,
  Play,
} from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="medical-gradient p-2 rounded-lg">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-foreground">MediCodeX</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
                Features
              </Link>
              <Link href="#demo" className="text-muted-foreground hover:text-foreground transition-colors">
                Demo
              </Link>
              <Link href="#team" className="text-muted-foreground hover:text-foreground transition-colors">
                Team
              </Link>
              <Button variant="outline" asChild>
                <Link href="/login">Login</Link>
              </Button>
              <Button className="medical-gradient text-white" asChild>
                <Link href="/demo">Try Demo</Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 medical-gradient-subtle"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-6 text-sm font-medium">
              <Zap className="h-4 w-4 mr-2" />
              {"AI + Blockchain for Smarter Healthcare Coding"}
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6 animate-slide-up">
              {"Infrastructure to Power the "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-extrabold">
                {"Future of Healthcare"}
              </span>
            </h1>
            <p className="text-xl text-muted-foreground text-balance mb-8 leading-relaxed animate-slide-up">
              {
                "Seamlessly map NAMASTE ↔ ICD-11 codes, streamline claims, and maintain patient-owned records with accuracy and security."
              }
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
              <Button size="lg" className="medical-gradient text-white hover:opacity-90 transition-opacity" asChild>
                <Link href="/demo">
                  <Play className="h-5 w-5 mr-2" />
                  Try Demo
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/login">
                  Login
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits Section */}
      <section className="py-16 bg-medical-grey/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">{"Key Benefits"}</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="text-center pb-4">
                <div className="medical-gradient p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Brain className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl">Accurate Coding</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-base leading-relaxed">
                  {
                    "Automatically map NAMASTE ↔ ICD-11 from free-text symptoms with near-perfect accuracy. Default demo entries included for testing mapping functionality."
                  }
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="text-center pb-4">
                <div className="bg-accent p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl">Secure Patient Records</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-base leading-relaxed">
                  {"Medical records are tamper-proof, verifiable, and audit-ready."}
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="text-center pb-4">
                <div className="medical-gradient p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <FileText className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl">Streamlined Insurance Processing</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-base leading-relaxed">
                  {
                    "Automatically tag and validate claims for faster, error-free approvals. Demo claim entries show the workflow."
                  }
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="text-center pb-4">
                <div className="bg-accent p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Stethoscope className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl">Comprehensive Healthcare Platform</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-base leading-relaxed">
                  {"All-in-one solution for modern healthcare coding, record management, and compliance."}
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Features Section */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">{"Core Features"}</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Database,
                title: "Dual-Code Mapping",
                description: "Seamless NAMASTE ↔ ICD-11 conversion with demo data",
              },
              {
                icon: Brain,
                title: "Predictive Coding Engine",
                description:
                  "Intelligent suggestions from clinical descriptions; default examples pre-filled to show functionality",
              },
              {
                icon: Mic,
                title: "Voice-Driven Input",
                description: "Multi-language voice recognition for efficient data entry; simulate dictation in demo",
              },
              {
                icon: Shield,
                title: "Audit Trail",
                description: "Verifiable transaction history; demo entries simulate confirmations",
              },
              {
                icon: Zap,
                title: "Plug & Play EMR Integration",
                description: "Works with existing hospital systems",
              },
              {
                icon: Lock,
                title: "Patient Data Control",
                description: "Access and permissions managed via ABHA ID",
              },
              {
                icon: Stethoscope,
                title: "Medical-Grade Security",
                description: "Fully compliant with HIPAA, NDHM, GDPR",
              },
              {
                icon: Users,
                title: "Interactive Demo Feature",
                description:
                  "Users can try default mapping: enter sample NAMASTE codes or symptoms → see suggested ICD-11 codes",
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className="border-0 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <CardHeader className="pb-4">
                  <div className="medical-gradient p-2 rounded-lg w-12 h-12 flex items-center justify-center mb-3">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="leading-relaxed">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="team" className="py-20 bg-medical-grey/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">{"Meet the Team Behind MediCodeX"}</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { name: "Abinaya S" },
              { name: "Megavarshini N" },
              { name: "Nakulan R" },
              { name: "Anirudha S" },
              { name: "Bhuvanesh B. V" },
              { name: "Kaviarasan M" },
            ].map((member, index) => (
              <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="text-center">
                  <div className="medical-gradient p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-10 w-10 text-white" />
                  </div>
                  <CardTitle className="text-lg">{member.name}</CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="demo" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-balance mb-6">{"Get Started"}</h2>
            <p className="text-xl text-muted-foreground text-balance mb-8">
              {
                "Join thousands of healthcare professionals already using MediCodeX for accurate, secure, and efficient medical coding."
              }
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="medical-gradient text-white hover:opacity-90 transition-opacity" asChild>
                <Link href="/demo">
                  <Play className="h-5 w-5 mr-2" />
                  Start Free Demo
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/demo">
                  Try Demo
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="medical-gradient p-2 rounded-lg">
                  <Heart className="h-6 w-6 text-white" />
                </div>
                <span className="text-xl font-bold">MediCodeX</span>
              </div>
              <p className="text-muted-foreground mb-4 max-w-md">
                {"Empowering healthcare with AI-driven coding solutions and blockchain security for a better tomorrow."}
              </p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Email: contact@medicodex.com</p>
                <p>Phone: +91 (555) 123-4567</p>
                <p>Address: 123 Healthcare Blvd, Medical District</p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/demo" className="hover:text-foreground transition-colors">
                    Demo
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="hover:text-foreground transition-colors">
                    Login
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="hover:text-foreground transition-colors">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/docs" className="hover:text-foreground transition-colors">
                    Documentation
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/help" className="hover:text-foreground transition-colors">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-foreground transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-foreground transition-colors">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-foreground transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 MediCodeX. All rights reserved. Built with precision for healthcare professionals.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
