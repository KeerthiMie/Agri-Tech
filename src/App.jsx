import Navbar from './components/Navbar'
import FeatureCard from './components/FeatureCard'
import { dashboardFeatures } from './data/dashboardData'
import AISection from './sections/AISection'
import CommunitySection from './sections/CommunitySection'
import ModulesSection from './sections/ModulesSection'
import WeatherSection from './sections/WeatherSection'
import MarketSection from './sections/MarketSection'
import CartSection from './sections/CartSection'
import CalendarSection from './sections/CalendarSection'

function App() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <section className="mb-8">
          <h1 className="text-2xl font-bold sm:text-3xl">
            Smart Farming Dashboard
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Track crops, monitor weather, and connect with the farming community.
          </p>
        </section>

        <section className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {dashboardFeatures.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </section>

        <div className="space-y-6">
          <AISection />
          <CommunitySection />
          <ModulesSection />
          <WeatherSection />
          <MarketSection />
          <CartSection />
          <CalendarSection />
        </div>
      </main>
    </div>
  )
}

export default App
