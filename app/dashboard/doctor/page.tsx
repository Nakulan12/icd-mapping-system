"use client"

import { useState, useRef, useEffect } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Heart,
  Mic,
  MicOff,
  Brain,
  Search,
  CheckCircle,
  Clock,
  AlertTriangle,
  Download,
  Upload,
  LogOut,
  Volume2,
  Languages,
  LinkIcon,
  Stethoscope,
  FileText,
  Database,
} from "lucide-react"
import Link from "next/link"

interface MappingResult {
  id: string
  namasteCode: string
  namasteDescription: string
  icdCode: string
  icdDescription: string
  confidence: number
  status: "confirmed" | "pending" | "flagged"
  blockchainTx: string
  timestamp: string
  language?: string
}

const sampleMappings: MappingResult[] = [
  {
    id: "1",
    namasteCode: "N001.2",
    namasteDescription: "Fever with headache",
    icdCode: "R50.9",
    icdDescription: "Fever, unspecified",
    confidence: 95,
    status: "confirmed",
    blockchainTx: "0x1a2b3c4d5e6f",
    timestamp: "2025-01-27 14:30",
  },
  {
    id: "2",
    namasteCode: "N045.1",
    namasteDescription: "Chest pain with breathing difficulty",
    icdCode: "R06.02",
    icdDescription: "Shortness of breath",
    confidence: 88,
    status: "pending",
    blockchainTx: "0x2b3c4d5e6f7g",
    timestamp: "2025-01-27 14:15",
  },
  {
    id: "3",
    namasteCode: "N023.4",
    namasteDescription: "Abdominal pain with nausea",
    icdCode: "R10.9",
    icdDescription: "Unspecified abdominal pain",
    confidence: 92,
    status: "confirmed",
    blockchainTx: "0x3c4d5e6f7g8h",
    timestamp: "2025-01-27 13:45",
  },
]

const sampleSymptoms = [
  "Patient reports fever, cough, and sore throat for the past 3 days.",
  "Complains of chest pain, dizziness, and shortness of breath.",
  "Experiencing joint stiffness, swelling, and fatigue.",
  "Patient has persistent headache with nausea and sensitivity to light.",
  "Reports abdominal pain, bloating, and irregular bowel movements.",
  "Experiencing muscle weakness, tremors, and difficulty walking.",
  "Patient complains of skin rash, itching, and redness on arms.",
  "Has difficulty sleeping, anxiety, and loss of appetite.",
  "Reports back pain radiating to legs with numbness.",
  "Experiencing frequent urination, excessive thirst, and blurred vision.",
]

export default function DoctorDashboard() {
  const [isRecording, setIsRecording] = useState(false)
  const [inputText, setInputText] = useState("")
  const [namasteCode, setNamasteCode] = useState("")
  const [selectedLanguage, setSelectedLanguage] = useState("en")
  const [mappingResults, setMappingResults] = useState<MappingResult[]>(sampleMappings)
  const [isProcessing, setIsProcessing] = useState(false)
  const [currentMapping, setCurrentMapping] = useState<Partial<MappingResult> | null>(null)
  const [isAutoMapping, setIsAutoMapping] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  const handleVoiceToggle = () => {
    setIsRecording(!isRecording)
    if (!isRecording) {
      // Simulate voice recording
      setTimeout(() => {
        setInputText("Patient complains of persistent headache and mild fever for 3 days")
        setIsRecording(false)
      }, 3000)
    }
  }

  const handleAutoGenerate = () => {
    const randomSymptom = sampleSymptoms[Math.floor(Math.random() * sampleSymptoms.length)]
    setInputText(randomSymptom)
    // Trigger auto-mapping after setting the text
    setTimeout(() => {
      handleAutoMapping(randomSymptom)
    }, 100)
  }

  const handleAutoMapping = async (symptoms: string) => {
    if (!symptoms.trim()) return

    setIsAutoMapping(true)
    setCurrentMapping(null)

    // Simulate AI processing with realistic mapping based on symptoms
    setTimeout(() => {
      let mappingData = {
        namasteCode: "N001.2",
        namasteDescription: symptoms,
        icdCode: "R50.9",
        icdDescription: "Fever, unspecified",
      }

      // Smart mapping based on symptom keywords
      if (symptoms.toLowerCase().includes("chest pain") || symptoms.toLowerCase().includes("shortness of breath")) {
        mappingData = {
          namasteCode: "N045.1",
          namasteDescription: symptoms,
          icdCode: "R06.02",
          icdDescription: "Shortness of breath",
        }
      } else if (symptoms.toLowerCase().includes("abdominal") || symptoms.toLowerCase().includes("stomach")) {
        mappingData = {
          namasteCode: "N023.4",
          namasteDescription: symptoms,
          icdCode: "R10.9",
          icdDescription: "Unspecified abdominal pain",
        }
      } else if (symptoms.toLowerCase().includes("headache") || symptoms.toLowerCase().includes("migraine")) {
        mappingData = {
          namasteCode: "N012.1",
          namasteDescription: symptoms,
          icdCode: "G44.1",
          icdDescription: "Vascular headache, not elsewhere classified",
        }
      } else if (symptoms.toLowerCase().includes("joint") || symptoms.toLowerCase().includes("arthritis")) {
        mappingData = {
          namasteCode: "N067.3",
          namasteDescription: symptoms,
          icdCode: "M25.50",
          icdDescription: "Pain in unspecified joint",
        }
      } else if (symptoms.toLowerCase().includes("skin") || symptoms.toLowerCase().includes("rash")) {
        mappingData = {
          namasteCode: "N089.2",
          namasteDescription: symptoms,
          icdCode: "L30.9",
          icdDescription: "Dermatitis, unspecified",
        }
      }

      const newMapping: MappingResult = {
        id: Date.now().toString(),
        ...mappingData,
        confidence: Math.floor(Math.random() * 15) + 85, // 85-99% confidence
        status: "pending",
        blockchainTx: `0x${Math.random().toString(16).substr(2, 12)}`,
        timestamp: new Date().toLocaleString(),
        language: selectedLanguage,
      }

      setCurrentMapping(newMapping)
      setIsAutoMapping(false)
    }, 1500) // Faster processing for real-time feel
  }

  useEffect(() => {
    if (inputText.trim() && inputText.length > 20) {
      // Only trigger for substantial input
      const debounceTimer = setTimeout(() => {
        handleAutoMapping(inputText)
      }, 1000) // 1 second debounce

      return () => clearTimeout(debounceTimer)
    }
  }, [inputText])

  const handleMapping = async () => {
    if (!inputText && !namasteCode) return

    setIsProcessing(true)
    setCurrentMapping(null)

    // Simulate AI processing
    setTimeout(() => {
      const newMapping: MappingResult = {
        id: Date.now().toString(),
        namasteCode: namasteCode || "N001.2",
        namasteDescription: inputText || "Fever with headache",
        icdCode: "R50.9",
        icdDescription: "Fever, unspecified",
        confidence: Math.floor(Math.random() * 20) + 80,
        status: "pending",
        blockchainTx: `0x${Math.random().toString(16).substr(2, 12)}`,
        timestamp: new Date().toLocaleString(),
        language: selectedLanguage,
      }

      setCurrentMapping(newMapping)
      setIsProcessing(false)
    }, 2500)
  }

  const handleAcceptMapping = () => {
    if (currentMapping) {
      const confirmedMapping = { ...currentMapping, status: "confirmed" as const }
      setMappingResults([confirmedMapping, ...mappingResults])
      setCurrentMapping(null)
      setInputText("")
      setNamasteCode("")
    }
  }

  const handleRejectMapping = () => {
    setCurrentMapping(null)
  }

  const playAudio = (text: string) => {
    // Simulate text-to-speech
    console.log(`Playing audio: ${text}`)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800 border-green-200"
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "flagged":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle className="h-4 w-4" />
      case "pending":
        return <Clock className="h-4 w-4" />
      case "flagged":
        return <AlertTriangle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  return (
    <AuthGuard requiredRole="doctor">
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border bg-card">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-4">
                <div className="medical-gradient p-2 rounded-lg">
                  <Stethoscope className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-lg font-semibold">Doctor Dashboard</h1>
                  <p className="text-sm text-muted-foreground">AI-Powered Medical Coding</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Badge variant="outline" className="flex items-center space-x-1">
                  <Heart className="h-3 w-3" />
                  <span>Dr. Sarah Johnson</span>
                </Badge>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/login">
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Tabs defaultValue="mapping" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="mapping">AI Mapping</TabsTrigger>
              <TabsTrigger value="history">Mapping History</TabsTrigger>
              <TabsTrigger value="blockchain">Blockchain Logs</TabsTrigger>
            </TabsList>

            <TabsContent value="mapping" className="space-y-6">
              {/* Input Section */}
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Text/Voice Input */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Brain className="h-5 w-5" />
                      <span>Symptom Input</span>
                    </CardTitle>
                    <CardDescription>Enter symptoms via text, voice, or auto-generate samples</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-2 mb-4">
                      <Label htmlFor="language">Language:</Label>
                      <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="en">English</SelectItem>
                          <SelectItem value="hi">Hindi</SelectItem>
                          <SelectItem value="ta">Tamil</SelectItem>
                          <SelectItem value="te">Telugu</SelectItem>
                        </SelectContent>
                      </Select>
                      <Languages className="h-4 w-4 text-muted-foreground" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="symptoms">Patient Symptoms</Label>
                      <Textarea
                        id="symptoms"
                        placeholder="Describe patient symptoms in natural language..."
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        className="min-h-24"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" onClick={handleAutoGenerate} className="flex-1 bg-transparent">
                        <Brain className="h-4 w-4 mr-2" />
                        Auto-Generate
                      </Button>
                      <Button
                        variant={isRecording ? "destructive" : "outline"}
                        onClick={handleVoiceToggle}
                        className="flex-1"
                      >
                        {isRecording ? (
                          <>
                            <MicOff className="h-4 w-4 mr-2" />
                            Stop
                          </>
                        ) : (
                          <>
                            <Mic className="h-4 w-4 mr-2" />
                            Voice
                          </>
                        )}
                      </Button>
                    </div>

                    {inputText && (
                      <div className="flex justify-end">
                        <Button variant="outline" size="sm" onClick={() => playAudio(inputText)}>
                          <Volume2 className="h-4 w-4 mr-2" />
                          Play Audio
                        </Button>
                      </div>
                    )}

                    {isRecording && (
                      <Alert>
                        <Mic className="h-4 w-4 animate-pulse-medical" />
                        <AlertDescription>Listening... Speak clearly into your microphone</AlertDescription>
                      </Alert>
                    )}

                    {isAutoMapping && (
                      <Alert className="border-primary/20 bg-primary/5">
                        <Brain className="h-4 w-4 animate-spin text-primary" />
                        <AlertDescription>AI is analyzing symptoms and generating ICD-11 mapping...</AlertDescription>
                      </Alert>
                    )}
                  </CardContent>
                </Card>

                {/* NAMASTE/ICD Section */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Database className="h-5 w-5" />
                      <span>NAMASTE ↔ ICD-11 Mapping</span>
                    </CardTitle>
                    <CardDescription>
                      {currentMapping ? "Real-time AI mapping result" : "AI mapping will appear here automatically"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {currentMapping ? (
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 gap-4">
                          <div className="space-y-2">
                            <Label className="text-sm font-medium">NAMASTE Code</Label>
                            <div className="p-3 bg-muted/50 rounded-lg border">
                              <div className="font-mono text-sm font-semibold">{currentMapping.namasteCode}</div>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label className="text-sm font-medium">ICD-11 Code</Label>
                            <div className="p-3 bg-primary/5 rounded-lg border border-primary/20">
                              <div className="font-mono text-sm font-semibold text-primary">
                                {currentMapping.icdCode}
                              </div>
                              <div className="text-sm text-muted-foreground mt-1">{currentMapping.icdDescription}</div>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <Badge variant="secondary" className="flex items-center space-x-1">
                            <Brain className="h-3 w-3" />
                            <span>{currentMapping.confidence}% Confidence</span>
                          </Badge>
                          <div className="text-xs text-muted-foreground">Auto-mapped in real-time</div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="namaste">Manual NAMASTE Code (Optional)</Label>
                          <Input
                            id="namaste"
                            placeholder="e.g., N001.2"
                            value={namasteCode}
                            onChange={(e) => setNamasteCode(e.target.value)}
                          />
                        </div>

                        <Button
                          onClick={handleMapping}
                          disabled={isProcessing || (!inputText && !namasteCode)}
                          className="w-full medical-gradient text-white"
                        >
                          {isProcessing ? (
                            <>
                              <Brain className="h-4 w-4 mr-2 animate-spin" />
                              Processing with AI...
                            </>
                          ) : (
                            <>
                              <Search className="h-4 w-4 mr-2" />
                              Manual ICD-11 Mapping
                            </>
                          )}
                        </Button>

                        {isProcessing && (
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>AI Analysis Progress</span>
                              <span>75%</span>
                            </div>
                            <Progress value={75} className="w-full" />
                          </div>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Mapping Result */}
              {currentMapping && (
                <Card className="border-primary/20 bg-primary/5">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Brain className="h-5 w-5 text-primary" />
                      <span>AI Mapping Result</span>
                      <Badge variant="secondary">{currentMapping.confidence}% Confidence</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-sm font-medium">NAMASTE Code</Label>
                        <div className="p-3 bg-card rounded-lg border">
                          <div className="font-mono text-sm font-semibold">{currentMapping.namasteCode}</div>
                          <div className="text-sm text-muted-foreground mt-1">{currentMapping.namasteDescription}</div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm font-medium">ICD-11 Code</Label>
                        <div className="p-3 bg-card rounded-lg border">
                          <div className="font-mono text-sm font-semibold">{currentMapping.icdCode}</div>
                          <div className="text-sm text-muted-foreground mt-1">{currentMapping.icdDescription}</div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <LinkIcon className="h-4 w-4" />
                      <span>Blockchain TX: {currentMapping.blockchainTx}</span>
                    </div>

                    <div className="flex space-x-2">
                      <Button onClick={handleAcceptMapping} className="medical-gradient text-white">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Accept & Save
                      </Button>
                      <Button variant="outline" onClick={handleRejectMapping}>
                        Reject
                      </Button>
                      <Button variant="outline">
                        <FileText className="h-4 w-4 mr-2" />
                        Edit
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="history" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Recent Mappings</CardTitle>
                      <CardDescription>Your last 20 NAMASTE ↔ ICD-11 mappings</CardDescription>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <Upload className="h-4 w-4 mr-2" />
                        Bulk Upload
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Export CSV
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mappingResults.map((mapping) => (
                      <div key={mapping.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                        <div className="flex justify-between items-start mb-3">
                          <div className="flex items-center space-x-2">
                            <Badge className={getStatusColor(mapping.status)}>
                              {getStatusIcon(mapping.status)}
                              <span className="ml-1 capitalize">{mapping.status}</span>
                            </Badge>
                            <Badge variant="outline">{mapping.confidence}%</Badge>
                          </div>
                          <div className="text-sm text-muted-foreground">{mapping.timestamp}</div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4 mb-3">
                          <div>
                            <div className="text-sm font-medium text-muted-foreground">NAMASTE</div>
                            <div className="font-mono text-sm font-semibold">{mapping.namasteCode}</div>
                            <div className="text-sm text-muted-foreground">{mapping.namasteDescription}</div>
                          </div>
                          <div>
                            <div className="text-sm font-medium text-muted-foreground">ICD-11</div>
                            <div className="font-mono text-sm font-semibold">{mapping.icdCode}</div>
                            <div className="text-sm text-muted-foreground">{mapping.icdDescription}</div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                            <LinkIcon className="h-3 w-3" />
                            <span>TX: {mapping.blockchainTx}</span>
                          </div>
                          <div className="flex space-x-2">
                            <Button variant="ghost" size="sm">
                              View Details
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Volume2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="blockchain" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <LinkIcon className="h-5 w-5" />
                    <span>Blockchain Transaction Log</span>
                  </CardTitle>
                  <CardDescription>Immutable record of all mapping confirmations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {mappingResults
                      .filter((m) => m.status === "confirmed")
                      .map((mapping) => (
                        <div
                          key={mapping.id}
                          className="flex items-center justify-between p-3 border rounded-lg bg-green-50/50"
                        >
                          <div className="flex items-center space-x-3">
                            <CheckCircle className="h-5 w-5 text-green-600" />
                            <div>
                              <div className="font-mono text-sm font-semibold">{mapping.blockchainTx}</div>
                              <div className="text-sm text-muted-foreground">
                                {mapping.namasteCode} → {mapping.icdCode}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium">Verified</div>
                            <div className="text-xs text-muted-foreground">{mapping.timestamp}</div>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </AuthGuard>
  )
}
