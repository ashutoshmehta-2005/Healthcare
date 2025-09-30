import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Shield, Users, Award, CheckCircle2 } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
              About MediConnect Hospital
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground max-w-3xl mx-auto text-pretty">
              Established in 2000, MediConnect Hospital has been serving our community for over 20 years with unwavering
              dedication to healthcare excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground text-balance">Our Story</h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Founded in 2000, MediConnect Hospital began with a simple mission: to provide accessible, high-quality
                healthcare to everyone in our community. What started as a small clinic has grown into a comprehensive
                medical facility serving over 10,000 patients annually.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Over the past two decades, we've expanded our services, invested in cutting-edge technology, and
                assembled a team of world-class medical professionals. Yet, our core values remain unchanged –
                compassion, care, and commitment to every patient who walks through our doors.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-3xl font-bold text-primary">20+</div>
                  <div className="text-sm text-muted-foreground mt-1">Years of Service</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-3xl font-bold text-primary">10,000+</div>
                  <div className="text-sm text-muted-foreground mt-1">Patients Served</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-3xl font-bold text-primary">50+</div>
                  <div className="text-sm text-muted-foreground mt-1">Medical Experts</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-3xl font-bold text-primary">15+</div>
                  <div className="text-sm text-muted-foreground mt-1">Specialties</div>
                </div>
              </div>
            </div>
            <div className="relative h-[500px] rounded-lg overflow-hidden">
              <img
                src="/modern-hospital-exterior.png"
                alt="MediConnect Hospital Building"
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-foreground text-balance">Our Core Values</h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">The principles that guide everything we do</p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <Card className="border-none shadow-sm">
              <CardContent className="pt-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Compassion</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We treat every patient with empathy, kindness, and respect, understanding that healthcare is deeply
                  personal.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardContent className="pt-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Care</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Excellence in medical care is our standard. We continuously improve our services to deliver the best
                  outcomes.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardContent className="pt-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Commitment</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We're dedicated to being there for our community 24/7, providing reliable healthcare when it matters
                  most.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Meet Our Team */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-foreground text-balance">Meet Our Leadership</h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              Experienced professionals dedicated to your health
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                name: "Dr. Sarah Johnson",
                role: "Chief Medical Officer",
                specialty: "Cardiology",
                image: "/female-doctor-portrait.png",
              },
              {
                name: "Dr. Michael Chen",
                role: "Head of Surgery",
                specialty: "General Surgery",
                image: "/male-doctor-professional-portrait.jpg",
              },
              {
                name: "Dr. Emily Rodriguez",
                role: "Director of Pediatrics",
                specialty: "Pediatric Medicine",
                image: "/female-pediatrician-professional-portrait.jpg",
              },
              {
                name: "Dr. James Williams",
                role: "Emergency Department Head",
                specialty: "Emergency Medicine",
                image: "/male-emergency-doctor-professional-portrait.jpg",
              },
            ].map((member) => (
              <Card key={member.name} className="border-none shadow-sm overflow-hidden">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="object-cover w-full h-full"
                  />
                </div>
                <CardContent className="pt-4">
                  <h3 className="font-semibold text-foreground">{member.name}</h3>
                  <p className="text-sm text-primary mt-1">{member.role}</p>
                  <p className="text-sm text-muted-foreground mt-1">{member.specialty}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Awards */}
      <section className="py-16 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-foreground text-balance">Certifications & Awards</h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              Recognized for excellence in healthcare delivery
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Joint Commission Accreditation",
                description: "Gold Seal of Approval for quality and patient safety",
                year: "2023",
              },
              {
                title: "Best Hospital Award",
                description: "Regional Healthcare Excellence Award",
                year: "2022",
              },
              {
                title: "Patient Safety Excellence",
                description: "National recognition for patient safety initiatives",
                year: "2023",
              },
              {
                title: "Top Cardiology Department",
                description: "Ranked among top 50 cardiology programs nationally",
                year: "2023",
              },
              {
                title: "Magnet Recognition",
                description: "Excellence in nursing services and patient outcomes",
                year: "2022",
              },
              {
                title: "Green Healthcare Facility",
                description: "Environmental sustainability certification",
                year: "2023",
              },
            ].map((award, index) => (
              <Card key={index} className="border-none shadow-sm">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0">
                      <Award className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-foreground">{award.title}</h3>
                        <Badge variant="secondary" className="text-xs">
                          {award.year}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{award.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <div className="rounded-lg bg-primary/5 p-8 lg:p-12">
            <h2 className="text-2xl font-bold tracking-tight text-foreground text-balance">Our Mission</h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed text-pretty">
              To provide exceptional, patient-centered healthcare through compassionate service, clinical excellence,
              and innovative medical practices. We are committed to improving the health and well-being of every
              individual and family we serve, while maintaining the highest standards of medical ethics and
              professionalism.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <span>Patient-First Approach</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <span>Clinical Excellence</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <span>Continuous Innovation</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
