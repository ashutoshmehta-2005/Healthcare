import { ContactForm } from "@/components/contact-form"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail, MapPin, Clock, AlertCircle } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-12 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">Contact Us</h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground max-w-2xl mx-auto text-pretty">
              We're here to help. Reach out to us for any questions, concerns, or to schedule an appointment.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Contact Information */}
            <div className="space-y-6">
              {/* Emergency Alert */}
              <Card className="border-none shadow-sm bg-destructive/5">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-6 w-6 text-destructive flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">Emergency Hotline</h3>
                      <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                        For life-threatening emergencies, call immediately:
                      </p>
                      <a
                        href="tel:+1234567890"
                        className="inline-flex items-center gap-2 text-lg font-bold text-destructive hover:underline"
                      >
                        <Phone className="h-5 w-5" />
                        +1 (234) 567-890
                      </a>
                      <p className="text-xs text-muted-foreground mt-2">Available 24/7</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Contact Details */}
              <Card className="border-none shadow-sm">
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-foreground mb-4">Get in Touch</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-foreground mb-1">Hospital Address</p>
                        <p className="text-sm text-muted-foreground">123 Healthcare Avenue</p>
                        <p className="text-sm text-muted-foreground">Medical District</p>
                        <p className="text-sm text-muted-foreground">New York, NY 10001</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-foreground mb-1">Phone Numbers</p>
                        <p className="text-sm text-muted-foreground">
                          General:{" "}
                          <a href="tel:+1234567891" className="hover:text-primary">
                            +1 (234) 567-891
                          </a>
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Appointments:{" "}
                          <a href="tel:+1234567892" className="hover:text-primary">
                            +1 (234) 567-892
                          </a>
                        </p>
                        <p className="text-sm text-destructive font-medium">
                          Emergency:{" "}
                          <a href="tel:+1234567890" className="hover:underline">
                            +1 (234) 567-890
                          </a>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Mail className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-foreground mb-1">Email</p>
                        <a
                          href="mailto:info@mediconnect.com"
                          className="text-sm text-muted-foreground hover:text-primary"
                        >
                          info@mediconnect.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-foreground mb-1">Working Hours</p>
                        <p className="text-sm text-muted-foreground">Monday - Friday: 8:00 AM - 8:00 PM</p>
                        <p className="text-sm text-muted-foreground">Saturday - Sunday: 9:00 AM - 5:00 PM</p>
                        <p className="text-sm text-primary font-medium mt-1">Emergency Services: 24/7</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Departments */}
              <Card className="border-none shadow-sm">
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-foreground mb-4">Our Departments</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>General Medicine</li>
                    <li>Pediatrics</li>
                    <li>Orthopedics</li>
                    <li>Cardiology</li>
                    <li>Emergency & Trauma</li>
                    <li>Online Consultation</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form and Map */}
            <div className="lg:col-span-2 space-y-8">
              {/* Quick Inquiry Form */}
              <Card className="border-none shadow-sm">
                <CardContent className="pt-6">
                  <h2 className="text-2xl font-bold text-foreground mb-2">Send Us a Message</h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Have a question or need assistance? Fill out the form below and we'll get back to you within 24
                    hours.
                  </p>
                  <ContactForm />
                </CardContent>
              </Card>

              {/* Map */}
              <Card className="border-none shadow-sm overflow-hidden">
                <CardContent className="p-0">
                  <div className="aspect-video w-full">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9476519598093!2d-73.99185368459395!3d40.74844097932847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="MediConnect Hospital Location"
                    />
                  </div>
                  <div className="p-6 bg-muted/30">
                    <h3 className="font-semibold text-foreground mb-2">Find Us</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Located in the heart of the Medical District with easy access to public transportation and ample
                      parking facilities.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
