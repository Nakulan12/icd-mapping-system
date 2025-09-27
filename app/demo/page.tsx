"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Heart, ArrowLeft, Play, Stethoscope, Building2, FileText, User, CheckCircle } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

const demoRoles = [
  {
    id: "doctor",
    icon: Stethoscope,
    title: "Doctor Demo",
    description: "Experience AI-powered NAMASTE ↔ ICD-11 mapping",
    features: ["Voice input coding", "Real-time AI suggestions", "Blockchain verification"],
    path: "/dashboard/doctor",
  },
  {
    id: "hospital",
    icon: Building2,
    title: "Hospital Admin Demo",
    description: "Manage batch processing and compliance reporting",
    features: ["Bulk CSV upload", "Compliance reports", "API integration"],
    path: "/dashboard/hospital",
  },
  {
    id: "insurance",
    icon: FileText,
    title: "Insurance Demo",
    description: "Review automated claims and smart contracts",
    features: ["Claims overview", "Smart contract logs", "Automated validation"],
    path: "/dashboard/insurance",
  },
  {
    id: "patient",
    icon: User,
    title: "Patient Demo",
    description: "Control your medical data and access permissions",
    features: ["ABHA ID integration", "Access control", "Medical history"],
    path: "/dashboard/patient",
  },
]

export default function DemoPage() {
  const [selectedDemo, setSelectedDemo] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleDemoStart = (demoId: string, path: string) => {
    setSelectedDemo(demoId)
    setIsLoading(true)

    // Simulate demo setup
    setTimeout(() => {
      // Set demo session
      sessionStorage.setItem("isAuthenticated", "true")
      sessionStorage.setItem("userRole", demoId)
      sessionStorage.setItem("isDemoMode", "true")

      router.push(path)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-medical-grey/30">
      {/* Header */}
      <div className="border-b border-border bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link
              href="/"
              className="inline-flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </Link>
            <div className="flex items-center space-x-2">
              <div className="medical-gradient p-2 rounded-lg">
                <Heart className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold">MediCode AI Demo</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Hero */}
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-balance mb-4">{"Experience MediCode AI"}</h1>
            <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
              {"Choose a role to explore our AI-powered healthcare coding platform with real-time demonstrations."}
            </p>
          </div>

          {/* Demo Alert */}
          <Alert className="mb-8 border-accent/20 bg-accent/10">
            <CheckCircle className="h-4 w-4 text-accent" />
            <AlertDescription className="text-accent">
              {"This is a fully interactive demo with simulated data. No real patient information is used."}
            </AlertDescription>
          </Alert>

          {/* Demo Options */}
          <div className="grid md:grid-cols-2 gap-6">
            {demoRoles.map((demo) => {
              const Icon = demo.icon
              const isSelected = selectedDemo === demo.id
              const isCurrentlyLoading = isLoading && isSelected

              return (
                <Card
                  key={demo.id}
                  className={`border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer ${
                    isSelected ? "ring-2 ring-primary" : "hover:-translate-y-1"
                  }`}
                  onClick={() => !isLoading && handleDemoStart(demo.id, demo.path)}
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between">
                      <div className="medical-gradient p-3 rounded-lg">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      {isCurrentlyLoading && (
                        <Badge variant="secondary" className="animate-pulse">
                          Loading...
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-xl">{demo.title}</CardTitle>
                    <CardDescription className="text-base">{demo.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="text-sm font-medium text-muted-foreground">Demo Features:</div>
                      <ul className="space-y-1">
                        {demo.features.map((feature, index) => (
                          <li key={index} className="flex items-center space-x-2 text-sm">
                            <CheckCircle className="h-3 w-3 text-accent" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Button
                        className="w-full mt-4 medical-gradient text-white"
                        disabled={isLoading}
                        onClick={(e) => {
                          e.stopPropagation()
                          handleDemoStart(demo.id, demo.path)
                        }}
                      >
                        {isCurrentlyLoading ? (
                          "Setting up demo..."
                        ) : (
                          <>
                            <Play className="h-4 w-4 mr-2" />
                            Start Demo
                          </>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Additional Info */}
          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-4">
              {"Need a full account? "}
              <Link href="/login" className="text-primary hover:underline">
                Sign in here
              </Link>
            </p>
            <div className="flex justify-center items-center space-x-6 opacity-60">
              <Badge variant="outline">No Registration Required</Badge>
              <Badge variant="outline">Full Feature Access</Badge>
              <Badge variant="outline">Simulated Data</Badge>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
