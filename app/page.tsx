import { Hero } from "@/components/hero"
import { SatelliteSimulator } from "@/components/satellite-simulator"
import { RoverDashboard } from "@/components/rover-dashboard"
import { TechnicalSpecs } from "@/components/technical-specs"
import { AquateraHeader } from "@/components/aquatera-header"
import { AquateraHero } from "@/components/aquatera-hero"
import { Features } from "@/components/features"
import { Footer } from "@/components/footer"
import { WaterExtractionAnimation } from "@/components/water-extraction-animation"
import { DrillingAnimation } from "@/components/drilling-animation"
import { WaterScarcityMaps } from "@/components/water-scarcity-maps"

export default function Home() {
  return (
    <main className="min-h-screen">

      <AquateraHeader />

      <section id="home">
        <AquateraHero />
      </section>

      <section id="drilling">
        <DrillingAnimation />
      </section>

      <section id="detection">
        <WaterScarcityMaps />
      </section>

      <section id="mission">
        <Features />
      </section>

      <section id="simulator">
        <SatelliteSimulator />
      </section>

      <section id="dashboard">
        <RoverDashboard />
      </section>

      <TechnicalSpecs />
      <Footer />
    </main>
  )
}
