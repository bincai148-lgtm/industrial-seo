import Link from "next/link"
import { getTranslations } from 'next-intl/server'
import type { Machine } from "@/lib/types"
import type { Locale } from "@/lib/i18n/locales"
import { isSeawaterMachine, getMachineCategoryPath, getRelatedMachines, getIndustrySlugByName } from "@/lib/machines"
import { getTranslatedMachineName, getTranslatedMachineDescription, getTranslatedIndustry, getTranslatedFeature } from "@/lib/translate"
import {
  getWhyChooseTitle,
  getWhyChooseContent,
  getEnergyAnalysisTitle,
  getEnergyAnalysisContent,
  getBuyingAdviceTitle,
  getBuyingAdviceContent,
  getUseScenarios,
  getFAQs,
  getFAQPageJsonLd,
} from "@/lib/machine-content"
import { machineToJsonLd, breadcrumbJsonLd } from "@/seo/json-ld"
import SpecTable from "@/components/SpecTable"
import RelatedMachines from "@/components/RelatedMachines"
import MachineFAQ from "@/components/MachineFAQ"
import MachineImage from "@/components/MachineImage"
import Breadcrumb from "@/components/Breadcrumb"
import QuoteForm from "@/components/QuoteForm"

export default async function MachineDetailContent({ machine, locale = 'en' }: { machine: Machine; locale?: string }) {
  const related = getRelatedMachines(machine, 4)
  const jsonLd = machineToJsonLd(machine)
  const isSW = isSeawaterMachine(machine)
  const category = isSW ? "seawater-flake-ice-machine" : "flake-ice-machine"
  const categoryName = isSW ? "Seawater Flake Ice Machine" : "Flake Ice Machine"
  const loc = locale as Locale

  const t = await getTranslations({ locale, namespace: 'machineDetail' }).catch(() => null)
  const bc = await getTranslations({ locale, namespace: 'breadcrumb' })

  const displayName = getTranslatedMachineName(loc, machine.slug, machine.name)
  const displayDesc = getTranslatedMachineDescription(loc, machine.slug, machine.description)

  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", url: "https://industrial-seo.vercel.app" },
    { name: "Machines", url: "https://industrial-seo.vercel.app/machines" },
    { name: categoryName, url: `https://industrial-seo.vercel.app/machines/${category}` },
    { name: machine.name, url: `https://industrial-seo.vercel.app${getMachineCategoryPath(machine)}` },
  ])

  const labels = {
    technicalSpecs: t ? await t('technical_specs') : "Technical Specifications",
    quickSummary: t ? await t('quick_summary') : "Quick Summary",
    productionCapacity: t ? await t('production_capacity') : "Production Capacity",
    powerConsumption: t ? await t('power_consumption') : "Power Consumption",
    iceType: t ? await t('ice_type') : "Ice Type",
    compressor: t ? await t('compressor') : "Compressor",
    refrigerant: t ? await t('refrigerant') : "Refrigerant",
    keyFeatures: t ? await t('key_features') : "Key Features",
    applicationsIndustries: t ? await t('applications_industries') : "Applications & Industries",
    idealFor: t ? await t('ideal_for') : "The {name} is ideal for use in the following industries:",
    applicationScenarios: t ? await t('application_scenarios') : "Application Scenarios",
    frequentlyAskedQuestions: t ? await t('frequently_asked_questions') : "Frequently Asked Questions",
    browseByCategory: t ? await t('browse_by_category') : "Browse by Category",
    allMachines: t ? await t('all_machines') : "All Machines",
    browseByIndustry: t ? await t('browse_by_industry') : "Browse by Industry",
    iceProductionCalculator: t ? await t('ice_production_calculator') : "Ice Production Calculator",
    coolingLoadCalculator: t ? await t('cooling_load_calculator') : "Cooling Load Calculator",
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <Breadcrumb items={[
        { label: bc('home'), href: "/" },
        { label: bc('machines'), href: "/machines" },
        { label: categoryName, href: `/machines/${category}` },
        { label: machine.name },
      ]} />

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-4xl font-bold">{displayName}</h1>
            <p className="text-lg text-gray-600 mt-2 max-w-3xl">{displayDesc}</p>
          </div>
          <div>
            <QuoteForm machineName={machine.name} />
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          {machine.industry.map(ind => {
            const indSlug = getIndustrySlugByName(ind)
            if (!indSlug) return null
            return (
              <Link
                key={ind}
                href={`/industries/${indSlug}`}
                className="text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded-full hover:bg-blue-200 transition-colors"
              >
                {getTranslatedIndustry(loc, ind)}
              </Link>
            )
          })}
        </div>
      </div>

      {/* Two column layout: Specs + Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold mb-4">{labels.technicalSpecs}</h2>
          <SpecTable machine={machine} specLabels={{
            iceType: labels.iceType || "Ice Type",
            dailyCapacity: "Daily Capacity",
            powerConsumption: labels.powerConsumption || "Power Consumption",
            coolingMethod: "Cooling Method",
            refrigerant: labels.refrigerant || "Refrigerant",
            compressor: labels.compressor || "Compressor",
            evaporatorMaterial: "Evaporator Material",
            dimensions: "Dimensions",
            weight: "Weight",
            voltage: "Voltage",
          }} />
        </div>
        <div>
          {machine.image && <MachineImage src={machine.image} alt={displayName} />}
          <div className="border rounded-xl p-6 bg-gray-50 sticky top-8">
            <h3 className="font-semibold text-lg mb-3">{labels.quickSummary}</h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-gray-500">{labels.productionCapacity}</p>
                <p className="font-semibold text-lg">{machine.capacity} Ton / Day</p>
              </div>
              <div>
                <p className="text-gray-500">{labels.powerConsumption}</p>
                <p className="font-semibold">{machine.power} kW</p>
              </div>
              <div>
                <p className="text-gray-500">{labels.iceType}</p>
                <p className="font-semibold">{machine.type}</p>
              </div>
              <div>
                <p className="text-gray-500">{labels.compressor}</p>
                <p className="font-semibold">{machine.compressor}</p>
              </div>
              <div>
                <p className="text-gray-500">{labels.refrigerant}</p>
                <p className="font-semibold">{machine.refrigerant}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-4">{labels.keyFeatures}</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {machine.features.map((f, i) => (
            <li key={i} className="flex items-start gap-2 bg-white border rounded-lg p-4">
              <span className="text-blue-500 mt-0.5">✓</span>
              <span>{getTranslatedFeature(loc, f)}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Applications & Industries */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-4">{labels.applicationsIndustries}</h2>
        <p className="text-gray-600 mb-4">
          {labels.idealFor.replace('{name}', displayName)}
        </p>
        <div className="flex flex-wrap gap-3">
          {machine.industry.map(ind => {
            const indSlug = getIndustrySlugByName(ind)
            if (!indSlug) return null
            return (
              <Link
                key={ind}
                href={`/industries/${indSlug}`}
                className="inline-block border border-blue-200 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors"
              >
                {getTranslatedIndustry(loc, ind)} →
              </Link>
            )
          })}
        </div>
      </div>

      {/* Why Choose */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-4">{getWhyChooseTitle(machine)}</h2>
        {getWhyChooseContent(machine).map((p, i) => (
          <p key={i} className="text-gray-600 mb-3 leading-relaxed">{p}</p>
        ))}
      </div>

      {/* Energy Analysis */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-4">{getEnergyAnalysisTitle(machine)}</h2>
        {getEnergyAnalysisContent(machine).map((p, i) => (
          <p key={i} className="text-gray-600 mb-3 leading-relaxed">{p}</p>
        ))}
      </div>

      {/* Use Scenarios */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-4">{labels.applicationScenarios}</h2>
        <div className="space-y-4">
          {getUseScenarios(machine).map((s, i) => (
            <div key={i} className="border-l-4 border-blue-200 bg-white rounded-r-lg p-4">
              <p className="text-sm text-gray-600 leading-relaxed">{s}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Purchasing Advice */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-4">{getBuyingAdviceTitle(machine)}</h2>
        <ul className="space-y-3">
          {getBuyingAdviceContent(machine).map((item, i) => (
            <li key={i} className="flex items-start gap-3 bg-white border rounded-lg p-4">
              <span className="text-blue-500 font-bold mt-0.5">{i + 1}.</span>
              <span className="text-sm text-gray-600 leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* FAQ */}
      <div className="mt-12">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getFAQPageJsonLd(machine)) }} />
        <h2 className="text-2xl font-bold mb-4">{labels.frequentlyAskedQuestions}</h2>
        <MachineFAQ faqs={getFAQs(machine)} />
      </div>

      {/* Related Machines */}
      <RelatedMachines machines={related} current={machine.slug} locale={loc} />

      {/* Browse by Category */}
      <div className="mt-12 border-t pt-8">
        <h2 className="text-xl font-bold mb-3">{labels.browseByCategory}</h2>
        <div className="flex flex-wrap gap-2">
          <Link href={`/machines/${category}`} className="px-3 py-1.5 border rounded-lg hover:bg-gray-50 transition-colors text-sm">
            {categoryName}
          </Link>
          <Link href={`/ice-machines/${machine.cooling.toLowerCase().replace(/\s+/g, "-")}-flake-ice-machine`} className="px-3 py-1.5 border rounded-lg hover:bg-gray-50 transition-colors text-sm">
            {machine.cooling} Flake Ice Machines
          </Link>
          {machine.compressorBrand && (
            <Link href={`/ice-machines/${machine.compressorBrand.toLowerCase()}-compressor-flake-ice-machine`} className="px-3 py-1.5 border rounded-lg hover:bg-gray-50 transition-colors text-sm">
              {machine.compressorBrand} Compressor
            </Link>
          )}
          <Link href={isSW ? "/ice-machines/seawater-flake-ice-machine" : "/ice-machines/fresh-water-flake-ice-machine"} className="px-3 py-1.5 border rounded-lg hover:bg-gray-50 transition-colors text-sm">
            {isSW ? "Seawater" : "Fresh Water"} Flake Ice Machines
          </Link>
          {(() => {
            const cap = machine.capacity
            const range = cap < 5 ? "under-5-ton" : cap <= 10 ? "5-to-10-ton" : cap <= 20 ? "10-to-20-ton" : "20-to-50-ton"
            return (
              <Link href={`/ice-machines/${range}-flake-ice-machine`} className="px-3 py-1.5 border rounded-lg hover:bg-gray-50 transition-colors text-sm">
                {range.replace(/-/g, " ")} Capacity
              </Link>
            )
          })()}
        </div>
        <div className="mt-4 flex flex-wrap gap-4 text-sm">
          <Link href="/machines" className="text-blue-600 hover:underline">
            {labels.allMachines} →
          </Link>
          <Link href={`/machines/${category}`} className="text-blue-600 hover:underline">
            {categoryName} →
          </Link>
          <Link href="/industries" className="text-blue-600 hover:underline">
            {labels.browseByIndustry} →
          </Link>
          <Link href="/tools/ice-production-calculator" className="text-blue-600 hover:underline">
            {labels.iceProductionCalculator} →
          </Link>
          <Link href="/tools/cooling-load-calculator" className="text-blue-600 hover:underline">
            {labels.coolingLoadCalculator} →
          </Link>
        </div>
      </div>
    </>
  )
}
