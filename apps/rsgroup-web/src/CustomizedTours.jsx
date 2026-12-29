import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  Compass,
  MapPin,
  Clock,
  Users,
  Calendar,
  Phone,
  Mail,
  MessageSquare,
  ArrowRight,
  X,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { WHATSAPP_NUMBER } from "@/lib/config";

// Structured featured tour itineraries — easy to expand or update anytime
export const FEATURED_TOURS = [
  {
    id: "kumaon-tour",
    title: "Kumaon Tour",
    subtitle: "Lakes, Hill Stations & Heritage Temples",
    duration: "5–7 Days (Customizable)",
    region: "Nainital, Mukteshwar, Almora & Ranikhet",
    image: "/tour_kumaon.jpg",
    short_description:
      "Explore Nainital, Mukteshwar, Almora, Ranikhet, and other beautiful destinations.",
    highlights: [
      "Boating at Naini Lake & Naina Devi Temple darshan",
      "Chauli Ki Jali cliff views & orchards in Mukteshwar",
      "Kasar Devi Temple, Binsar & Almora cultural heritage",
      "Chaubatia Gardens, Jhula Devi Temple & pine trails in Ranikhet",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Nainital & Lake Exploration",
        details:
          "Pickup from Kathgodam Railway Station and scenic drive to Nainital. Check in, enjoy evening boating on Naini Lake, visit Naina Devi Temple, and stroll along Mall Road.",
      },
      {
        day: 2,
        title: "Nainital Sightseeing & Bhimtal / Sattal",
        details:
          "Visit Snow View Point, Eco Cave Gardens, and the serene lake circuit of Bhimtal, Naukuchiatal, and Sattal.",
      },
      {
        day: 3,
        title: "Nainital to Mukteshwar",
        details:
          "Drive through oak and fruit orchards to Mukteshwar. Visit Mukteshwar Dham and Chauli Ki Jali for panoramic Trishul & Nanda Devi views.",
      },
      {
        day: 4,
        title: "Mukteshwar to Almora & Kasar Devi",
        details:
          "Head to Almora's cultural heartland. Explore Kasar Devi Temple, Bright End Corner sunset, and local Kumaoni markets.",
      },
      {
        day: 5,
        title: "Almora to Ranikhet & Departure",
        details:
          "Visit Ranikhet's Chaubatia Orchards, Golf Course, and Jhula Devi Temple before evening drop at Kathgodam.",
      },
    ],
  },
  {
    id: "panch-kedar-yatra",
    title: "Panch Kedar Yatra",
    subtitle: "Sacred Five Shrines of Lord Shiva",
    duration: "12 Days / 11 Nights (Customizable)",
    region: "Kedarnath, Madhyamaheshwar, Tungnath, Rudranath & Kalpeshwar",
    image: "/panch_kedar_collage.jpg",
    short_description:
      "A spiritual journey through the five sacred Kedar temples.",
    detailUrl: "/treks/panch-kedar-yatra",
    highlights: [
      "Complete darshan of all 5 Panch Kedar shrines in one circuit",
      "Kedarnath (Hump), Madhyamaheshwar (Navel), Tungnath (Arms)",
      "Rudranath (Face) & Kalpeshwar (Hair/Jata) cave shrines",
      "Alpine bugyals of Chopta, Chandrashila & Pitra Dhar",
    ],
    itinerary: [
      {
        day: 1,
        title: "Rishikesh / Haridwar to Guptkashi / Sitapur",
        details:
          "Scenic drive along the Ganga and Alaknanda valleys via Devprayag and Rudraprayag.",
      },
      {
        day: 2,
        title: "Kedarnath Dham Darshan (1st Kedar)",
        details:
          "Trek from Gaurikund to Kedarnath Temple for evening Aarti and darshan amidst snow-capped peaks.",
      },
      {
        day: 3,
        title: "Madhyamaheshwar Yatra (2nd Kedar)",
        details:
          "Journey via Ransi & Bantoli through lush mountain valleys to the sacred Madhyamaheshwar shrine.",
      },
      {
        day: 4,
        title: "Tungnath Temple (3rd Kedar) via Chopta",
        details:
          "Trek from Chopta meadows to the world's highest Shiva temple at Tungnath (12,073 ft).",
      },
      {
        day: 5,
        title: "Rudranath (4th Kedar) & Kalpeshwar (5th Kedar)",
        details:
          "Traverse Panar Bugyal to Rudranath cave shrine, then descend to Urgam Valley for Kalpeshwar darshan before returning to Rishikesh.",
      },
    ],
  },
  {
    id: "char-dham-yatra",
    title: "Char Dham Yatra",
    subtitle: "The Ultimate Himalayan Pilgrimage Circuit",
    duration: "10–12 Days (Customizable)",
    region: "Yamunotri, Gangotri, Kedarnath & Badrinath",
    image: "/tour_chardham.jpg",
    short_description:
      "Explore Yamunotri, Gangotri, Kedarnath, and Badrinath.",
    highlights: [
      "Yamunotri Dham — Source of the sacred Yamuna River",
      "Gangotri Dham — Origin shrine of Maa Ganga in Uttarkashi",
      "Kedarnath Dham — One of the 12 sacred Jyotirlingas",
      "Badrinath Dham — Sacred abode of Lord Vishnu & Mana Village",
    ],
    itinerary: [
      {
        day: 1,
        title: "Haridwar / Rishikesh to Barkot (Yamunotri Base)",
        details:
          "Scenic drive via Mussoorie and Kempty Falls along the Yamuna valley to Barkot.",
      },
      {
        day: 2,
        title: "Yamunotri Dham Darshan",
        details:
          "Drive to Janki Chatti and trek 6 km to Yamunotri Temple for Surya Kund and Divya Shila darshan.",
      },
      {
        day: 3,
        title: "Uttarkashi & Gangotri Dham",
        details:
          "Drive along the Bhagirathi River through Harsil Valley to Gangotri Temple for holy Ganga Aarti.",
      },
      {
        day: 4,
        title: "Guptkashi to Kedarnath Dham",
        details:
          "Travel toward Mandakini valley and trek from Gaurikund to Kedarnath Temple.",
      },
      {
        day: 5,
        title: "Badrinath Dham & Mana Village",
        details:
          "Drive via Joshimath to Badrinath Temple, Tapt Kund, and India's first village Mana before returning to Rishikesh / Haridwar.",
      },
    ],
  },
];

function CustomizedTours() {
  const navigate = useNavigate();
  const formRef = useRef(null);
  const [selectedTour, setSelectedTour] = useState(null);
  const [formError, setFormError] = useState("");
  const [formData, setFormData] = useState({
    fullName: "",
    destination: "",
    duration: "",
    travellers: "",
    startDate: "",
    contactNumber: "",
    email: "",
    requirements: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormError("");
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCustomizeTour = (tourTitle) => {
    setSelectedTour(null);
    setFormData((prev) => ({
      ...prev,
      destination: tourTitle,
    }));
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const fullName = formData.fullName.trim();
    const destination = formData.destination.trim();
    const duration = Number(formData.duration);
    const travellers = Number(formData.travellers);
    const startDate = formData.startDate;
    const contactDigits = formData.contactNumber.replace(/\D/g, "");
    const email = formData.email.trim();
    const requirements = formData.requirements.trim();

    if (!fullName) {
      setFormError("Please enter your full name.");
      return;
    }
    if (!destination) {
      setFormError("Please enter your preferred destination.");
      return;
    }
    if (!duration || duration < 1) {
      setFormError("Please enter a valid travel duration (minimum 1 day).");
      return;
    }
    if (!travellers || travellers < 1) {
      setFormError("Please enter the number of travellers (minimum 1).");
      return;
    }
    if (!startDate) {
      setFormError("Please select your preferred travel start date.");
      return;
    }
    if (contactDigits.length < 10) {
      setFormError("Please enter a valid 10-digit contact number.");
      return;
    }

    const lines = [
      "Hello RS Group Uttarakhand! I would like to plan a *Customized Tour*.",
      "",
      `*Full Name:* ${fullName}`,
      `*Preferred Destination:* ${destination}`,
      `*Travel Duration:* ${duration} ${duration === 1 ? "Day" : "Days"}`,
      `*Number of Travellers:* ${travellers}`,
      `*Preferred Start Date:* ${startDate}`,
      `*Contact Number:* ${formData.contactNumber.trim()}`,
    ];

    if (email) {
      lines.push(`*Email Address:* ${email}`);
    }
    if (requirements) {
      lines.push(`*Additional Requirements:* ${requirements}`);
    }

    lines.push("", "Please share a customized itinerary and quote. Thank you!");

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen w-full bg-[#f4ede1] text-[#2b241d] overflow-x-clip">
      {/* Hero Section */}
      <section className="relative bg-[#efe5d5] pt-36 pb-20 sm:pt-44 sm:pb-24 text-center overflow-hidden border-b border-[#2b241d]/12">
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
          <img
            src="/category_customized_tours.jpg"
            alt="Customized Tours in Uttarakhand"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 z-10"
            style={{
              background:
                "linear-gradient(to bottom, rgba(244, 237, 225, 0.72) 0%, rgba(244, 237, 225, 0.88) 100%)",
            }}
          />
        </div>

        <div className="relative z-20 max-w-4xl mx-auto px-5 sm:px-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-[#f25b23]/30 text-xs sm:text-sm font-semibold text-[#2b241d] mb-5 shadow-sm">
            <Compass className="w-4 h-4 text-[#f25b23]" />
            Tailor-Made Uttarakhand Expeditions
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ textWrap: "balance" }}
            className="text-3xl sm:text-5xl md:text-6xl font-display font-semibold text-[#2b241d] tracking-tight mb-5"
          >
            Customized Tours in{" "}
            <span className="text-[#f25b23]">Uttarakhand</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            style={{ textWrap: "balance" }}
            className="max-w-2xl mx-auto text-base sm:text-xl text-[#2b241d]/85 font-semibold leading-relaxed mb-8"
          >
            “Every traveller has a different dream. Tell us yours, and let us
            create a journey that perfectly matches your plans.”
          </motion.p>

          <button
            onClick={() =>
              formRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              })
            }
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#f25b23] hover:bg-[#2b241d] text-white font-semibold text-sm sm:text-base shadow-lg transition-all duration-200 active:scale-95"
          >
            <Sparkles className="w-4 h-4" />
            Plan Your Custom Trip
          </button>
        </div>
      </section>

      {/* Featured Tour Itineraries */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl sm:text-4xl font-display font-semibold text-[#2b241d] tracking-tight flex items-center gap-2.5">
              <Compass className="w-7 h-7 text-[#f25b23] shrink-0" />
              Featured Tour Itineraries
            </h2>
            <p className="text-[#6f6357] mt-2 text-sm sm:text-base font-medium">
              Explore our popular curated circuits — every route can be tailored
              to your dates and group size.
            </p>
          </div>
        </div>

        <hr className="border-0 h-[1px] bg-[#2b241d]/12 rounded-full mb-10" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {FEATURED_TOURS.map((tour, idx) => (
            <motion.article
              key={tour.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl overflow-hidden border border-[#2b241d]/12 hover:border-[#f25b23]/40 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="relative h-52 overflow-hidden group">
                <img
                  src={tour.image}
                  alt={tour.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2b241d]/75 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 px-3 py-1 rounded-full bg-white/90 text-[#2b241d] text-xs font-semibold shadow-sm">
                  {tour.duration}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between space-y-5">
                <div>
                  <h3 className="text-xl font-display font-semibold text-[#2b241d] mb-1">
                    {tour.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#f25b23] mb-3 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{tour.region}</span>
                  </p>
                  <p className="text-sm sm:text-[15px] text-[#6f6357] leading-relaxed font-medium">
                    {tour.short_description}
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    onClick={() => setSelectedTour(tour)}
                    className="group flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#f25b23] hover:bg-[#2b241d] text-white font-semibold text-sm transition-all duration-200 active:scale-95"
                  >
                    View Itinerary
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Custom Tour Enquiry Form */}
      <section
        ref={formRef}
        className="max-w-4xl mx-auto px-5 sm:px-8 pb-20 pt-4 scroll-mt-24"
      >
        <div className="bg-white rounded-3xl border border-[#2b241d]/12 shadow-xl shadow-[rgba(43,36,29,0.08)] p-6 sm:p-10">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl sm:text-4xl font-display font-semibold text-[#2b241d] tracking-tight mb-3">
              Plan Your Own{" "}
              <span className="text-[#f25b23]">Customized Tour</span>
            </h2>
            <p className="text-sm sm:text-base text-[#6f6357] leading-relaxed font-medium">
              “Have a destination in mind? Whether you want to explore Kumaon,
              Garhwal, spiritual destinations, hidden villages, or any other
              part of Uttarakhand, we will help you plan your perfect trip.”
            </p>
          </div>

          {formError && (
            <div className="mb-6 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
              {formError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-[#2b241d] mb-1.5">
                  Full Name <span className="text-[#f25b23]">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full bg-[#f4ede1]/70 border border-[#2b241d]/15 rounded-xl px-4 py-3 text-sm text-[#2b241d] placeholder-[#6f6357]/60 focus:outline-none focus:ring-2 focus:ring-[#f25b23]/25 focus:border-[#f25b23] transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#2b241d] mb-1.5">
                  Preferred Destination <span className="text-[#f25b23]">*</span>
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-[#f25b23] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    name="destination"
                    required
                    value={formData.destination}
                    onChange={handleChange}
                    placeholder="e.g., Kumaon, Munsiyari, Char Dham, Nainital"
                    className="w-full bg-[#f4ede1]/70 border border-[#2b241d]/15 rounded-xl pl-10 pr-4 py-3 text-sm text-[#2b241d] placeholder-[#6f6357]/60 focus:outline-none focus:ring-2 focus:ring-[#f25b23]/25 focus:border-[#f25b23] transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#2b241d] mb-1.5">
                  Travel Duration (Days) <span className="text-[#f25b23]">*</span>
                </label>
                <div className="relative">
                  <Clock className="w-4 h-4 text-[#f25b23] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="number"
                    name="duration"
                    min="1"
                    required
                    value={formData.duration}
                    onChange={handleChange}
                    placeholder="Number of days (e.g., 5)"
                    className="w-full bg-[#f4ede1]/70 border border-[#2b241d]/15 rounded-xl pl-10 pr-4 py-3 text-sm text-[#2b241d] placeholder-[#6f6357]/60 focus:outline-none focus:ring-2 focus:ring-[#f25b23]/25 focus:border-[#f25b23] transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#2b241d] mb-1.5">
                  Number of Travellers <span className="text-[#f25b23]">*</span>
                </label>
                <div className="relative">
                  <Users className="w-4 h-4 text-[#f25b23] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="number"
                    name="travellers"
                    min="1"
                    required
                    value={formData.travellers}
                    onChange={handleChange}
                    placeholder="e.g., 4"
                    className="w-full bg-[#f4ede1]/70 border border-[#2b241d]/15 rounded-xl pl-10 pr-4 py-3 text-sm text-[#2b241d] placeholder-[#6f6357]/60 focus:outline-none focus:ring-2 focus:ring-[#f25b23]/25 focus:border-[#f25b23] transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#2b241d] mb-1.5">
                  Preferred Travel Start Date{" "}
                  <span className="text-[#f25b23]">*</span>
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-[#f25b23] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="date"
                    name="startDate"
                    required
                    value={formData.startDate}
                    onChange={handleChange}
                    className="w-full bg-[#f4ede1]/70 border border-[#2b241d]/15 rounded-xl pl-10 pr-4 py-3 text-sm text-[#2b241d] focus:outline-none focus:ring-2 focus:ring-[#f25b23]/25 focus:border-[#f25b23] transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#2b241d] mb-1.5">
                  Contact Number <span className="text-[#f25b23]">*</span>
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#f25b23] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="tel"
                    name="contactNumber"
                    required
                    value={formData.contactNumber}
                    onChange={handleChange}
                    placeholder="10-digit WhatsApp / Mobile number"
                    className="w-full bg-[#f4ede1]/70 border border-[#2b241d]/15 rounded-xl pl-10 pr-4 py-3 text-sm text-[#2b241d] placeholder-[#6f6357]/60 focus:outline-none focus:ring-2 focus:ring-[#f25b23]/25 focus:border-[#f25b23] transition"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#2b241d] mb-1.5">
                Email Address <span className="text-[#6f6357] font-normal">(optional)</span>
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#f25b23] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="yourname@example.com"
                  className="w-full bg-[#f4ede1]/70 border border-[#2b241d]/15 rounded-xl pl-10 pr-4 py-3 text-sm text-[#2b241d] placeholder-[#6f6357]/60 focus:outline-none focus:ring-2 focus:ring-[#f25b23]/25 focus:border-[#f25b23] transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#2b241d] mb-1.5">
                Additional Requirements{" "}
                <span className="text-[#6f6357] font-normal">(optional)</span>
              </label>
              <div className="relative">
                <MessageSquare className="w-4 h-4 text-[#f25b23] absolute left-3.5 top-3.5 pointer-events-none" />
                <textarea
                  name="requirements"
                  rows="4"
                  value={formData.requirements}
                  onChange={handleChange}
                  placeholder="Hotel preference, pickup city (Kathgodam/Dehradun/Delhi), senior citizens/kids, special occasions, or specific places..."
                  className="w-full bg-[#f4ede1]/70 border border-[#2b241d]/15 rounded-xl pl-10 pr-4 py-3 text-sm text-[#2b241d] placeholder-[#6f6357]/60 focus:outline-none focus:ring-2 focus:ring-[#f25b23]/25 focus:border-[#f25b23] transition"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#f25b23] to-[#f25b23] hover:from-[#2b241d] hover:to-[#2b241d] text-white font-semibold text-base shadow-lg transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-2"
            >
              Submit Enquiry on WhatsApp
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        </div>
      </section>

      {/* Itinerary Preview Modal */}
      <AnimatePresence>
        {selectedTour && (
          <div
            onClick={() => setSelectedTour(null)}
            className="fixed inset-0 bg-black/45 backdrop-blur-sm z-[999] flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#f4ede1] border border-[#2b241d]/15 rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl"
            >
              <div className="relative h-48 sm:h-56">
                <img
                  src={selectedTour.image}
                  alt={selectedTour.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2b241d]/85 via-[#2b241d]/30 to-transparent" />
                <button
                  onClick={() => setSelectedTour(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white transition"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-6 right-6 text-white">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#f25b23] bg-white/95 px-2.5 py-0.5 rounded-full">
                    {selectedTour.duration}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-display font-semibold mt-2">
                    {selectedTour.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/90">
                    {selectedTour.region}
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <h4 className="text-lg font-display font-semibold text-[#2b241d] mb-3">
                    Tour Highlights
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedTour.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-[#2b241d]/90"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#f25b23] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-display font-semibold text-[#2b241d] mb-3">
                    Suggested Itinerary Outline
                  </h4>
                  <div className="space-y-3">
                    {selectedTour.itinerary.map((step) => (
                      <div
                        key={step.day}
                        className="bg-white rounded-xl border border-[#2b241d]/10 p-4"
                      >
                        <p className="font-display font-semibold text-[#2b241d] text-sm sm:text-base">
                          <span className="text-[#f25b23]">Day {step.day}:</span>{" "}
                          {step.title}
                        </p>
                        <p className="text-xs sm:text-sm text-[#6f6357] mt-1 leading-relaxed">
                          {step.details}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    onClick={() => handleCustomizeTour(selectedTour.title)}
                    className="flex-1 py-3 px-5 rounded-xl bg-[#f25b23] hover:bg-[#2b241d] text-white font-semibold text-sm transition-all active:scale-95 flex items-center justify-center gap-2"
                  >
                    Customize This Tour
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  {selectedTour.detailUrl && (
                    <button
                      onClick={() => {
                        setSelectedTour(null);
                        navigate(selectedTour.detailUrl);
                      }}
                      className="py-3 px-5 rounded-xl border border-[#2b241d]/20 bg-white hover:bg-[#efe5d5] text-[#2b241d] font-semibold text-sm transition-all active:scale-95"
                    >
                      View Full Details
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default CustomizedTours;
