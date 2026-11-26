import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const domesticPackages = [
  {
    name: "Kashmir Paradise",
    location: "Kashmir, India",
    image: "/images/kashmir.jpg",
    badge: "Mountain escape",
    duration: "Custom itinerary",
    description: "Explore Srinagar, Gulmarg and Pahalgam with a houseboat stay, Himalayan scenery and scenic local transfers.",
    highlights: ["Srinagar", "Gulmarg", "Pahalgam"]
  },
  {
    name: "Manali Hills",
    location: "Manali, Himachal Pradesh",
    image: "/images/manali.jpg",
    badge: "Hill holiday",
    duration: "Custom itinerary",
    description: "Enjoy Manali's mountain roads, Solang Valley, snowy viewpoints and traditional Himachali surroundings.",
    highlights: ["Solang Valley", "Mountain views", "Local sightseeing"]
  },
  {
    name: "Ladakh Expedition",
    location: "Ladakh, India",
    image: "/images/ladakh.jpg",
    badge: "Adventure",
    duration: "Custom itinerary",
    description: "Discover dramatic high-altitude landscapes, monasteries and Pangong or Nubra style journeys with acclimatization support.",
    highlights: ["Monasteries", "High-altitude lakes", "Adventure"]
  },
  {
    name: "Kerala Backwaters",
    location: "Kerala, India",
    image: "/images/kerala.jpg",
    badge: "Nature & wellness",
    duration: "Custom itinerary",
    description: "Experience Munnar greenery, Alleppey backwaters, traditional culture and relaxing coastal stays.",
    highlights: ["Backwaters", "Munnar", "Houseboat"]
  },
  {
    name: "Goa Beach Break",
    location: "Goa, India",
    image: "/images/goa.jpg",
    badge: "Beach holiday",
    duration: "Custom itinerary",
    description: "Plan a relaxed beach holiday with coastal sightseeing, water activities, nightlife and resort stays.",
    highlights: ["Beaches", "Water sports", "Resort stays"]
  },
  {
    name: "Andaman Islands",
    location: "Andaman & Nicobar Islands",
    image: "/images/andaman.jpg",
    badge: "Island escape",
    duration: "Custom itinerary",
    description: "Discover turquoise beaches, island hopping, Port Blair, Havelock and Neil Island experiences.",
    highlights: ["Havelock", "Neil Island", "Island hopping"]
  },
  {
    name: "Magical Meghalaya",
    location: "Meghalaya, India",
    image: "/images/meghalaya.jpg",
    badge: "Nature trail",
    duration: "Custom itinerary",
    description: "Explore Shillong, Cherrapunji, living root bridges and waterfalls in India's cloud-kissed northeast.",
    highlights: ["Shillong", "Waterfalls", "Root bridges"]
  },
  {
    name: "Sikkim Himalayan Journey",
    location: "Sikkim, India",
    image: "/images/sikkim.jpg",
    badge: "Mountain retreat",
    duration: "Custom itinerary",
    description: "Visit Gangtok and nearby Himalayan viewpoints with monasteries, mountain scenery and local culture.",
    highlights: ["Gangtok", "Monasteries", "Mountain views"]
  },
  {
    name: "Royal Rajasthan",
    location: "Rajasthan, India",
    image: "/images/rajasthan.jpg",
    badge: "Heritage tour",
    duration: "Custom itinerary",
    description: "Explore Jaipur, Jodhpur and Udaipur with forts, palaces, royal culture and desert experiences.",
    highlights: ["Jaipur", "Forts & palaces", "Desert heritage"]
  },
  {
    name: "Ooty & Nilgiris",
    location: "Ooty, Tamil Nadu",
    image: "/images/ooty.jpg",
    badge: "Tea country",
    duration: "Custom itinerary",
    description: "Enjoy Ooty gardens, tea estates, the Nilgiri landscape and a peaceful hill-station stay.",
    highlights: ["Tea estates", "Botanical gardens", "Hill views"]
  }
];

const internationalPackages = [
  {
    name: "Bali Island Holiday",
    location: "Bali, Indonesia",
    image: "/images/bali.jpg",
    badge: "Island getaway",
    duration: "Custom itinerary",
    description: "Experience Bali temples, beaches, waterfalls, Ubud culture and Indonesian resort hospitality.",
    highlights: ["Ubud", "Temples", "Beach resorts"]
  },
  {
    name: "Dubai City Escape",
    location: "Dubai, United Arab Emirates",
    image: "/images/dubai.jpg",
    badge: "City & desert",
    duration: "Custom itinerary",
    description: "Discover modern Dubai attractions, desert experiences, waterfront evenings and shopping stops.",
    highlights: ["City tour", "Desert safari", "Dubai Mall"]
  },
  {
    name: "Thailand Holiday",
    location: "Thailand",
    image: "/images/phuket.jpg",
    badge: "Beach & island",
    duration: "Custom itinerary",
    description: "Enjoy Thailand's beaches and island experiences, from Phuket shores to vibrant city and nightlife stops.",
    highlights: ["Phuket beaches", "Island leisure", "City experiences"]
  },
  {
    name: "Singapore Holiday",
    location: "Singapore",
    image: "/images/singapore.jpg",
    badge: "Family favourite",
    duration: "4 nights / 5 days",
    description: "Enjoy Singapore attractions including Universal Studios, Night Safari, Sentosa Island and Gardens by the Bay.",
    highlights: ["Universal Studios", "Night Safari", "Sentosa"]
  },
  {
    name: "Maldives Water Villa",
    location: "Maldives",
    image: "/images/maldives.jpg",
    badge: "Luxury beach",
    duration: "Custom itinerary",
    description: "Relax in turquoise island surroundings with lagoon views, resort stays and water experiences.",
    highlights: ["Water villas", "Lagoon", "Island leisure"]
  },
  {
    name: "Swiss Alps",
    location: "Switzerland",
    image: "/images/switzerland.jpg",
    badge: "European scenery",
    duration: "Custom itinerary",
    description: "Discover Swiss mountain rail journeys, lakeside towns and alpine viewpoints on a scenic European holiday.",
    highlights: ["Alpine views", "Mountain rail", "Lake towns"]
  },
  {
    name: "Vietnam Discovery",
    location: "Vietnam",
    image: "/images/vietnam.jpg",
    badge: "Culture & cruise",
    duration: "Custom itinerary",
    description: "Explore Hanoi and Ha Long Bay with a cruise, grotto visits, kayaking and Vietnamese food experiences.",
    highlights: ["Ha Long cruise", "Hanoi", "Kayaking"]
  },
  {
    name: "Malaysia Holiday",
    location: "Malaysia",
    image: "/images/malaysia.jpg",
    badge: "City & nature",
    duration: "Custom itinerary",
    description: "Combine Kuala Lumpur attractions, shopping and Malaysian island or highland experiences.",
    highlights: ["Kuala Lumpur", "Shopping", "Island escapes"]
  },
  {
    name: "Sri Lanka Escape",
    location: "Sri Lanka",
    image: "/images/srilanka.jpg",
    badge: "Island heritage",
    duration: "Custom itinerary",
    description: "Discover Sri Lanka's beaches, cultural landmarks, tea country and wildlife experiences.",
    highlights: ["Tea country", "Culture", "Beaches"]
  },
  {
    name: "Turkey Heritage",
    location: "Turkey",
    image: "/images/turkey.jpg",
    badge: "History & culture",
    duration: "Custom itinerary",
    description: "Explore Istanbul, historic landmarks and regional landscapes with optional cultural experiences.",
    highlights: ["Istanbul", "Historic sights", "Local culture"]
  }
];

type HolidayPackage = {
  name: string;
  location: string;
  image: string;
  badge: string;
  duration: string;
  description: string;
  highlights: string[];
};

function PackageGrid({ packages }: { packages: HolidayPackage[] }) {
  return (
    <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
      {packages.map((holiday) => (
        <article key={holiday.name} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
          <div className="relative h-56 overflow-hidden bg-slate-100">
            <img src={holiday.image} alt={`${holiday.location} holiday`} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
            <span className="absolute left-4 top-4 rounded-full bg-[#147A55] px-3 py-1.5 text-xs font-bold text-white shadow">{holiday.badge}</span>
          </div>
          <div className="p-6">
            <p className="text-sm font-semibold text-[#147A55]">{holiday.location}</p>
            <h3 className="mt-2 text-2xl font-bold text-[#102B50]">{holiday.name}</h3>
            <p className="mt-3 min-h-24 leading-7 text-slate-600">{holiday.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {holiday.highlights.map((highlight) => (
                <span key={highlight} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">{highlight}</span>
              ))}
            </div>
            <div className="mt-6 border-t border-slate-100 pt-5">
              <p className="text-sm text-slate-500">{holiday.duration}</p>
              <p className="mt-1 text-lg font-bold text-[#102B50]">Custom quotation</p>
              <a href={`/api/customer/book?package=${encodeURIComponent(holiday.name)}`} className="mt-5 inline-flex w-full justify-center rounded-lg bg-[#102B50] px-5 py-3 font-semibold text-white hover:bg-[#193d6d]">Book this holiday</a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function PackagesPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-gradient-to-br from-[#102B50] to-[#163b68] text-white">
          <div className="mx-auto max-w-7xl px-5 py-16 md:py-20">
            <p className="font-semibold uppercase tracking-[0.2em] text-orange-300">Holiday packages</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-bold md:text-5xl">Domestic and international holidays</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-blue-100">Choose a destination or share your preferred dates for a tailored quotation.</p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16">
          <div className="flex items-end justify-between gap-5">
            <div>
              <p className="font-semibold uppercase tracking-widest text-[#147A55]">India experiences</p>
              <h2 className="mt-2 text-3xl font-bold text-[#102B50]">Domestic holidays</h2>
            </div>
            <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600">{domesticPackages.length} destinations</span>
          </div>
          <div className="mt-8"><PackageGrid packages={domesticPackages} /></div>
        </section>

        <section className="bg-slate-50">
          <div className="mx-auto max-w-7xl px-5 py-16">
            <div className="flex items-end justify-between gap-5">
              <div>
                <p className="font-semibold uppercase tracking-widest text-[#147A55]">Across the world</p>
                <h2 className="mt-2 text-3xl font-bold text-[#102B50]">International holidays</h2>
              </div>
              <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-600">{internationalPackages.length} destinations</span>
            </div>
            <div className="mt-8"><PackageGrid packages={internationalPackages} /></div>
          </div>
        </section>

        <p className="mx-auto max-w-7xl px-5 py-8 text-sm leading-6 text-slate-500">Package durations, hotels, flights, visas and rates are subject to availability and booking conditions. Contact YatraaMitra for an exact quotation.</p>
      </main>
      <Footer />
    </>
  );
}
