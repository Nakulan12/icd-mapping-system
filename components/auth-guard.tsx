"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Heart } from "lucide-react"

interface AuthGuardProps {
  children: React.ReactNode
  requiredRole?: string
}

export function AuthGuard({ children, requiredRole }: AuthGuardProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    // Simulate authentication check
    const checkAuth = () => {
      // In a real app, this would check JWT tokens, session storage, etc.
      const isLoggedIn = sessionStorage.getItem("isAuthenticated") === "true"
      const userRole = sessionStorage.getItem("userRole")

      if (!isLoggedIn) {
        router.push("/login")
        return
      }

      if (requiredRole && userRole !== requiredRole) {
        router.push("/unauthorized")
        return
      }

      setIsAuthenticated(true)
      setIsLoading(false)
    }

    checkAuth()
  }, [router, requiredRole])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="border-0 shadow-lg">
          <CardContent className="flex flex-col items-center justify-center p-8">
            <div className="medical-gradient p-3 rounded-full mb-4 animate-pulse-medical">
              <Heart className="h-8 w-8 text-white" />
            </div>
            <p className="text-muted-foreground">Verifying credentials...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  return <>{children}</>
}
