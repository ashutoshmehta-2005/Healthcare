import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Clock, Users, Award, Heart, Stethoscope, Activity } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
        </div>
        {/* </CHANGE> */}
        <div className="relative z-10 mx-auto max-w-7xl px-6 text-center lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl text-balance">
            MediConnect Hospital
          </h1>
          <p className="mt-4 text-xl text-white/90 text-balance">Your Health, Our Priority</p>
          <p className="mt-6 text-lg leading-relaxed text-white/80 max-w-2xl mx-auto text-pretty">
            Experience world-class healthcare with compassionate professionals dedicated to your well-being. Available
            24/7 for all your medical needs.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4 flex-wrap">
            <Button size="lg" className="text-lg px-8" asChild>
              <Link href="/appointment">Book Appointment Now</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 bg-white/10 text-white border-white hover:bg-white hover:text-foreground"
              asChild
            >
              <Link href="/services">Our Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <Card className="border-none shadow-sm">
              <CardContent className="pt-6 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Clock className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-foreground">24/7 Emergency Care</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">
                  Round-the-clock emergency services with immediate medical attention when you need it most.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardContent className="pt-6 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Stethoscope className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-foreground">Expert Specialists</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">
                  Board-certified physicians and specialists with years of experience in their respective fields.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardContent className="pt-6 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-foreground">Trusted by 10,000+ Patients</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">
                  Join thousands of satisfied patients who trust us with their healthcare needs.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Why Choose MediConnect?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              Committed to providing exceptional healthcare services with compassion and excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">Patient-Centered Care</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">
                  We put your needs first, ensuring personalized treatment plans and compassionate care at every step.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Award className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">Award-Winning Facility</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">
                  Recognized for excellence in healthcare delivery and patient satisfaction by leading medical
                  organizations.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Activity className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">Advanced Technology</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">
                  State-of-the-art medical equipment and cutting-edge treatment methods for accurate diagnosis and
                  effective care.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Users className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">Experienced Team</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">
                  Our multidisciplinary team of healthcare professionals brings decades of combined experience to your
                  care.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-16 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-balance">Ready to Get Started?</h2>
          <p className="mt-4 text-lg text-primary-foreground/90 text-pretty">
            Book your appointment today and experience healthcare excellence.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4 flex-wrap">
            <Button size="lg" variant="secondary" className="text-lg px-8" asChild>
              <Link href="/appointment">Schedule Appointment</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
              asChild
            >
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
