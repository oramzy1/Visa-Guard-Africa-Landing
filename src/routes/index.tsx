import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import { PageLayout } from "@/components/PageLayout";
import { DownloadAppDialog } from "@/components/DownloadAppDialog";
import {
  ShieldCheck,
  Shield,
  Lock,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Download,
  Users,
  UserCheck,
  MapPin,
  CircleCheckBig,
  Plus,
  Minus,
} from "lucide-react";
import sidedisplay from "@/assets/sidedisplay.png";
import planeSky from "@/assets/SidePlane.png";
import handShake from "@/assets/handshake.png";
import verified from "@/assets/verified.png";
import PlaneAir from "@/assets/PlaneAir.png";
import worldMap from "@/assets/worldMap.png";
import singlePhone from "@/assets/singlePhone.png";
import WaitListPromo from "@/components/WaitListPromo";
import Pill from "@/components/Pill";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const trustFeatures = [
  {
    icon: UserCheck,
    title: "Verified Agents",
    desc: "Every visa agent is reviewed and verified before operating on the platform.",
    tag: "Identity Checks",
    tag1: "Credential Checks",
  },
  {
    icon: Lock,
    title: "Milestone-Based Split Payments",
    desc: "Our payment infrastructure supports agreed service milestones and split-payment arrangements, helping travellers and independent professionals follow a clear payment schedule throughout their engagement.",
    tag: "Agreed Service Milestones",
  },
  {
    icon: Shield,
    title: "Secure Transactions",
    desc: "All payments and sensitive information are securely processed and protected.",
    tag: "Verified Payment Gateway",
  },
  {
    icon: ShieldCheck,
    title: "NDPA Compliance",
    desc: "Your personal data is handled according to NDPA compliance standards.",
    tag: "Data Protected",
    tag1: "NDPA Compliance",
  },
  {
    icon: MapPin,
    title: "Real-Time Tracking",
    desc: "Track visa progress, milestones and updates directly within the app.",
    tag: "Real-Time Tracking",
    tag1: "Visa Progress",
  },
  {
    icon: AlertTriangle,
    title: "Scam Detection",
    desc: "Every feature is designed to improve transparency, accountability and traveller safety.",
    tag: "Safety First",
  },
];

const faqs = [
  {
    q: "What is Visa Guard Africa?",
    a: "Visa Guard Africa is operated by Visa Guard Africa Technologies Limited. Our platform connects African travellers with verified independent visa professionals. We help reduce visa scams through professional verification, milestone-based payment administration, transparent application tracking, verified embassy resources and secure in-app communication. We do not issue visas, process visa applications or guarantee visa approvals.",
  },
  {
    q: "How does Visa Guard Africa work?",
    a: "Create an account, complete your identity verification and connect with an independent visa professional. Before any payment begins, you and the professional agree on the service scope, professional service fee and payment milestones. You then fund each milestone through the platform. Official government visa fees are separate and are paid directly through verified embassy or immigration portals.",
  },
  {
    q: "How are professionals verified?",
    a: "Every visa professional goes through a verification process before offering services on the platform. We check their identity, business information and other required documentation. Verification helps travellers make informed choices, but it is not a guarantee of a professional's performance or of any visa outcome.",
  },
  {
    q: "How does Visa Guard Africa's milestone-based payment process work?",
    a: "Visa Guard Africa supports milestone-based payment arrangements between travellers and independent visa professionals. Both parties agree on the service scope, professional service fee and payment milestones before the engagement begins. The traveller pays the applicable milestone amount, including VGA's 7.5% platform commission calculated on top of the professional's agreed fee. Once the applicable service milestone is completed, verified and approved in accordance with the platform's process, the corresponding payment is processed through the integrated payment arrangement.",
  },
  {
    q: "Who decides how many milestones a service has?",
    a: "The professional proposes the number of milestones based on the nature, complexity and expected duration of the service. This may be two, three, four or more. You review the proposed milestones and must agree to them before proceeding. Each milestone then follows the same process: it is funded, and the professional becomes eligible for payment when the corresponding work has been completed, verified and approved.",
  },
  {
    q: "How is Visa Guard Africa's platform commission calculated?",
    a: "Visa Guard Africa charges a 7.5% platform commission on top of the professional's agreed service fee. For example, if the professional's agreed service fee is ₦100,000, VGA's commission is ₦7,500, making the total payable amount ₦107,500. The professional remains entitled to the full agreed service fee of ₦100,000. Where the fee is divided into milestones, the commission is allocated proportionally across them, so the total never exceeds 7.5% of the agreed fee. It is not charged on embassy fees, government charges, tuition fees or other third-party expenses.",
  },
  {
    q: "What is the difference between the Clients Trust Account and the VGA business account?",
    a: "The Clients Trust Account is designated for processing and administering client payments under the platform's agreed milestone-based payment and refund arrangements. The VGA business account is designated for receiving the company's platform commission and other legitimate company revenue. Client service funds and refundable client balances are accounted for separately from VGA's company earnings.",
  },
  {
    q: "What happens if I have a dispute with my visa professional?",
    a: "You can report a disagreement, suspected fraudulent document, false representation, broken promise or failure to deliver an agreed service. VGA can suspend payment of the disputed amount while it investigates, considering evidence from both the traveller and the professional. Milestones that were properly delivered and approved are not automatically cancelled because another milestone is disputed. The purpose is to protect both travellers and legitimate professionals fairly.",
  },
  {
    q: "Do I get a refund if my visa is refused?",
    a: "Not automatically. Visa decisions are made by embassies and the relevant authorities, and a refusal does not by itself mean the professional failed to deliver. A professional remains entitled to the fees earned for milestones that were properly completed, verified and approved. Where there is evidence of forged documents, misrepresentation, false promises, misconduct or failure to deliver, VGA will investigate and apply the appropriate contractual remedies. Any uncompleted or unearned service amount is assessed under the agreed refund conditions.",
  },
  {
    q: "How are refunds processed?",
    a: "Refunds follow a documented process. Where an investigation finds that a refund is justified and it is approved, it is processed through the original payment route used by the traveller, subject to the payment provider's procedures. The amount depends on the circumstances, completed milestones, unearned service amounts, the applicable agreement and the investigation findings.",
  },
  {
    q: "Can a professional change the bank account that receives payments?",
    a: "Not on their own. Professionals receive eligible payments only through the bank account registered and verified during onboarding. To change it, they must submit a formal request to VGA explaining the reason. The company reviews and investigates the request before approving any change.",
  },
  {
    q: "Can I track my visa application progress?",
    a: "Yes. Your dashboard provides real-time updates throughout your visa journey, including document submissions, completed milestones, agent activities, important notifications, appointment reminders, and application status updates so you always know what comes next.",
  },
  {
    q: "Does Visa Guard Africa process visa applications?",
    a: "No. Visa Guard Africa is not a visa processing agency or embassy. We connect travellers with verified independent visa professionals, who remain responsible for delivering the services they agree to provide. We do not issue visas or guarantee visa approvals.",
  },
  {
    q: "How are official visa fees paid?",
    a: "Official government or embassy visa fees are paid directly by the traveller through verified government or embassy portals. Visa Guard Africa provides access to trusted links to help travellers avoid fraudulent websites and pay the appropriate government authority directly.",
  },
  {
    q: "Is my personal information secure?",
    a: "Protecting your information is one of our highest priorities. Visa Guard Africa uses industry-standard security measures, encrypted data transmission, secure authentication, and privacy practices designed to safeguard your personal information and application documents throughout your journey.",
  },
  {
    q: "Can I communicate with my visa professional on the platform?",
    a: "Yes. Travellers and verified visa professionals can communicate securely through the in-app messaging system, allowing conversations, document requests, and application updates to remain organized and accessible in one place.",
  },
];

const feeExample = [
  ["Professional's agreed service fee", "₦100,000"],
  ["VGA's 7.5% platform commission", "₦7,500"],
  ["Total payable by traveller", "₦107,500"],
];

function chunk<T>(items: T[], size: number): T[][] {
  if (size <= 0) return [items];
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    out.push(items.slice(i, i + size));
  }
  return out;
}

function HomePage() {
  const [download, setDownload] = useState(false);

  // Trust grid carousel state
  const [activeTrust, setActiveTrust] = useState(0);
  const [trustPerView, setTrustPerView] = useState(1);
  const touchStart = useRef<{ x: number } | null>(null);
  const autoTrustRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const trustPages = chunk(trustFeatures, trustPerView);
  const trustTotal = trustPages.length;
  const safeTrustIndex = Math.min(activeTrust, trustTotal - 1);

  const goToTrust = (index: number) =>
    setActiveTrust(((index % trustTotal) + trustTotal) % trustTotal);

  const startTrustAutoplay = () => {
    if (autoTrustRef.current) clearInterval(autoTrustRef.current);
    autoTrustRef.current = setInterval(() => {
      setActiveTrust((p) => (p + 1) % trustTotal);
    }, 4000);
  };

  useEffect(() => {
    const computeTrustPerView = () => {
      const w = window.innerWidth;
      if (w >= 1024) return 3;
      if (w >= 640) return 2;
      return 1;
    };
    const update = () => setTrustPerView(computeTrustPerView());
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    startTrustAutoplay();
    return () => {
      if (autoTrustRef.current) clearInterval(autoTrustRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trustTotal]);

  const handleTrustTouchStart = (e: React.TouchEvent) => {
    if (autoTrustRef.current) clearInterval(autoTrustRef.current);
    touchStart.current = { x: e.touches[0].clientX };
  };

  const handleTrustTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current) return;
    const dx = e.changedTouches[0].clientX - touchStart.current.x;
    const THRESHOLD = 40; // min px to count as an intentional swipe

    if (dx <= -THRESHOLD) {
      goToTrust(safeTrustIndex + 1);
    } else if (dx >= THRESHOLD) {
      goToTrust(safeTrustIndex - 1);
    }

    touchStart.current = null;
    startTrustAutoplay();
  };

  return (
    <PageLayout>
      {/* HERO */}
      <section className="bg-white md:bg-hero-cream">
        <div className="mx-auto grid max-w-7xl items-center md:text-start text-center gap-10 px-6 pt-18 md:grid-cols-2 md:py-24">
          <div className="space-y-3 sm:space-y-5">
            <Pill text="Protecting Africans From Visa Scams" />
            <h1 className="text-4xl tracking-tight text-balance sm:text-6xl font-bold leading-[1.15] sm:leading-[1.05] text-foreground md:text-7xl md:leading-[1.01] mx-auto max-w-88 sm:max-w-none">
              Protecting <span className="italic-serif text-primary">African Travellers</span>{" "}
              Through <span className="italic-serif text-primary">Trust</span>,{" "}
              <span className="italic-serif text-primary">Security</span>, and{" "}
              <span className="italic-serif text-primary">Transparency</span>.
            </h1>
            <p className="max-w-xl text-[.7rem] sm:text-sm md:text-sm text-muted-foreground">
              Visa Guard Africa connects travellers with verified independent visa professionals,
              milestone-based split payments, and trusted embassy resources, helping you verify
              before you pay and apply with confidence.
            </p>
            <WaitListPromo />
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setDownload(true)}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-xs sm:text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 w-full md:w-fit justify-center"
              >
                <Download className="h-4 w-4 tracking-tight" /> Download App
              </button>
              <Link
                to="/waitlist"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-6 py-3.5 text-xs sm:text-sm font-semibold transition hover:bg-accent justify-center w-full md:w-fit"
              >
                <Users className="h-4 w-4 tracking-tight" /> Join the Waitlist
              </Link>
            </div>
          </div>
          <div className="relative mb-2">
            <img
              src={worldMap}
              alt="App preview"
              className="mx-auto w-full max-w-1.5xl"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="overflow-hidden bg-primary py-4">
        <div className="flex">
          <div className="animate-marquee flex shrink-0 items-center gap-8 whitespace-nowrap">
            {Array(3)
              .fill(null)
              .map((_, i) => (
                <span
                  key={i}
                  className="flex tracking-tight items-center gap-1 text-xl text-primary-foreground"
                >
                  <span>Verification</span>
                  <span className="text-primary-foreground/40">·</span>
                  <span>Milestone-Based Split Payments</span>
                  <span className="text-primary-foreground/40">·</span>
                  <span>Transparent Tracking</span>
                  <span className="text-primary-foreground/40">·</span>
                  <span>Create A Safer Visa Experience</span>
                  <span className="text-primary-foreground/40">·</span>
                  <span>Verification</span>
                  <span className="text-primary-foreground/40">·</span>
                  <span>Milestone-Based Split Payments</span>
                  <span className="text-primary-foreground/40">·</span>
                  <span>Transparent Tracking</span>
                  <span className="text-primary-foreground/40">·</span>
                  <span>Create A Safer Visa Experience</span>
                  <span className="text-primary-foreground/40">·</span>
                  <span>Verification</span>
                  <span className="text-primary-foreground/40">·</span>
                  <span>Milestone-Based Split Payments</span>
                  <span className="text-primary-foreground/40">·</span>
                  <span>Transparent Tracking</span>
                  <span className="text-primary-foreground/40">·</span>
                  <span>Create A Safer Visa Experience</span>
                  <span className="text-primary-foreground/40">·</span>
                  <span>Verification</span>
                  <span className="text-primary-foreground/40">·</span>
                  <span>Milestone-Based Split Payments</span>
                  <span className="text-primary-foreground/40">·</span>
                  <span>Transparent Tracking</span>
                  <span className="text-primary-foreground/40">·</span>
                  <span>Create A Safer Visa Experience</span>
                  <span className="text-primary-foreground/40">·</span>
                </span>
              ))}
          </div>
        </div>
      </div>

      {/* TRAVEL SMARTER */}
      <section className="md:py-20 py-5">
        <div className="mx-auto max-w-7xl sm:px-6 px-2">
          <div className="text-center mt-4">
            <Pill text="Safer Visa Support" />
            <h2 className="text-3xl tracking-tight sm:text-3xl mt-3 font-extrabold md:text-4xl">
              Travel <span className="italic-serif text-primary font-semibold">Smarter</span> Travel{" "}
              <span className="italic-serif font-semibold text-primary">Protected.</span>
            </h2>
            <p className="sm:mt-4 text-muted-foreground text-[.7rem] sm:text-sm md:text-sm sm:px-0 px-6">
              From Verified Visa Support To Secure Travel Guidance, <br /> Visa Guard Africa Helps
              Travellers Move Forward With Greater Confidence & Protection.
            </p>
          </div>
          <div className="mt-5 sm:mt-12 grid gap-5 md:grid-cols-4 md:grid-rows-2">
            {/* Large plane - spans 1 col, 2 rows */}
            <div className="relative overflow-hidden rounded-2xl md:col-span-2 md:row-span-2">
              <img
                src={PlaneAir}
                alt="Plane"
                className="h-full min-h-64 w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black to-transparent" />
              <div className="absolute bottom-15 left-4 max-w-md text-white">
                <h3 className="text-2xl tracking-tight md:text-3xl font-bold">
                  Your Travel Protection Partner
                </h3>
                <p className="mt-2 text-sm md:text-sm text-white/80">
                  From Verified Visa Support To Secure Travel Guidance, Visa Guard Africa Helps
                  Travellers Move Forward With Greater Confidence & Protection.
                </p>
              </div>
            </div>

            {/* Trusted Platform - image card */}
            <div className="relative overflow-hidden rounded-2xl md:row-span-1">
              <img
                src={handShake}
                alt="Trusted Platform"
                className="h-full min-h-48 w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black to-transparent" />
              <div className="absolute bottom-10 left-2.5 text-white">
                <h3 className="text-2xl tracking-tight md:text-3xl font-bold">
                  Trusted Platform
                </h3>
                <p className="mt-1 text-sm md:text-sm text-white/80">
                  Built Around Transparency, Accountability, And Traveller Protection.
                </p>
              </div>
            </div>

            {/* Verified Agents - image card */}
            <div className="relative overflow-hidden rounded-2xl md:row-span-1">
              <img
                src={verified}
                alt="Verified Agents"
                className="h-full min-h-48 w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black to-transparent" />
              <div className="absolute bottom-10 left-2.5 text-white">
                <h3 className="text-2xl tracking-tight md:text-3xl font-bold">
                  Verified Agents
                </h3>
                <p className="mt-1 text-sm md:text-sm text-white/80">
                  Get Professional Assistance for a Safer, Secure, and Transparent Visa Application
                  Process.
                </p>
              </div>
            </div>

            {/* Global Travel - spans 2 cols */}
            <div className="relative overflow-hidden rounded-2xl md:col-span-2">
              <img
                src={planeSky}
                alt="Global Travel"
                className="h-full min-h-48 w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black to-transparent" />
              <div className="absolute bottom-15 left-4 text-white">
                <h3 className="text-2xl tracking-tight md:text-3xl font-bold">Global Travel</h3>
                <p className="mt-1 text-sm md:text-sm text-white/80">
                  Explore International Opportunities With <br /> Safer And More Trusted Travel
                  Support.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST GRID */}
      <section className="bg-accent/40 md:py-20 py-5">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="text-center">
            <h2 className="text-3xl mt-7 tracking-tight sm:text-3xl font-extrabold md:text-4xl">
              Built Around <span className="italic-serif text-primary">Trust</span> &{" "}
              <span className="italic-serif text-primary">Protection</span>
            </h2>
            <p className="sm:mt-3 text-[.7rem] sm:text-sm md:text-sm mx-auto max-w-md text-muted-foreground capitalize">
              Visa Guard Africa combines verification, milestone-based split payments, and
              transparent tracking to create a safer visa experience for Africans.
            </p>
          </div>

          {/* Sliding carousel - same behaviour across every screen size, no stacking */}
          <div
            className="relative mt-12"
            onMouseEnter={() => {
              if (autoTrustRef.current) clearInterval(autoTrustRef.current);
            }}
            onMouseLeave={startTrustAutoplay}
          >
            <div
              className="overflow-hidden touch-pan-y select-none"
              onTouchStart={handleTrustTouchStart}
              onTouchEnd={handleTrustTouchEnd}
            >
              <div
                className="flex"
                style={{
                  transform: `translateX(-${safeTrustIndex * 100}%)`,
                  transition: "transform 0.6s cubic-bezier(0.4,0,0.2,1)",
                }}
              >
                {trustPages.map((group, i) => (
                  <div key={i} className="w-full shrink-0 px-1.5">
                    <div
                      className="grid gap-5"
                      style={{
                        gridTemplateColumns: `repeat(${trustPerView}, minmax(0, 1fr))`,
                      }}
                    >
                      {group.map((f) => (
                        <div
                          key={f.title}
                          className="relative flex h-full min-h-54 flex-col rounded-2xl border border-border bg-background p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/10 hover:shadow-sm"
                        >
                          <TrustCard f={f} />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {trustTotal > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => goToTrust(safeTrustIndex - 1)}
                  aria-label="Previous"
                  className="absolute left-0 top-1/2 z-10 hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background text-muted-foreground shadow-md transition hover:border-primary/40 hover:text-primary sm:flex"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => goToTrust(safeTrustIndex + 1)}
                  aria-label="Next"
                  className="absolute right-0 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full border border-border bg-background text-muted-foreground shadow-md transition hover:border-primary/40 hover:text-primary sm:flex"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          {trustTotal > 1 && (
            <div className="mt-8 flex items-center justify-center gap-2">
              {trustPages.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goToTrust(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={i === safeTrustIndex}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === safeTrustIndex
                      ? "w-6 bg-primary"
                      : "w-2 bg-border hover:bg-muted-foreground/40"
                  }`}
                />
              ))}
            </div>
          )}

          <div className="mx-auto mt-10 max-w-3xl text-center">
            <h3 className="text-xl font-bold tracking-tight text-balance md:text-2xl">
              Milestone-Based Payment Administration
            </h3>
            <p className="mt-3 text-[.7rem] leading-relaxed text-muted-foreground sm:text-sm">
              Visa Guard Africa facilitates milestone-based payment arrangements between travellers
              and verified independent visa professionals. Travellers and professionals agree on the
              service scope, professional fee and payment milestones before payments begin. Payments
              are processed through our integrated payment infrastructure in line with the agreed
              milestones and applicable completion and approval procedures.
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="md:py-20 py-5">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 md:grid-cols-2">
          <div>
            <h2 className="text-3xl tracking-tight text-balance mt-7 sm:text-3xl font-extrabold md:text-4xl">
              How It <span className="italic-serif text-primary">Works</span>
            </h2>
            <p className="text-[.7rem] sm:mt-3 sm:text-sm md:text-sm text-muted-foreground capitalize">
              A simple, transparent, and secure process designed to protect travellers from visa
              fraud.
            </p>
            <ol className="mt-8 space-y-5">
              {[
                ["Find a Verified Agent", "Connect with a vetted professional who matches your visa goal."],
                [
                  "Pay Through Agreed Service Milestones",
                  "Agree on the service fee and milestones with your selected independent professional. Fund each agreed milestone, and the corresponding payment is processed through our integrated payment arrangement when the applicable service milestone has been completed, verified and approved.",
                ],
                ["Track Your Progress", "Follow real-time progress on your application."],
                ["Receive Your Visa Decision", "The embassy or relevant authority makes the final decision."],
                ["Continue Your Journey", "Access trusted embassy and airline resources for your trip."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-4 items-center">
                  <span className="grid sm:h-9 sm:w-9 h-7 w-7 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                  <div>
                    <h4 className="font-semibold tracking-tight text-sm sm:text-base">{t}</h4>
                    <p className="text-[.7rem] sm:text-sm text-muted-foreground">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative overflow-hidden rounded-3xl hidden md:flex">
            <img src={sidedisplay} alt="" className="h-120 w-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-linear-to-t from-black via-black/30 to-transparent" />
            <div className="absolute bottom-15 left-8 right-8 text-white">
              <h3 className="md:text-3xl tracking-tight text-xl font-extrabold">
                Verified, Trusted, Secured.
              </h3>
              <p className="mt-2 text-sm text-white/80">
                Travellers and independent professionals agree on the service scope, fee and
                milestones before any payment begins, so both sides know what to expect.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROFESSIONAL DIRECTORY */}
      <section className="bg-accent/40 md:py-20 py-5">
        <div className="mx-auto max-w-7xl px-6 text-center sm:text-start">
          <h2 className="mt-5 text-2xl tracking-tight text-balance sm:text-3xl font-extrabold md:text-4xl">
            Our <span className="italic-serif text-primary">Verified</span> Professional Directory
          </h2>
          <div className="mt-6 flex flex-col items-center gap-4 rounded-2xl border border-border bg-background p-6 sm:flex-row sm:p-8">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-primary/90 text-white">
              <UserCheck className="h-6 w-6" />
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
              We are currently onboarding and verifying credible visa and travel-support
              professionals. Our professional directory will be updated as qualified professionals
              complete our verification process.
            </p>
          </div>
          <Link to="/process">
            <button className="mt-8 rounded-lg bg-primary px-6 py-3 text-xs md:text-sm w-full md:w-fit font-semibold text-primary-foreground hover:bg-primary/90">
              View Our Process
            </button>
          </Link>
        </div>
      </section>

      {/* PAYMENTS BLOCK */}
      <section className="md:pt-20 pt-20 md:bg-accent/50 mx-5 md:mx-0">
        <div className="mx-auto grid max-w-7xl items-center gap-10 rounded-3xl bg-accent/50 md:bg-transparent pt-10 px-6 md:grid-cols-2 md:pt-16 justify-center text-center md:text-start">
          <div>
            <h2 className="text-2xl sm:text-3xl tracking-tight text-balance font-extrabold md:text-5xl">
              Your Payments Follow{" "}
              <span className="italic-serif text-primary">Agreed Service Milestones</span>
            </h2>
            <p className="md:mt-3 text-[.7rem] sm:text-xs md:text-sm leading-relaxed text-balance text-muted-foreground">
              Before payment begins, travellers and independent professionals agree on the services
              to be delivered, the professional service fee and the payment milestones. VGA's 7.5%
              platform commission is calculated separately on top of the agreed professional service
              fee. Payments are processed through the platform's integrated payment arrangement in
              accordance with the applicable milestone completion and approval procedures.
            </p>
            <dl className="mt-5 divide-y divide-border rounded-xl border border-border bg-background px-4 text-start text-xs sm:text-sm">
              {feeExample.map(([label, amount], i) => (
                <div
                  key={label}
                  className={`flex items-center justify-between gap-4 py-3 ${
                    i === feeExample.length - 1 ? "font-bold text-primary" : "text-foreground"
                  }`}
                >
                  <dt>{label}</dt>
                  <dd className="shrink-0 font-semibold">{amount}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-start text-[.7rem] text-muted-foreground sm:text-xs">
              Example only. The professional receives the full ₦100,000.{" "}
              <Link
                to="/legal"
                search={{ tab: "payment-protection" }}
                className="font-semibold text-primary underline underline-offset-2"
              >
                Read how payments, disputes and refunds work
              </Link>
            </p>
            <button
              onClick={() => setDownload(true)}
              className="mt-2 sm:mt-6 rounded-lg bg-primary px-12 py-3 text-xs sm:text-sm text-primary-foreground hover:bg-primary/90"
            >
              Learn More
            </button>
          </div>
          <img src={singlePhone} alt="" className="mx-auto me-5 w-full max-w-md" loading="lazy" />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6 text-center sm:text-start">
          {/* <Pill text="Frequently Asked Questions" /> */}
          <h2 className="mt-2 text-center text-balance text-3xl tracking-tight sm:text-3xl font-extrabold md:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="sm:mt-4 text-[.7rem] text-balance mt-2 sm:text-sm md:text-sm text-center text-muted-foreground">
            Browse the Most Frequent Questions From Travellers & Agents Using the Visa Guard
            Application
          </p>
          <div className="mt-3 sm:mt-10 space-y-3">
            {faqs.map((f, i) => (
              <FaqItem key={i} {...f} defaultOpen={i === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-footer mx-5 sm:rounded-none rounded-md sm:mx-0 mb-20 py-10 sm:py-20 text-white">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-2xl sm:text-3xl tracking-tight font-extrabold md:text-4xl">
            Start Your Visa Journey Safely
          </h2>
          <p className="mt-3 mb-1 text-[.7rem] sm:text-xs md:text-sm text-white/70">
            Find verified visa professionals and manage your applications with greater confidence.
          </p>
          <WaitListPromo centered />
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => setDownload(true)}
              className="rounded-lg bg-white px-6 py-3 text-xs sm:text-sm font-semibold text-foreground w-full md:w-fit"
            >
              Download the App
            </button>
            <Link
              to="/waitlist"
              className="flex justify-center items-center gap-2 rounded-lg border border-white/30 px-6 py-3 text-xs sm:text-sm font-semibold text-white  w-full md:w-fit hover:bg-white/10"
            >
              <Users className="h-4 w-4" /> Join Waitlist
            </Link>
          </div>
        </div>
      </section>

      <DownloadAppDialog open={download} onOpenChange={setDownload} />
    </PageLayout>
  );
}

function FaqItem({ q, a, defaultOpen }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div className="">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between text-sm sm:text-sm gap-6 p-3 sm:p-5 text-left bg-[#F3F3F4] rounded-md mb-1"
      >
        <span className="font-medium">{q}</span>
        {open ? (
          <Minus className={`h-3 w-3 text-muted-foreground transition`} />
        ) : (
          <Plus className={`h-3 w-3 text-muted-foreground transition`} />
        )}
      </button>
      {open && (
        <p className="text-[.7rem] sm:text-sm text-muted-foreground text-start p-4 bg-[#f7f7f7] rounded-md ">
          {a}
        </p>
      )}
    </div>
  );
}

function TrustCard({ f }: { f: (typeof trustFeatures)[0] }) {
  return (
    <div className="flex h-full flex-col">
      <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/90 text-white">
        <f.icon color="#fff" className="h-5 w-5" />
      </div>
      <h3 className="mt-4 text-lg font-bold">{f.title}</h3>
      <p className="mt-1.5 text-sm text-muted-foreground">{f.desc}</p>

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
        <span className="flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-[.65rem] font-medium text-primary md:text-xs">
          <CircleCheckBig size={10} /> {f.tag}
        </span>
        {f.tag1 && (
          <span className="flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-[.65rem] font-medium text-primary md:text-xs">
            <CircleCheckBig size={10} /> {f.tag1}
          </span>
        )}
      </div>
    </div>
  );
}
