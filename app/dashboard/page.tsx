"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Calendar,
  MessageSquare,
  FileText,
  Bell,
  Upload,
  Download,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react"

// Mock data for demonstration
const appointments = [
  {
    id: 1,
    date: "2025-10-05",
    time: "10:00 AM",
    doctor: "Dr. Sarah Johnson",
    department: "Cardiology",
    status: "confirmed",
  },
  {
    id: 2,
    date: "2025-10-12",
    time: "02:00 PM",
    doctor: "Dr. Michael Chen",
    department: "General Medicine",
    status: "pending",
  },
  {
    id: 3,
    date: "2025-09-28",
    time: "11:00 AM",
    doctor: "Dr. Emily Rodriguez",
    department: "Pediatrics",
    status: "completed",
  },
]

const medicalRecords = [
  {
    id: 1,
    title: "Blood Test Results",
    date: "2025-09-28",
    type: "Lab Report",
    doctor: "Dr. Sarah Johnson",
  },
  {
    id: 2,
    title: "X-Ray - Chest",
    date: "2025-09-15",
    type: "Imaging",
    doctor: "Dr. Michael Chen",
  },
  {
    id: 3,
    title: "Prescription - Antibiotics",
    date: "2025-09-10",
    type: "Prescription",
    doctor: "Dr. Emily Rodriguez",
  },
]

const notifications = [
  {
    id: 1,
    title: "Upcoming Appointment Reminder",
    message: "Your appointment with Dr. Sarah Johnson is scheduled for Oct 5, 2025 at 10:00 AM",
    time: "2 hours ago",
    read: false,
  },
  {
    id: 2,
    title: "Lab Results Available",
    message: "Your blood test results are now available in your medical records",
    time: "1 day ago",
    read: false,
  },
  {
    id: 3,
    title: "Appointment Confirmed",
    message: "Your appointment request has been confirmed for Oct 12, 2025",
    time: "3 days ago",
    read: true,
  },
]

export default function DashboardPage() {
  const [chatMessage, setChatMessage] = useState("")
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      sender: "doctor",
      name: "Dr. Sarah Johnson",
      message: "Hello! How can I help you today?",
      time: "10:30 AM",
    },
  ])

  const handleSendMessage = () => {
    console.log("[v0] Send message clicked, message:", chatMessage)

    if (chatMessage.trim()) {
      console.log("[v0] Message is valid, adding to chat")
      const newMessage = {
        id: chatMessages.length + 1,
        sender: "patient" as const,
        name: "You",
        message: chatMessage,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      }

      setChatMessages([...chatMessages, newMessage])
      setChatMessage("")
      console.log("[v0] Message added, clearing input")

      // Simulate doctor response after 1.5 seconds
      setTimeout(() => {
        console.log("[v0] Adding doctor response")
        const doctorResponse = {
          id: chatMessages.length + 2,
          sender: "doctor" as const,
          name: "Dr. Sarah Johnson",
          message: "Thank you for your message. I'll review your concern and get back to you shortly.",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        }
        setChatMessages((prev) => [...prev, doctorResponse])
      }, 1500)
    } else {
      console.log("[v0] Message is empty, not sending")
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    console.log("[v0] Key pressed:", e.key)
    if (e.key === "Enter") {
      e.preventDefault()
      console.log("[v0] Enter key detected, sending message")
      handleSendMessage()
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-muted/30">
      {/* Header */}
      <div className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-6 py-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Patient Dashboard</h1>
              <p className="text-muted-foreground mt-1">Welcome back, John Doe</p>
            </div>
            <Avatar className="h-12 w-12">
              <AvatarImage src="/placeholder.svg" alt="John Doe" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8 w-full">
        <Tabs defaultValue="appointments" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
            <TabsTrigger value="appointments" className="gap-2">
              <Calendar className="h-4 w-4" />
              <span className="hidden sm:inline">Appointments</span>
            </TabsTrigger>
            <TabsTrigger value="chat" className="gap-2">
              <MessageSquare className="h-4 w-4" />
              <span className="hidden sm:inline">Chat</span>
            </TabsTrigger>
            <TabsTrigger value="records" className="gap-2">
              <FileText className="h-4 w-4" />
              <span className="hidden sm:inline">Medical Records</span>
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-2">
              <Bell className="h-4 w-4" />
              <span className="hidden sm:inline">Notifications</span>
              <Badge variant="destructive" className="ml-2 h-5 w-5 rounded-full p-0 text-xs">
                2
              </Badge>
            </TabsTrigger>
          </TabsList>

          {/* Appointments Tab */}
          <TabsContent value="appointments" className="space-y-4">
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle>My Appointments</CardTitle>
                <CardDescription>View and manage your upcoming and past appointments</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {appointments.map((appointment) => (
                  <div
                    key={appointment.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-lg border border-border bg-card"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                        <Calendar className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{appointment.doctor}</h4>
                        <p className="text-sm text-muted-foreground">{appointment.department}</p>
                        <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          <span>
                            {appointment.date} at {appointment.time}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={
                          appointment.status === "confirmed"
                            ? "default"
                            : appointment.status === "pending"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {appointment.status}
                      </Badge>
                      {appointment.status !== "completed" && (
                        <Button variant="outline" size="sm">
                          Reschedule
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Chat Tab */}
          <TabsContent value="chat" className="space-y-4">
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle>Chat with Doctor</CardTitle>
                <CardDescription>Send messages to your healthcare provider</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Chat Messages */}
                  <div className="h-[400px] overflow-y-auto space-y-4 p-4 rounded-lg border border-border bg-muted/30">
                    {chatMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex gap-3 ${msg.sender === "patient" ? "flex-row-reverse" : "flex-row"}`}
                      >
                        <Avatar className="h-8 w-8 flex-shrink-0">
                          <AvatarFallback>{msg.sender === "patient" ? "JD" : "DR"}</AvatarFallback>
                        </Avatar>
                        <div className={`flex flex-col ${msg.sender === "patient" ? "items-end" : "items-start"}`}>
                          <div
                            className={`rounded-lg p-3 max-w-md ${
                              msg.sender === "patient"
                                ? "bg-primary text-primary-foreground"
                                : "bg-card border border-border"
                            }`}
                          >
                            <p className="text-sm">{msg.message}</p>
                          </div>
                          <span className="text-xs text-muted-foreground mt-1">{msg.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Message Input */}
                  <div className="flex gap-2">
                    <Input
                      placeholder="Type your message..."
                      value={chatMessage}
                      onChange={(e) => {
                        console.log("[v0] Input changed:", e.target.value)
                        setChatMessage(e.target.value)
                      }}
                      onKeyDown={handleKeyDown}
                      className="flex-1"
                    />
                    <Button onClick={handleSendMessage} className="gap-2">
                      <Send className="h-4 w-4" />
                      Send
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Medical Records Tab */}
          <TabsContent value="records" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* View Records */}
              <Card className="border-none shadow-sm">
                <CardHeader>
                  <CardTitle>Medical History</CardTitle>
                  <CardDescription>View your prescriptions, reports, and test results</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {medicalRecords.map((record) => (
                    <div
                      key={record.id}
                      className="flex items-center justify-between p-3 rounded-lg border border-border bg-card"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                          <FileText className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium text-foreground text-sm">{record.title}</h4>
                          <p className="text-xs text-muted-foreground">{record.doctor}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {record.type} • {record.date}
                          </p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Upload Records */}
              <Card className="border-none shadow-sm">
                <CardHeader>
                  <CardTitle>Upload Documents</CardTitle>
                  <CardDescription>Upload prescriptions, reports, or other medical documents</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="document-title">Document Title</Label>
                    <Input id="document-title" placeholder="e.g., Blood Test Results" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="document-type">Document Type</Label>
                    <Input id="document-type" placeholder="e.g., Lab Report, Prescription" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="notes">Notes (Optional)</Label>
                    <Textarea id="notes" placeholder="Add any additional notes..." rows={3} />
                  </div>

                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
                    <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">
                      Click to upload or drag and drop
                      <br />
                      <span className="text-xs">PDF, JPG, PNG up to 10MB</span>
                    </p>
                  </div>

                  <Button className="w-full gap-2">
                    <Upload className="h-4 w-4" />
                    Upload Document
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="space-y-4">
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>Stay updated with your appointments and medical updates</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`flex items-start gap-4 p-4 rounded-lg border ${
                      notification.read ? "border-border bg-card" : "border-primary/20 bg-primary/5"
                    }`}
                  >
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg flex-shrink-0 ${
                        notification.read ? "bg-muted" : "bg-primary/10"
                      }`}
                    >
                      {notification.read ? (
                        <CheckCircle2 className="h-5 w-5 text-muted-foreground" />
                      ) : (
                        <AlertCircle className="h-5 w-5 text-primary" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-semibold text-foreground text-sm">{notification.title}</h4>
                        {!notification.read && (
                          <Badge variant="default" className="text-xs">
                            New
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{notification.message}</p>
                      <p className="text-xs text-muted-foreground mt-2">{notification.time}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
