import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Stethoscope, Baby, Bone, Heart, Ambulance, Video, Clock, CheckCircle2, ArrowRight } from "lucide-react"

const services = [
  {
    icon: Stethoscope,
    title: "General Medicine",
    description:
      "Comprehensive primary care services for adults, including preventive care, chronic disease management, and routine health screenings.",
    features: ["Annual Check-ups", "Chronic Disease Management", "Preventive Care", "Health Screenings"],
  },
  {
    icon: Baby,
    title: "Pediatrics",
    description:
      "Specialized care for infants, children, and adolescents, focusing on growth, development, and childhood illnesses.",
    features: ["Well-Child Visits", "Vaccinations", "Growth Monitoring", "Pediatric Urgent Care"],
  },
  {
    icon: Bone,
    title: "Orthopedics",
    description:
      "Expert treatment for bone, joint, and muscle conditions, including sports injuries, arthritis, and fractures.",
    features: ["Sports Medicine", "Joint Replacement", "Fracture Care", "Physical Therapy"],
  },
  {
    icon: Heart,
    title: "Cardiology",
    description:
      "Advanced cardiac care including diagnosis and treatment of heart conditions, with state-of-the-art cardiac testing facilities.",
    features: ["Heart Disease Treatment", "ECG & Stress Tests", "Cardiac Rehabilitation", "Preventive Cardiology"],
  },
  {
    icon: Ambulance,
    title: "Emergency & Trauma",
    description:
      "24/7 emergency services with a dedicated trauma team ready to handle all medical emergencies with immediate care.",
    features: ["24/7 Availability", "Trauma Care", "Critical Care", "Emergency Surgery"],
  },
  {
    icon: Video,
    title: "Online Consultation",
    description:
      "Virtual healthcare services allowing you to consult with our doctors from the comfort of your home via secure video calls.",
    features: ["Video Consultations", "E-Prescriptions", "Follow-up Care", "Medical Advice"],
  },
]

export default function ServicesPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
              Our Medical Services
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground max-w-3xl mx-auto text-pretty">
              Comprehensive healthcare services delivered by experienced specialists using advanced medical technology
              and compassionate care.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <Card key={service.title} className="flex flex-col border-none shadow-sm">
                  <CardHeader>
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-muted-foreground leading-relaxed mb-4">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full gap-2" asChild>
                      <Link href={`/appointment?department=${encodeURIComponent(service.title)}`}>
                        Book Appointment
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-16 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-foreground text-balance">Why Choose Our Services?</h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              Excellence in healthcare delivery across all specialties
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                <Stethoscope className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Expert Specialists</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Board-certified physicians with years of specialized training and experience
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Flexible Scheduling</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Convenient appointment times including evenings and weekends
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Patient-Centered Care</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Personalized treatment plans tailored to your unique health needs
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                <CheckCircle2 className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Advanced Technology</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                State-of-the-art equipment for accurate diagnosis and effective treatment
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="rounded-lg bg-primary p-8 lg:p-12 text-center text-primary-foreground">
            <h2 className="text-3xl font-bold tracking-tight text-balance">Need Medical Assistance?</h2>
            <p className="mt-4 text-lg text-primary-foreground/90 text-pretty">
              Our team is ready to help you. Book an appointment or contact us for emergency care.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" variant="secondary" className="text-lg px-8 w-full sm:w-auto" asChild>
                <Link href="/appointment">Schedule Appointment</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 w-full sm:w-auto border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
                asChild
              >
                <a href="tel:+1234567890">Call Emergency: +1 (234) 567-890</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
