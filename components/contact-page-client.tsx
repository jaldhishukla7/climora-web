"use client"

import { useEffect, useState } from "react"
import { usePathname, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { MapPin, Phone, Mail, Send, CheckCircle, AlertCircle } from "lucide-react"
import {
  company,
  contactTopics,
  phoneCountryCodes,
  type AirflowUnit,
} from "@/lib/site-config"

function resolveTopicFromQuery(param: string | null): string {
  if (!param) return ""
  const normalized = param.trim().toLowerCase()
  switch (normalized) {
    case "prokitchen":
    case "climora-prokitchen":
    case "commercial kitchen - climora prokitchen":
      return "Commercial kitchen - Climora ProKitchen"
    case "clinox":
    case "climora-clinox":
    case "metal urban furniture - climora clinox":
      return "Metal urban furniture - Climora ClinoX"
    case "air-handling":
    case "air handling / fresh-air units":
      return "Air handling / fresh-air units"
    case "ventilation":
    case "ventilation & exhaust units":
      return "Ventilation & exhaust units"
    case "air-washer":
    case "air washer / evaporative cooling":
      return "Air washer / evaporative cooling"
    case "dehumidifiers":
    case "dehumidifiers, clean rooms & scrubbers":
      return "Dehumidifiers, clean rooms & scrubbers"
    case "biogas":
    case "biogas-dryers":
    case "biogas dehumidifiers & dryers":
      return "Biogas dehumidifiers & dryers"
    case "other":
    case "other / not sure yet":
      return "Other / not sure yet"
    default: {
      const exact = contactTopics.find((t) => t.toLowerCase() === normalized)
      return exact ?? ""
    }
  }
}

type QuoteResult =
  | { ok: true; reference: string }
  | { ok: false; error: string; fieldErrors?: Record<string, string> }

export function ContactPageClient() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const [isSubmitted, setIsSubmitted] = useState(false)
  const [reference, setReference] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")

  const [name, setName] = useState("")
  const [companyName, setCompanyName] = useState("")
  const [email, setEmail] = useState("")
  const [phoneCountryCode, setPhoneCountryCode] = useState<string>(
    company.defaultDialCode
  )
  const [phone, setPhone] = useState("")
  const [projectCountry, setProjectCountry] = useState<string>(
    company.defaultCountry
  )
  const [projectLocation, setProjectLocation] = useState("")
  const [topic, setTopic] = useState("")
  const [airflowValue, setAirflowValue] = useState("")
  const [airflowUnit, setAirflowUnit] = useState<AirflowUnit>(
    company.primaryAirflowUnit
  )
  const [message, setMessage] = useState("")
  const [botField, setBotField] = useState("")

  // Pre-fill from URL query parameters (?topic=prokitchen&item=...&country=...)
  useEffect(() => {
    const topicParam = searchParams.get("topic")
    const itemParam = searchParams.get("item")
    const countryParam = searchParams.get("country")

    const mappedTopic = resolveTopicFromQuery(topicParam)
    if (mappedTopic) {
      setTopic(mappedTopic)
    }
    if (itemParam) {
      setMessage((prev) =>
        prev.trim().length === 0 ? `Enquiry about: ${itemParam}` : prev
      )
    }
    if (countryParam === "United States" || countryParam === "Other") {
      setProjectCountry(countryParam)
    }
  }, [searchParams])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!topic) {
      setError("Please select a topic.")
      return
    }
    setIsSubmitting(true)
    setError("")

    const payload = {
      name,
      company: companyName,
      email,
      phoneCountryCode,
      phone,
      projectCountry,
      projectLocation,
      topic,
      airflowValue,
      airflowUnit,
      message,
      source: pathname,
      "bot-field": botField,
    }

    try {
      const res = await fetch("/api/quote.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      })

      const data = (await res.json().catch(() => null)) as QuoteResult | null

      if (!res.ok || !data || typeof data.ok !== "boolean") {
        setError(
          data && "error" in data && data.error
            ? data.error
            : `We could not send your request right now. Please call us at ${company.phoneDisplay} or email ${company.salesEmail}.`
        )
        return
      }

      if (!data.ok) {
        setError(
          data.error ||
            `We could not send your request right now. Please call us at ${company.phoneDisplay} or email ${company.salesEmail}.`
        )
        return
      }

      setReference(data.reference)
      setIsSubmitted(true)
      setName("")
      setCompanyName("")
      setEmail("")
      setPhone("")
      setProjectLocation("")
      setTopic("")
      setAirflowValue("")
      setMessage("")
    } catch {
      setError(
        `We could not submit the form right now. Please call us at ${company.phoneDisplay} or email ${company.salesEmail}.`
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const officeCard = (
    <div
      key="office-card"
      className="bg-[#2B2D8E] rounded-2xl p-7 sm:p-8 text-white shadow-lg"
    >
      <h3 className="text-2xl font-bold mb-4">Contact Us</h3>
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <MapPin className="h-5 w-5 text-[#2ECC9A] shrink-0 mt-1" aria-hidden="true" />
          <div className="text-white/95 leading-relaxed">
            <p className="font-semibold text-white">{company.officeName}</p>
            {company.addressLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Phone className="h-5 w-5 text-[#2ECC9A] shrink-0 mt-0.5" aria-hidden="true" />
          <a
            href={company.phoneHref}
            aria-label={`Call us: ${company.phoneDisplay} — ${company.officeName}`}
            className="font-semibold text-[#2ECC9A] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC9A] rounded"
          >
            {`Call us: ${company.phoneDisplay}`}
          </a>
        </div>

        <div className="flex items-start gap-3">
          <Mail className="h-5 w-5 text-[#2ECC9A] shrink-0 mt-0.5" aria-hidden="true" />
          <a
            href={company.salesEmailHref}
            aria-label={`Email us: ${company.salesEmail}`}
            className="font-semibold text-[#2ECC9A] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC9A] rounded break-all"
          >
            {company.salesEmail}
          </a>
        </div>

        <p className="text-white/90 text-sm leading-relaxed pt-2 border-t border-white/15">
          Tell us the airflow you need, the application, and the project location, and we will
          come back with a quotation and a project submittal. For commercial kitchen projects, ask
          for Climora ProKitchen.
        </p>
      </div>
    </div>
  )

  return (
    <div className="bg-[#f8f9ff] dark:bg-[#0b0d26] transition-colors">
      {/* Hero */}
      <section className="bg-[#1a1b4b] text-white pt-32 pb-16 md:pt-36 md:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            Request a Quotation &amp; Project Submittal
          </h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto text-pretty">
            Every Climora HVAC and ProKitchen product is quoted on request and specified to the
            facility it serves.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Contact Form */}
            <div className="lg:col-span-7 bg-white dark:bg-[#161942] rounded-2xl shadow-lg border border-gray-200 dark:border-white/15 p-7 sm:p-10">
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 rounded-full bg-[#2ECC9A]/20 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="h-10 w-10 text-[#117A5A] dark:text-[#2ECC9A]" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold text-[#2B2D8E] dark:text-white mb-3">
                    Request Received
                  </h2>
                  <p className="text-gray-700 dark:text-slate-200 text-lg mb-3">
                    Thank you. Our sales team has your request
                    {reference ? (
                      <>
                        {" "}
                        (reference{" "}
                        <strong className="font-mono text-[#2B2D8E] dark:text-[#2ECC9A]">
                          {reference}
                        </strong>
                        )
                      </>
                    ) : null}{" "}
                    and will reply from{" "}
                    <a
                      href={company.salesEmailHref}
                      className="font-semibold text-[#117A5A] dark:text-[#2ECC9A] hover:underline"
                    >
                      {company.salesEmail}
                    </a>
                    .
                  </p>
                  <p className="text-gray-600 dark:text-slate-300 text-sm mb-8">
                    For anything urgent, call{" "}
                    <a
                      href={company.phoneHref}
                      className="font-semibold text-[#2B2D8E] dark:text-[#2ECC9A] hover:underline"
                    >
                      {company.phoneDisplay}
                    </a>
                    .
                  </p>
                  <Button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false)
                      setReference("")
                    }}
                    className="bg-[#2B2D8E] hover:bg-[#4A4CC8] dark:bg-[#2ECC9A] dark:text-[#1a1b4b] dark:hover:bg-[#25b889] text-white"
                  >
                    Submit Another Request
                  </Button>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-[#2B2D8E] dark:text-white mb-2">
                    Project Inquiry Form
                  </h2>
                  <p className="text-gray-600 dark:text-slate-300 mb-7 text-sm sm:text-base">
                    Share your project details below. No pricing is published online — all quotes
                    are prepared per project.
                  </p>

                  <form
                    name="contact"
                    method="POST"
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <input type="hidden" name="form-name" value="contact" />

                    {/* Honeypot field */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="bot-field">
                        Do not fill this out:
                        <input
                          id="bot-field"
                          name="bot-field"
                          value={botField}
                          onChange={(e) => setBotField(e.target.value)}
                          tabIndex={-1}
                          autoComplete="off"
                        />
                      </label>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <Label htmlFor="name">Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          placeholder="Your full name"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="company">Company</Label>
                        <Input
                          id="company"
                          name="company"
                          placeholder="Company or organization"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email (optional)</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>

                    {/* International Phone Input */}
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone *</Label>
                      <div className="flex gap-2">
                        <select
                          aria-label="Country dial code"
                          name="phoneCountryCode"
                          value={phoneCountryCode}
                          onChange={(e) => setPhoneCountryCode(e.target.value)}
                          className="h-10 rounded-md border border-input bg-white dark:bg-[#0f1130] px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2D8E] dark:focus-visible:ring-[#2ECC9A]"
                        >
                          {phoneCountryCodes.map((c) => (
                            <option key={c.code} value={c.code}>
                              {c.label}
                            </option>
                          ))}
                        </select>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          placeholder="(555) 234-5678"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="flex-1"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <Label htmlFor="projectCountry">Project country</Label>
                        <select
                          id="projectCountry"
                          name="projectCountry"
                          value={projectCountry}
                          onChange={(e) => setProjectCountry(e.target.value)}
                          className="w-full h-10 rounded-md border border-input bg-white dark:bg-[#0f1130] px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2D8E] dark:focus-visible:ring-[#2ECC9A]"
                        >
                          <option value="United States">United States</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="projectLocation">Project city/state</Label>
                        <Input
                          id="projectLocation"
                          name="projectLocation"
                          placeholder="e.g., Newark, NJ"
                          value={projectLocation}
                          onChange={(e) => setProjectLocation(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <Label htmlFor="topic">Topic *</Label>
                        <select
                          id="topic"
                          name="topic"
                          required
                          value={topic}
                          onChange={(e) => setTopic(e.target.value)}
                          className="w-full h-10 rounded-md border border-input bg-white dark:bg-[#0f1130] px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2D8E] dark:focus-visible:ring-[#2ECC9A]"
                        >
                          <option value="">Select a topic</option>
                          {contactTopics.map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="airflowValue">Required airflow (optional)</Label>
                        <div className="flex gap-2">
                          <Input
                            id="airflowValue"
                            name="airflowValue"
                            type="text"
                            inputMode="numeric"
                            placeholder="e.g., 5000"
                            value={airflowValue}
                            onChange={(e) => setAirflowValue(e.target.value)}
                            className="flex-1"
                          />
                          <input type="hidden" name="airflowUnit" value={airflowUnit} />
                          <div
                            role="group"
                            aria-label="Airflow unit"
                            className="inline-flex rounded-md border border-input p-0.5 bg-[#f8f9ff] dark:bg-[#0f1130]"
                          >
                            <button
                              type="button"
                              onClick={() => setAirflowUnit("CFM")}
                              aria-pressed={airflowUnit === "CFM"}
                              className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors ${airflowUnit === "CFM"
                                  ? "bg-[#2B2D8E] text-white dark:bg-[#2ECC9A] dark:text-[#1a1b4b]"
                                  : "text-[#2B2D8E] dark:text-slate-200 hover:bg-white dark:hover:bg-white/10"
                                }`}
                            >
                              CFM
                            </button>
                            <button
                              type="button"
                              onClick={() => setAirflowUnit("m³/h")}
                              aria-pressed={airflowUnit === "m³/h"}
                              className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors ${airflowUnit === "m³/h"
                                  ? "bg-[#2B2D8E] text-white dark:bg-[#2ECC9A] dark:text-[#1a1b4b]"
                                  : "text-[#2B2D8E] dark:text-slate-200 hover:bg-white dark:hover:bg-white/10"
                                }`}
                            >
                              m³/h
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Share application details, dimensions, fuel/power preferences, or floor plan notes..."
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#2ECC9A] hover:bg-[#25b889] text-[#1a1b4b] font-bold py-6 text-base"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <span className="h-4 w-4 border-2 border-[#1a1b4b]/30 border-t-[#1a1b4b] rounded-full animate-spin" />
                          Submitting...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <Send className="h-4 w-4" aria-hidden="true" />
                          Request Quotation
                        </span>
                      )}
                    </Button>

                    {error && (
                      <div
                        role="alert"
                        className="flex items-start gap-2 text-red-700 text-sm bg-red-50 border border-red-200 rounded-lg px-4 py-3"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{error}</span>
                      </div>
                    )}
                  </form>
                </>
              )}
            </div>

            {/* Office Contact Card */}
            <div className="lg:col-span-5 space-y-6">{officeCard}</div>
          </div>

          {/* US Office Map */}
          <div className="mt-12 grid grid-cols-1 gap-8">
            <div className="bg-white dark:bg-[#161942] rounded-2xl shadow-md border border-gray-200 dark:border-white/15 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 dark:border-white/10 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-[#2B2D8E] dark:text-white">{company.officeLabel}</h3>
                  <p className="text-xs text-gray-600 dark:text-slate-300">{company.mapQuery}</p>
                </div>
                <a
                  href={company.phoneHref}
                  className="text-xs font-semibold text-[#117A5A] dark:text-[#2ECC9A] hover:underline"
                >
                  {company.phoneDisplay}
                </a>
              </div>
              <div className="relative h-[320px] w-full bg-gray-100">
                <iframe
                  title={`${company.officeLabel} office map — ${company.mapQuery}`}
                  src={company.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
