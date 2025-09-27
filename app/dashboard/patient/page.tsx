"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Calendar,
  FileText,
  Heart,
  Shield,
  Download,
  Eye,
  Clock,
  MapPin,
  Phone,
  User,
  Activity,
  Pill,
  Stethoscope,
} from "lucide-react"

export default function PatientDashboard() {
  const [selectedRecord, setSelectedRecord] = useState<string | null>(null)

  const medicalRecords = [
    {
      id: "1",
      date: "2024-01-15",
      hospital: "Apollo Hospital",
      doctor: "Dr. Sarah Johnson",
      diagnosis: "Hypertension",
      icd11Code: "BA00.0",
      namasteCode: "HTN-001",
      status: "verified",
      confidence: 98,
    },
    {
      id: "2",
      date: "2024-01-10",
      hospital: "Max Healthcare",
      doctor: "Dr. Raj Patel",
      diagnosis: "Type 2 Diabetes",
      icd11Code: "5A11",
      namasteCode: "DM2-002",
      status: "verified",
      confidence: 95,
    },
    {
      id: "3",
      date: "2024-01-05",
      hospital: "Fortis Hospital",
      doctor: "Dr. Priya Sharma",
      diagnosis: "Migraine",
      icd11Code: "8A80.0",
      namasteCode: "MIG-003",
      status: "pending",
      confidence: 87,
    },
  ]

  const appointments = [
    {
      id: "1",
      date: "2024-01-20",
      time: "10:00 AM",
      doctor: "Dr. Sarah Johnson",
      hospital: "Apollo Hospital",
      type: "Follow-up",
      status: "confirmed",
    },
    {
      id: "2",
      date: "2024-01-25",
      time: "2:30 PM",
      doctor: "Dr. Raj Patel",
      hospital: "Max Healthcare",
      type: "Consultation",
      status: "pending",
    },
  ]

  const healthMetrics = {
    bloodPressure: { systolic: 120, diastolic: 80, status: "normal" },
    bloodSugar: { value: 95, status: "normal" },
    heartRate: { value: 72, status: "normal" },
    weight: { value: 70, status: "normal" },
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Patient Dashboard</h1>
              <p className="text-muted-foreground mt-2">Manage your health records and appointments</p>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                <Shield className="w-4 h-4 mr-2" />
                ABHA Verified
              </Badge>
              <div className="text-right">
                <p className="font-semibold">John Doe</p>
                <p className="text-sm text-muted-foreground">ABHA ID: 12-3456-7890-1234</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Records</p>
                  <p className="text-2xl font-bold text-foreground">{medicalRecords.length}</p>
                </div>
                <FileText className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Upcoming Appointments</p>
                  <p className="text-2xl font-bold text-foreground">{appointments.length}</p>
                </div>
                <Calendar className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Health Score</p>
                  <p className="text-2xl font-bold text-green-600">85/100</p>
                </div>
                <Heart className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Last Checkup</p>
                  <p className="text-2xl font-bold text-foreground">5 days</p>
                </div>
                <Stethoscope className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="records" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="records">Medical Records</TabsTrigger>
            <TabsTrigger value="appointments">Appointments</TabsTrigger>
            <TabsTrigger value="health">Health Metrics</TabsTrigger>
            <TabsTrigger value="blockchain">Blockchain Audit</TabsTrigger>
          </TabsList>

          <TabsContent value="records" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Medical Records</CardTitle>
                <CardDescription>Your verified medical records with NAMASTE ↔ ICD-11 mapping</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {medicalRecords.map((record) => (
                    <div key={record.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-primary"></div>
                          <div>
                            <h3 className="font-semibold">{record.diagnosis}</h3>
                            <p className="text-sm text-muted-foreground">
                              {record.date} • {record.hospital}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={record.status === "verified" ? "default" : "secondary"}>
                            {record.status}
                          </Badge>
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4 mr-2" />
                            View
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="w-4 h-4 mr-2" />
                            Download
                          </Button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Doctor</p>
                          <p className="font-medium">{record.doctor}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">ICD-11 Code</p>
                          <p className="font-medium">{record.icd11Code}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">NAMASTE Code</p>
                          <p className="font-medium">{record.namasteCode}</p>
                        </div>
                      </div>

                      <div className="mt-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">AI Confidence</span>
                          <span className="font-medium">{record.confidence}%</span>
                        </div>
                        <Progress value={record.confidence} className="mt-1" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="appointments" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Appointments</CardTitle>
                <CardDescription>Manage your scheduled appointments and consultations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {appointments.map((appointment) => (
                    <div key={appointment.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <Calendar className="w-5 h-5 text-primary" />
                          <div>
                            <h3 className="font-semibold">{appointment.type}</h3>
                            <p className="text-sm text-muted-foreground">
                              {appointment.date} at {appointment.time}
                            </p>
                          </div>
                        </div>
                        <Badge variant={appointment.status === "confirmed" ? "default" : "secondary"}>
                          {appointment.status}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-muted-foreground" />
                          <span>{appointment.doctor}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-muted-foreground" />
                          <span>{appointment.hospital}</span>
                        </div>
                      </div>

                      <div className="flex gap-2 mt-4">
                        <Button variant="outline" size="sm">
                          <Clock className="w-4 h-4 mr-2" />
                          Reschedule
                        </Button>
                        <Button variant="outline" size="sm">
                          <Phone className="w-4 h-4 mr-2" />
                          Contact
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                <Button className="w-full mt-4">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule New Appointment
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="health" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Vital Signs</CardTitle>
                  <CardDescription>Your latest health measurements</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Activity className="w-5 h-5 text-red-500" />
                      <div>
                        <p className="font-medium">Blood Pressure</p>
                        <p className="text-sm text-muted-foreground">
                          {healthMetrics.bloodPressure.systolic}/{healthMetrics.bloodPressure.diastolic} mmHg
                        </p>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-green-600 border-green-600">
                      {healthMetrics.bloodPressure.status}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Pill className="w-5 h-5 text-blue-500" />
                      <div>
                        <p className="font-medium">Blood Sugar</p>
                        <p className="text-sm text-muted-foreground">{healthMetrics.bloodSugar.value} mg/dL</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-green-600 border-green-600">
                      {healthMetrics.bloodSugar.status}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Heart className="w-5 h-5 text-pink-500" />
                      <div>
                        <p className="font-medium">Heart Rate</p>
                        <p className="text-sm text-muted-foreground">{healthMetrics.heartRate.value} bpm</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-green-600 border-green-600">
                      {healthMetrics.heartRate.status}
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Health Trends</CardTitle>
                  <CardDescription>Track your health progress over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Overall Health Score</span>
                        <span className="font-medium">85/100</span>
                      </div>
                      <Progress value={85} className="h-2" />
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Medication Adherence</span>
                        <span className="font-medium">92%</span>
                      </div>
                      <Progress value={92} className="h-2" />
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Exercise Goals</span>
                        <span className="font-medium">78%</span>
                      </div>
                      <Progress value={78} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="blockchain" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Blockchain Audit Trail</CardTitle>
                <CardDescription>Immutable record of all your medical data transactions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        <span className="font-medium">Record Access</span>
                      </div>
                      <span className="text-sm text-muted-foreground">2 minutes ago</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      Medical record accessed by Dr. Sarah Johnson at Apollo Hospital
                    </p>
                    <p className="text-xs font-mono text-muted-foreground">Hash: 0x1a2b3c4d5e6f7890abcdef1234567890</p>
                  </div>

                  <div className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                        <span className="font-medium">Code Mapping</span>
                      </div>
                      <span className="text-sm text-muted-foreground">1 hour ago</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      NAMASTE code HTN-001 mapped to ICD-11 BA00.0 with 98% confidence
                    </p>
                    <p className="text-xs font-mono text-muted-foreground">Hash: 0x9876543210fedcba0987654321abcdef</p>
                  </div>

                  <div className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                        <span className="font-medium">Insurance Claim</span>
                      </div>
                      <span className="text-sm text-muted-foreground">3 hours ago</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      Insurance claim processed for consultation on 2024-01-15
                    </p>
                    <p className="text-xs font-mono text-muted-foreground">Hash: 0xabcdef1234567890fedcba0987654321</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
