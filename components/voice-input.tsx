"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mic, MicOff, Volume2, Languages, Loader2 } from "lucide-react"

interface VoiceInputProps {
  onTranscript: (text: string, language: string) => void
  supportedLanguages?: string[]
  placeholder?: string
}

export function VoiceInput({
  onTranscript,
  supportedLanguages = ["en-US", "hi-IN", "ta-IN", "te-IN", "bn-IN"],
  placeholder = "Click to start voice input...",
}: VoiceInputProps) {
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [selectedLanguage, setSelectedLanguage] = useState("en-US")
  const [isProcessing, setIsProcessing] = useState(false)
  const [confidence, setConfidence] = useState(0)
  const recognitionRef = useRef<any>(null)

  const languageNames: Record<string, string> = {
    "en-US": "English",
    "hi-IN": "Hindi",
    "ta-IN": "Tamil",
    "te-IN": "Telugu",
    "bn-IN": "Bengali",
  }

  useEffect(() => {
    if (typeof window !== "undefined" && "webkitSpeechRecognition" in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition
      recognitionRef.current = new SpeechRecognition()

      recognitionRef.current.continuous = true
      recognitionRef.current.interimResults = true
      recognitionRef.current.lang = selectedLanguage

      recognitionRef.current.onstart = () => {
        setIsListening(true)
        setIsProcessing(false)
      }

      recognitionRef.current.onresult = (event: any) => {
        let finalTranscript = ""
        let interimTranscript = ""

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript
          const confidence = event.results[i][0].confidence

          if (event.results[i].isFinal) {
            finalTranscript += transcript
            setConfidence(Math.round(confidence * 100))
          } else {
            interimTranscript += transcript
          }
        }

        const fullTranscript = finalTranscript || interimTranscript
        setTranscript(fullTranscript)

        if (finalTranscript) {
          onTranscript(finalTranscript, selectedLanguage)
        }
      }

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech recognition error:", event.error)
        setIsListening(false)
        setIsProcessing(false)
      }

      recognitionRef.current.onend = () => {
        setIsListening(false)
        setIsProcessing(false)
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
    }
  }, [selectedLanguage, onTranscript])

  const startListening = () => {
    if (recognitionRef.current) {
      setTranscript("")
      setConfidence(0)
      recognitionRef.current.lang = selectedLanguage
      recognitionRef.current.start()
      setIsProcessing(true)
    }
  }

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
    }
  }

  const playback = () => {
    if (transcript && "speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(transcript)
      utterance.lang = selectedLanguage
      speechSynthesis.speak(utterance)
    }
  }

  return (
    <Card className="w-full">
      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Language Selection */}
          <div className="flex items-center gap-2 flex-wrap">
            <Languages className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium">Language:</span>
            {supportedLanguages.map((lang) => (
              <Button
                key={lang}
                variant={selectedLanguage === lang ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedLanguage(lang)}
                className="text-xs"
              >
                {languageNames[lang] || lang}
              </Button>
            ))}
          </div>

          {/* Voice Input Controls */}
          <div className="flex items-center gap-4">
            <Button
              onClick={isListening ? stopListening : startListening}
              variant={isListening ? "destructive" : "default"}
              size="lg"
              className="flex-1"
              disabled={isProcessing && !isListening}
            >
              {isProcessing && !isListening ? (
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              ) : isListening ? (
                <MicOff className="w-5 h-5 mr-2" />
              ) : (
                <Mic className="w-5 h-5 mr-2" />
              )}
              {isProcessing && !isListening ? "Processing..." : isListening ? "Stop Recording" : "Start Voice Input"}
            </Button>

            {transcript && (
              <Button onClick={playback} variant="outline" size="lg">
                <Volume2 className="w-5 h-5 mr-2" />
                Playback
              </Button>
            )}
          </div>

          {/* Transcript Display */}
          {transcript && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Transcript:</span>
                {confidence > 0 && (
                  <Badge variant="outline" className="text-xs">
                    {confidence}% confidence
                  </Badge>
                )}
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-sm">{transcript || placeholder}</p>
              </div>
            </div>
          )}

          {/* Status Indicator */}
          {isListening && (
            <div className="flex items-center gap-2 text-sm text-primary">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
              <span>Listening... Speak clearly in {languageNames[selectedLanguage]}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
