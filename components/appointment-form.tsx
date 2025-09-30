"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { CheckCircle2 } from "lucide-react"

const departments = [
  "General Medicine",
  "Pediatrics",
  "Orthopedics",
  "Cardiology",
  "Emergency & Trauma",
  "Online Consultation",
]

const timeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"]

export function AppointmentForm() {
  const searchParams = useSearchParams()
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isEmergency, setIsEmergency] = useState(false)
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    date: "",
    time: "",
    department: "",
    reason: "",
  })

  useEffect(() => {
    const dept = searchParams.get("department")
    if (dept && departments.includes(dept)) {
      setFormData((prev) => ({ ...prev, department: dept }))
    }
  }, [searchParams])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would send data to a server
    console.log("Appointment submitted:", { ...formData, isEmergency })
    setIsSubmitted(true)
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  if (isSubmitted) {
    return (
      <div className="text-center py-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
          <CheckCircle2 className="h-8 w-8 text-primary" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Appointment Request Submitted!</h2>
        <p className="text-muted-foreground mb-6 leading-relaxed max-w-md mx-auto">
          Thank you for choosing MediConnect Hospital. We've received your appointment request and will contact you
          within 24 hours to confirm your appointment.
        </p>
        <div className="space-y-2 text-sm text-muted-foreground mb-8">
          <p>
            <strong className="text-foreground">Name:</strong> {formData.fullName}
          </p>
          <p>
            <strong className="text-foreground">Department:</strong> {formData.department}
          </p>
          <p>
            <strong className="text-foreground">Preferred Date:</strong> {formData.date}
          </p>
          <p>
            <strong className="text-foreground">Preferred Time:</strong> {formData.time}
          </p>
          {isEmergency && (
            <p className="text-destructive font-semibold">
              <strong>Emergency Request:</strong> We will prioritize your appointment
            </p>
          )}
        </div>
        <Button onClick={() => setIsSubmitted(false)}>Book Another Appointment</Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="fullName">
          Full Name <span className="text-destructive">*</span>
        </Label>
        <Input
          id="fullName"
          placeholder="John Doe"
          value={formData.fullName}
          onChange={(e) => handleChange("fullName", e.target.value)}
          required
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="phone">
            Phone Number <span className="text-destructive">*</span>
          </Label>
          <Input
            id="phone"
            type="tel"
            placeholder="+1 (234) 567-8900"
            value={formData.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">
            Email Address <span className="text-destructive">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="john@example.com"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="date">
            Preferred Date <span className="text-destructive">*</span>
          </Label>
          <Input
            id="date"
            type="date"
            value={formData.date}
            onChange={(e) => handleChange("date", e.target.value)}
            min={new Date().toISOString().split("T")[0]}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="time">
            Preferred Time <span className="text-destructive">*</span>
          </Label>
          <Select value={formData.time} onValueChange={(value) => handleChange("time", value)} required>
            <SelectTrigger id="time">
              <SelectValue placeholder="Select time" />
            </SelectTrigger>
            <SelectContent>
              {timeSlots.map((slot) => (
                <SelectItem key={slot} value={slot}>
                  {slot}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="department">
          Department <span className="text-destructive">*</span>
        </Label>
        <Select value={formData.department} onValueChange={(value) => handleChange("department", value)} required>
          <SelectTrigger id="department">
            <SelectValue placeholder="Select department" />
          </SelectTrigger>
          <SelectContent>
            {departments.map((dept) => (
              <SelectItem key={dept} value={dept}>
                {dept}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="reason">
          Reason for Visit <span className="text-destructive">*</span>
        </Label>
        <Textarea
          id="reason"
          placeholder="Please describe your symptoms or reason for visit..."
          value={formData.reason}
          onChange={(e) => handleChange("reason", e.target.value)}
          rows={4}
          required
        />
      </div>

      <div className="flex items-center justify-between rounded-lg border border-border p-4 bg-muted/30">
        <div className="space-y-0.5">
          <Label htmlFor="emergency" className="text-base font-semibold">
            Emergency Appointment
          </Label>
          <p className="text-sm text-muted-foreground">Mark this if you need urgent medical attention</p>
        </div>
        <Switch id="emergency" checked={isEmergency} onCheckedChange={setIsEmergency} />
      </div>

      {isEmergency && (
        <div className="rounded-lg bg-destructive/10 p-4 text-sm text-destructive">
          <p className="font-semibold mb-1">Emergency Request Noted</p>
          <p>
            For immediate life-threatening emergencies, please call our emergency hotline at{" "}
            <a href="tel:+1234567890" className="underline font-semibold">
              +1 (234) 567-890
            </a>{" "}
            or visit our emergency department directly.
          </p>
        </div>
      )}

      <Button type="submit" size="lg" className="w-full">
        Submit Appointment Request
      </Button>

      <p className="text-xs text-muted-foreground text-center">
        By submitting this form, you agree to our terms of service and privacy policy. We will contact you within 24
        hours to confirm your appointment.
      </p>
    </form>
  )
}
