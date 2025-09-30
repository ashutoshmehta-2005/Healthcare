import { AppointmentForm } from "@/components/appointment-form"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Clock, MapPin, AlertCircle } from "lucide-react"

export default function AppointmentPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-12 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
              Book an Appointment
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground max-w-2xl mx-auto text-pretty">
              Schedule your visit with our expert medical team. We're here to help you stay healthy.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Appointment Form */}
            <div className="lg:col-span-2">
              <Card className="border-none shadow-sm">
                <CardContent className="pt-6">
                  <AppointmentForm />
                </CardContent>
              </Card>
            </div>

            {/* Sidebar Info */}
            <div className="space-y-6">
              {/* Emergency Contact */}
              <Card className="border-none shadow-sm bg-destructive/5">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-6 w-6 text-destructive flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">Medical Emergency?</h3>
                      <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                        For life-threatening emergencies, call our 24/7 emergency hotline immediately.
                      </p>
                      <a
                        href="tel:+1234567890"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-destructive hover:underline"
                      >
                        <Phone className="h-4 w-4" />
                        +1 (234) 567-890
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <Card className="border-none shadow-sm">
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-foreground mb-4">Contact Information</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Phone className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-foreground">General Inquiries</p>
                        <a href="tel:+1234567891" className="text-sm text-muted-foreground hover:text-primary">
                          +1 (234) 567-891
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-foreground">Working Hours</p>
                        <p className="text-sm text-muted-foreground">Mon-Fri: 8:00 AM - 8:00 PM</p>
                        <p className="text-sm text-muted-foreground">Sat-Sun: 9:00 AM - 5:00 PM</p>
                        <p className="text-sm text-primary font-medium mt-1">Emergency: 24/7</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-foreground">Location</p>
                        <p className="text-sm text-muted-foreground">123 Healthcare Ave</p>
                        <p className="text-sm text-muted-foreground">Medical District, NY 10001</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* What to Expect */}
              <Card className="border-none shadow-sm">
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-foreground mb-4">What to Expect</h3>
                  <ul className="space-y-3 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-semibold flex-shrink-0">
                        1
                      </span>
                      <span>Submit your appointment request</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-semibold flex-shrink-0">
                        2
                      </span>
                      <span>Receive confirmation within 24 hours</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-semibold flex-shrink-0">
                        3
                      </span>
                      <span>Arrive 15 minutes early with your ID and insurance</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-semibold flex-shrink-0">
                        4
                      </span>
                      <span>Meet with your healthcare provider</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
