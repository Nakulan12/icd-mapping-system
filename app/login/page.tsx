"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Heart,
  Shield,
  Stethoscope,
  Building2,
  FileText,
  User,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

type UserRole = "doctor" | "hospital" | "insurance" | "patient" | ""

const roleConfig = {
  doctor: {
    icon: Stethoscope,
    title: "Doctor Login",
    description: "Access your AI-powered coding dashboard",
    fields: ["email", "password"],
    redirectPath: "/dashboard/doctor",
  },
  hospital: {
    icon: Building2,
    title: "Hospital Admin Login",
    description: "Manage batch processing and compliance",
    fields: ["email", "password"],
    redirectPath: "/dashboard/hospital",
  },
  insurance: {
    icon: FileText,
    title: "Insurance Officer Login",
    description: "Review claims and smart contracts",
    fields: ["email", "password"],
    redirectPath: "/dashboard/insurance",
  },
  patient: {
    icon: User,
    title: "Patient Access",
    description: "View your medical codes and control access",
    fields: ["abha", "otp"],
    redirectPath: "/dashboard/patient",
  },
}

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState<UserRole>("")
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    abha: "",
    otp: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [otpSent, setOtpSent] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role)
    setFormData({ email: "", password: "", abha: "", otp: "" })
    setOtpSent(false)
    setError("")
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    setError("")
  }

  const handleSendOTP = async () => {
    if (!formData.abha) {
      setError("Please enter your ABHA ID")
      return
    }
    setIsLoading(true)
    // Simulate OTP sending
    setTimeout(() => {
      setOtpSent(true)
      setIsLoading(false)
    }, 1500)
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedRole) return

    setIsLoading(true)
    setError("")

    // Simulate authentication
    setTimeout(() => {
      const config = roleConfig[selectedRole]

      // Basic validation
      if (selectedRole === "patient") {
        if (!formData.abha || !formData.otp) {
          setError("Please enter both ABHA ID and OTP")
          setIsLoading(false)
          return
        }
      } else {
        if (!formData.email || !formData.password) {
          setError("Please enter both email and password")
          setIsLoading(false)
          return
        }
      }

      // Simulate successful login
      router.push(config.redirectPath)
    }, 2000)
  }

  const RoleIcon = selectedRole ? roleConfig[selectedRole].icon : Heart

  return (
    <div className="min-h-screen bg-medical-grey/30 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="medical-gradient p-2 rounded-lg">
              <Heart className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold">MediCodeX</span>
          </div>
          <p className="text-muted-foreground">Secure access to your healthcare platform</p>
        </div>

        <Card className="border-0 shadow-xl">
          <CardHeader className="text-center pb-6">
            <div className="medical-gradient p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <RoleIcon className="h-8 w-8 text-white" />
            </div>
            <CardTitle className="text-xl">
              {selectedRole ? roleConfig[selectedRole].title : "Select Your Role"}
            </CardTitle>
            <CardDescription>
              {selectedRole ? roleConfig[selectedRole].description : "Choose your account type to continue"}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {!selectedRole ? (
              /* Role Selection */
              <div className="space-y-3">
                {Object.entries(roleConfig).map(([role, config]) => {
                  const Icon = config.icon
                  return (
                    <Button
                      key={role}
                      variant="outline"
                      className="w-full justify-start h-auto p-4 hover:bg-medical-grey/50 transition-colors bg-transparent"
                      onClick={() => handleRoleSelect(role as UserRole)}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="medical-gradient p-2 rounded-lg">
                          <Icon className="h-5 w-5 text-white" />
                        </div>
                        <div className="text-left">
                          <div className="font-medium">{config.title.replace(" Login", "").replace(" Access", "")}</div>
                          <div className="text-sm text-muted-foreground">{config.description}</div>
                        </div>
                      </div>
                    </Button>
                  )
                })}
              </div>
            ) : (
              /* Login Form */
              <form onSubmit={handleLogin} className="space-y-4">
                {selectedRole === "patient" ? (
                  /* Patient ABHA Login */
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="abha">ABHA ID</Label>
                      <div className="relative">
                        <Input
                          id="abha"
                          type="text"
                          placeholder="Enter your 14-digit ABHA ID"
                          value={formData.abha}
                          onChange={(e) => handleInputChange("abha", e.target.value)}
                          className="pr-12"
                          maxLength={14}
                        />
                        <div className="absolute right-3 top-1/2 -translate-y-1/2">
                          <Shield className="h-4 w-4 text-muted-foreground" />
                        </div>
                      </div>
                    </div>

                    {!otpSent ? (
                      <Button
                        type="button"
                        onClick={handleSendOTP}
                        disabled={isLoading || !formData.abha}
                        className="w-full medical-gradient text-white"
                      >
                        {isLoading ? "Sending OTP..." : "Send OTP"}
                      </Button>
                    ) : (
                      <>
                        <Alert className="border-accent/20 bg-accent/10">
                          <CheckCircle className="h-4 w-4 text-accent" />
                          <AlertDescription className="text-accent">
                            OTP sent to your registered mobile number ending in ****67
                          </AlertDescription>
                        </Alert>

                        <div className="space-y-2">
                          <Label htmlFor="otp">Enter OTP</Label>
                          <Input
                            id="otp"
                            type="text"
                            placeholder="6-digit OTP"
                            value={formData.otp}
                            onChange={(e) => handleInputChange("otp", e.target.value)}
                            maxLength={6}
                          />
                        </div>

                        <Button
                          type="submit"
                          disabled={isLoading || !formData.otp}
                          className="w-full medical-gradient text-white"
                        >
                          {isLoading ? "Verifying..." : "Verify & Login"}
                        </Button>
                      </>
                    )}
                  </>
                ) : (
                  /* Standard Email/Password Login */
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <Input
                        id="password"
                        type="password"
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={(e) => handleInputChange("password", e.target.value)}
                      />
                    </div>

                    <Button type="submit" disabled={isLoading} className="w-full medical-gradient text-white">
                      {isLoading ? "Signing In..." : "Sign In"}
                    </Button>
                  </>
                )}

                {error && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <Button type="button" variant="ghost" onClick={() => setSelectedRole("")} className="w-full">
                  Change Role
                </Button>
              </form>
            )}
          </CardContent>
        </Card>

        {/* Security Badges */}
        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground mb-4">Secured by industry standards</p>
          <div className="flex justify-center items-center space-x-6 opacity-60">
            <Badge variant="outline" className="flex items-center space-x-1">
              <Shield className="h-3 w-3" />
              <span>HIPAA</span>
            </Badge>
            <Badge variant="outline" className="flex items-center space-x-1">
              <CheckCircle className="h-3 w-3" />
              <span>NDHM</span>
            </Badge>
            <Badge variant="outline" className="flex items-center space-x-1">
              <Heart className="h-3 w-3" />
              <span>ABHA</span>
            </Badge>
          </div>
        </div>
      </div>
    </div>
  )
}
