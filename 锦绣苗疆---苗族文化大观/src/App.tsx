/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { 
  History, 
  Sparkles, 
  Home, 
  Music, 
  ChevronRight, 
  ArrowDownCircle, 
  Heart,
  Palette,
  MapPin,
  Calendar,
  Layers,
  Hammer,
  Wind,
  Info,
  CheckCircle,
  Award,
  BookOpen
} from 'lucide-react';
import React, { useState, useEffect } from 'react';

// --- Data ---
const COSTUMES = [
  {
    id: 'silver-crown',
    title: 'Silver Crown',
    subtitle: 'The Crown of Sovereignty',
    tag: 'CHIEF OF SILVERS',
    desc: 'The silver crown is the most exquisite and grand ornament in Miao festive attire, with lifelike dragon and phoenix motifs. It is not only a symbol of wealth but also carries the cultural spirit of seeking blessings and honoring ancestors.',
    fact: 'A complete set of festive silver ornaments can weigh up to 15 kg, nearly half the weight of an adult\'s upper body.',
    color: 'bg-slate-100'
  },
  {
    id: 'bird-coat',
    title: 'Hundred-Bird Coat',
    subtitle: 'The Totemic Epic',
    tag: 'TOTEMIC EPIC',
    desc: 'Using the most ancient Miao embroidery techniques, the patterns often feature dragons, phoenixes, fish, insects, and the legendary Butterfly Mother. Each garment is hand-embroidered, taking years of a woman\'s dedication.',
    fact: 'The patterns on the Hundred-Bird Coat are actually a symbolic record of Miao migration history, often called the "Wordless Book".',
    color: 'bg-miao-red'
  },
  {
    id: 'batik-skirt',
    title: 'Batik Pleated Skirt',
    subtitle: 'Blue & White Symphony',
    tag: 'BLUE & WHITE',
    desc: 'Using wax as ink and indigo as color. The skirt has numerous pleats, symbolizing mountains and rivers. The indigo-blue patterns are elegant and timeless, reflecting the deep connection of Miao women with nature.',
    fact: 'Miao girls begin learning batik at age six or seven; mastering this skill is an important rite of passage into adulthood.',
    color: 'bg-miao-indigo'
  },
  {
    id: 'embroidered-carrier',
    title: 'Embroidered Baby Carrier',
    subtitle: 'Warm Heritage',
    tag: 'HERITAGE CARE',
    desc: 'Woven or embroidered items used for carrying infants. The intricate patterns symbolize longevity and healthy growth. It is a vessel of maternal love and the first bond of ethnic identity from early childhood.',
    fact: 'The composition of baby carriers usually centers on "rice" or "square" patterns, symbolizing safety from all directions.',
    color: 'bg-miao-orange'
  }
];

const FESTIVALS_DATA = [
  {
    id: 'sisters-meal',
    title: "Sisters' Meal Festival",
    nativeTitle: "姊妹节 (Nanz Hhaob)",
    date: "15th Day of the 3rd Lunar Month (April)",
    location: "Taijiang County, Guizhou Province",
    coreSpirit: "Courtship, Reunion & Love Icons",
    accentBg: "bg-red-50 border-miao-red/30",
    accentColor: "text-miao-red",
    previewImage: "https://pengpengyuanchun.github.io/my-images/YIN.jpg", // high quality backup image
    shortDesc: "Often dubbed as the oldest Valentine's Day in the East, where women dye colorful glutinous rice to deliver secret messages.",
    legend: "Legend tells of young lovers from different clans who could not meet. They met in secret in the deep forests and prepared multi-colored rice to share, forming a timeless pact of devotion.",
    customs: [
      { name: "Colored Sisters' Rice", detail: "Dyed naturally with wild mountain flowers, maple leaves, and berries into red, yellow, blue, and purple." },
      { name: "The Rice Secret Code", detail: "A bowl of rice containing chopsticks signifies marriage; a single pine needle means she is still thinking; a garlic bud or pepper means a polite refusal." },
      { name: "Lusheng Circle Dancing", detail: "Hundreds of girls dressed in full silver regalia form mesmerizing concentric circles, dancing to the rhythm of bamboo flutes." }
    ]
  },
  {
    id: 'miao-new-year',
    title: "Miao New Year",
    nativeTitle: "苗年 (Nongx Gaox)",
    date: "At the end of the Autumn Harvest (November)",
    location: "Leishan, Danzhai & Southeast Guizhou",
    coreSpirit: "Ancestor worship, Thanksgiving & Triumph",
    accentBg: "bg-slate-900 border-slate-700 text-slate-100",
    accentColor: "text-miao-orange",
    previewImage: "https://pengpengyuanchun.github.io/my-images/BEI.jpg",
    shortDesc: "The ultimate annual festival of harvest thanksgiving and ancestral respect, marked by dramatic massive ethnic parades.",
    legend: "Commemorating the creation of the world by the Butterfly Mother and the final migration of the ancient ancestors into the highlands of southwest China.",
    customs: [
      { name: "Ancestor Offerings", detail: "Roosters, freshly brewed sweet rice wine, and sticky rice cakes are solemnly presented to the hearth." },
      { name: "Traditional Bullfighting", detail: "Water buffaloes face each other in heavy athletic games to test village strength and bring mountain fortune." },
      { name: "The Grand Parade", detail: "Tens of thousands of women assemble in Leishan, marching in complete silver crowns that catch the winter light." }
    ]
  },
  {
    id: 'lusheng-gathering',
    title: "Lusheng Festival",
    nativeTitle: "芦笙节 (Gaox Lux Sengx)",
    date: "16th to 20th of the 1st Lunar Month (February)",
    location: "Kaili & Gulong Town, Guizhou",
    coreSpirit: "Harmony, Community Connection & Blessing",
    accentBg: "bg-emerald-50 border-emerald-200",
    accentColor: "text-emerald-800",
    previewImage: "https://pengpengyuanchun.github.io/my-images/BEI.jpg",
    shortDesc: "The ultimate gathering of wind musicians, bringing together clans from hundreds of remote mountain hills.",
    legend: "Originally created as a divine tool to mimic the calling of the golden pheasant totem, ensuring abundant seeds and rich soil.",
    customs: [
      { name: "Pheasant Dances", detail: "Women imitate the hopping and nesting of pheasants while men play towering bamboo wind columns." },
      { name: "Swaying the Dragon", detail: "Musicians lean and swing synchronously in deep, hypnotic side-to-side waves." },
      { name: "Embroidered Ball Throwing", detail: "Maidens toss colourful handmade silk balls targeting eligible bachelors to show special affection." }
    ]
  },
  {
    id: 'dragon-boat',
    title: "Stilted Dragon Boat Rally",
    nativeTitle: "龙舟节 (Gaox Longx Zhaox)",
    date: "24th to 27th of the 5th Lunar Month (June)",
    location: "Qingshui River Basin, Guizhou",
    coreSpirit: "River Purification, Rainmaking & Athletic Valour",
    accentBg: "bg-amber-50 border-amber-200",
    accentColor: "text-amber-800",
    previewImage: "https://pengpengyuanchun.github.io/my-images/YIN.jpg",
    shortDesc: "A unique stand-up rowing athletic contest using colossal watercraft made from single hollowed-out fir trees.",
    legend: "Dedicating prayers to the harmless river water-dragon who controls lightning and cloud precipitation, guaranteeing proper summer irrigation.",
    customs: [
      { name: "Fir Log Hollows", detail: "Canoes are constructed from cedar or fir trees, carrying over forty stand-up rowers." },
      { name: "Carved Cedar Heads", detail: "The dragon head is beautifully hand-carved with dragon horns and painted in vibrant green and red lacquers." },
      { name: "Stand-Up Paddling", detail: "Rowers stand erect, paddling to the rapid tempo of massive copper drums and bronze gongs." }
    ]
  }
];

const MASTER_CRAFTS = [
  {
    id: 'batik',
    title: "Beeswax Batik Style",
    tagline: "The Art of Cold Wax & Indigo vats",
    icon: Palette,
    summary: "A time-honored wax-resist technique using pure beeswax drawings and deep indigo baths to create mesmerizing cracked 'ice patterns'.",
    steps: [
      { title: "Prep the Loom Cloth", tool: "Wooden Smooth Beater", desc: "Hand-spun natural cotton cloth is washed and smoothed over slate using a large cow horn to obtain a deep sheen." },
      { title: "Molten Wax Drawing", tool: "Brass Pentips (Liaowan)", desc: "Beeswax is melted. Artisans use copper blades to freehand-draw geometric spirals, butterfly mothers, and flowers." },
      { title: "Cold Indigo Seeping", tool: "Rice Wine Indigo Vat", desc: "The cloth is dipped into natural vats dozens of times. The beeswax cracks in the cool dye, forming characteristic veins." },
      { title: "Dewaxing & Washing", tool: "Boiling Cauldron", desc: "The finished blue canvas is boiled in pure water. The wax melts and rises to the top, revealing clean white patterns." }
    ]
  },
  {
    id: 'embroidery',
    title: "Finger Needle Epic",
    tagline: "Stitching Chronicles of the Migration",
    icon: Layers,
    summary: "Known as the wearable history book, featuring ultra-fine silk thread splitting and complex multi-layered stitching techniques.",
    steps: [
      { title: "Thread Splitting Mastery", tool: "Fine Silk Scissors", desc: "A single commercial silk strand is split by hand into up to 12 strands to stitch hair-thin, highly elaborate details." },
      { title: "Pattern Tracing", tool: "Mulberry Smoke Ink", desc: "Designs are sketched on mulberry paper or smoked onto the fabric using burning pine oils to establish boundaries." },
      { title: "Execution of Stitching", tool: "Curved Needle & Braid", desc: "Using braided stitches, counting stitches, or dimensional crepe stitches to produce relief-like levels." },
      { title: "Fish Glue Backing", tool: "Natural Collagen Paste", desc: "Natural bone or fish glue is pasted on the underside, ensuring the delicate silk threads can never loosen for centuries." }
    ]
  },
  {
    id: 'silversmithing',
    title: "Silver Horn Forging",
    tagline: "Beating, Melting & Chased Filigree",
    icon: Hammer,
    summary: "Fine metal crafts where pure silver ingots are hammered, pulled through microscopic plates, and twisted into ethereal filigree ornaments.",
    steps: [
      { title: "Furnace Refining", tool: "Charcoal Crucible", desc: "Pure silver bricks are melted at high temperatures and cast into slender rectangular bars." },
      { title: "Wire Drawing", tool: "Steel Drawing Die Plate", desc: "Silver bars are drawn repeatedly through microscopic steel holes until they become finer than human hairs." },
      { title: "Tweezers Pinching", tool: "Fine Solder Tweezers", desc: "Artisans twist, loop, and bend these wire filaments, soldering them onto master frames to build intricate horns." },
      { title: "Plum-Acid Lustre", tool: "Natural Acid Bath", desc: "The piece is cleaned in boiling plum water and rinsed to achieve a signature 'frosted white' celestial lustre." }
    ]
  }
];

const TOTEMS = [
  {
    name: "Butterfly Mother (Mai Bang)",
    chinese: "蝴蝶妈妈",
    desc: "The supreme ancestral deity. Born from a sacred maple tree, she mated with the water bubble to lay twelve eggs, hatching the first human, animals, and natural spirits.",
    meaning: "Life, cosmic fertility, maternal guardianship."
  },
  {
    name: "Ji Yu Bird",
    chinese: "吉宇鸟",
    desc: "The devoted helper bird that incubated the Butterfly Mother's twelve eggs on her behalf, protecting and nesting them until mankind, thunder, and water dragons hatched.",
    meaning: "Loyalty, parenting, safety, and persistent faith."
  },
  {
    name: "Water Snake-Dragon",
    chinese: "吉宇龙",
    desc: "Unlike standard imperial dragons, the Miao dragon is a friendly creature of the water and soil, represented as a snake-fish hybrid bringing soft rains and agricultural ease.",
    meaning: "Abuse of water, humility, and agricultural renewal."
  },
  {
    name: "The Guardian Maple",
    chinese: "枫香树",
    desc: "The cosmic tree from which the Butterfly Mother was born. Revered as a direct channel to ancestors; villages are always planted under maple shade.",
    meaning: "Eternal protection, ancestor roots, and natural shelter."
  }
];

// --- Sub components ---

const Navbar = ({ currentView, setView }: { currentView: string, setView: (v: 'home' | 'costumes' | 'festivals' | 'arts') => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-6 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4 text-slate-900 border-b border-slate-100' : 'bg-transparent text-white'}`}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-end gap-4">
        <div className="flex flex-col">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tighter font-serif">
            Miao Splendor <span className="text-xs font-normal opacity-60 italic ml-2">MIAO HERITAGE</span>
          </h1>
        </div>
        <div className="flex gap-8 text-[11px] font-bold uppercase tracking-[0.3em]">
          <button 
            id="nav-home"
            onClick={() => setView('home')}
            className={`transition-all cursor-pointer pb-1 ${currentView === 'home' ? 'border-b-2 border-current font-extrabold' : 'hover:opacity-100 opacity-60'}`}
          >
            Home
          </button>
          <button 
            id="nav-costumes"
            onClick={() => setView('costumes')}
            className={`transition-all cursor-pointer pb-1 ${currentView === 'costumes' ? 'border-b-2 border-current font-extrabold' : 'hover:opacity-100 opacity-60'}`}
          >
            Costumes
          </button>
          <button 
            id="nav-festivals"
            onClick={() => setView('festivals')}
            className={`transition-all cursor-pointer pb-1 ${currentView === 'festivals' ? 'border-b-2 border-current font-extrabold' : 'hover:opacity-100 opacity-60'}`}
          >
            Festivals
          </button>
          <button 
            id="nav-arts"
            onClick={() => setView('arts')}
            className={`transition-all cursor-pointer pb-1 ${currentView === 'arts' ? 'border-b-2 border-current font-extrabold' : 'hover:opacity-100 opacity-60'}`}
          >
            Arts
          </button>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="h-screen w-full relative overflow-hidden group">
      <img 
        src="https://pengpengyuanchun.github.io/my-images/BEI.jpg" 
        alt="Miao Splendor" 
        className="w-full h-full object-cover transition-transform duration-[5s] group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-transparent to-slate-900/90 flex items-center justify-center text-center px-6">
        <div className="max-w-4xl text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-block px-4 py-1 border border-white/30 rounded-full text-[10px] uppercase tracking-[0.4em] mb-8 backdrop-blur-md bg-white/5">
              Indigenous Cultural Heritage
            </span>
            <h2 className="text-6xl md:text-9xl font-bold font-serif mb-8 leading-[0.9] tracking-tighter">
              Miao <span className="italic text-slate-300">Splendor</span>
            </h2>
            <p className="text-lg md:text-xl text-slate-200 font-light leading-relaxed max-w-2xl mx-auto opacity-80">
              Immerse yourself in a thousand-year odyssey of silver and silk. 
              Discover a legacy written in the mountains of Guizhou.
            </p>
            <div className="mt-12">
               <motion.div 
                 animate={{ y: [0, 10, 0] }}
                 transition={{ repeat: Infinity, duration: 2 }}
                 className="flex flex-col items-center gap-4 text-white/50"
               >
                 <span className="text-[10px] uppercase tracking-[0.3em]">Scroll to Discover</span>
                 <ArrowDownCircle size={24} strokeWidth={1} />
               </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// --- Reusable Flip Card for Bento Grid elements ---
const BentoCardWrapper = ({
  className,
  isFlipped,
  onFlip,
  front,
  back
}: {
  className: string;
  isFlipped: boolean;
  onFlip: () => void;
  front: React.ReactNode;
  back: React.ReactNode;
}) => {
  return (
    <div 
      className={`relative h-full w-full [perspective:1400px] ${className}`}
    >
      <motion.div
        className="relative h-full w-full [transform-style:preserve-3d] min-h-[300px] h-full"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Front Facet */}
        <div 
          onClick={onFlip}
          className="absolute inset-0 h-full w-full [backface-visibility:hidden] cursor-pointer"
        >
          {front}
        </div>

        {/* Back Facet */}
        <div 
          onClick={onFlip}
          className="absolute inset-0 h-full w-full [backface-visibility:hidden] [transform:rotateY(180deg)] cursor-pointer"
        >
          {back}
        </div>
      </motion.div>
    </div>
  );
};

const BentoGrid = () => {
  // Flip states for home card interaction elements
  const [flippedOrigin, setFlippedOrigin] = useState(false);
  const [flippedSilver, setFlippedSilver] = useState(false);
  const [flippedArch, setFlippedArch] = useState(false);
  const [flippedCraft, setFlippedCraft] = useState(false);
  const [flippedMusic, setFlippedMusic] = useState(false);
  const [flippedDist, setFlippedDist] = useState(false);
  const [flippedTagline, setFlippedTagline] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-6 min-h-[1200px] mb-24">
      
      {/* 1. Origin Block: History */}
      <BentoCardWrapper
        className="md:col-span-7 md:row-span-2"
        isFlipped={flippedOrigin}
        onFlip={() => setFlippedOrigin(!flippedOrigin)}
        front={
          <div className="bg-miao-indigo text-white bento-card justify-end relative overflow-hidden h-full rounded-3xl p-8 border-2 border-slate-900 shadow-md">
            <div className="absolute top-6 right-6 opacity-15 text-7xl font-serif italic select-none pointer-events-none">ORIGIN</div>
            <div className="relative z-10 flex flex-col justify-between h-full">
              <div className="flex items-center gap-2 mb-4">
                <History size={18} className="text-miao-silver" />
                <span className="text-[10px] uppercase tracking-widest text-miao-orange font-bold">ETHNOGRAPHY / RECOLLECTION</span>
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl serif-title mb-4 leading-tight">Millennial Epic:<br/>Chiyou's Sons</h2>
                <p className="text-slate-200 leading-relaxed text-sm font-light">
                  The Miao are an ancient people, often called the "Gypsies of the East". From mythical 
                  tribes of Chiyou to the great migrations, their history is stitched into collars.
                </p>
                <div className="mt-6 inline-flex items-center gap-2 text-[10px] font-bold text-miao-orange tracking-widest group">
                  CLICK TO REVEAL DEEP TIMELINE <ChevronRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </div>
        }
        back={
          <div className="bg-slate-900 text-white bento-card justify-between relative h-full rounded-3xl p-8 border-2 border-slate-900 shadow-md">
            <div className="absolute top-6 right-6 opacity-10 text-[10px] tracking-[0.2em] font-serif pr-2 uppercase">[ ARCHIVE CR-01 ]</div>
            <div className="flex flex-col justify-between h-full">
              <div>
                <h3 className="text-xl serif-title text-miao-orange mb-3 border-b border-white/10 pb-2">Ancestral Wilderness Migration</h3>
                <p className="text-xs text-slate-300 leading-relaxed font-light mb-4">
                  Defeated at the ancient Battle of Zhuolu, the descendants of legendary King Chiyou migrated southward across rivers and high ranges. Lacking a written script, they embroidered their journey—river channels in deep blue braids, mountain peaks in bold geometric shapes—onto collars.
                </p>
              </div>
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/10 italic text-[11px] text-slate-300">
                <span className="font-bold text-[10px] text-miao-orange uppercase block mb-1">Textile Atlas</span>
                The distinct parallel red and blue bands on Miao ceremonial dresses serve as actual representations of the Yellow River and Yangtze River crossed by their ancestors.
              </div>
              <span className="text-[9px] text-white/40 tracking-widest uppercase">Click to flip card</span>
            </div>
          </div>
        }
      />

      {/* 2. Silver Art Block */}
      <BentoCardWrapper
        className="md:col-span-5 md:row-span-2"
        isFlipped={flippedSilver}
        onFlip={() => setFlippedSilver(!flippedSilver)}
        front={
          <div className="bg-white text-slate-900 bento-card justify-between relative overflow-hidden h-full rounded-3xl p-8 border-2 border-slate-900 shadow-md">
            <div className="relative z-10 flex flex-col justify-between h-full">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl serif-title uppercase leading-none">Silver Treasures</h3>
                  <span className="text-[9px] bg-slate-900 text-white px-2.5 py-0.5 rounded font-extrabold uppercase tracking-widest">SILVER ART</span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed max-w-[200px]">
                  Intricate silver crowns and pectorals weighing up to 15kg. A high tribute to protection, memory, and tribal pride.
                </p>
              </div>
              <div className="mt-4 border border-slate-100 rounded-xl relative overflow-hidden group p-3 bg-slate-50">
                <div className="text-slate-400 text-[8px] tracking-[0.2em] font-bold uppercase transition-all group-hover:tracking-[0.25em]">[ Exquisite Filigree ]</div>
              </div>
            </div>
            <div className="absolute right-0 bottom-0 w-1/2 h-full z-0 block">
               <img 
                src="https://pengpengyuanchun.github.io/my-images/YIN.jpg" 
                alt="Silver Art" 
                className="w-full h-full object-cover object-center translate-x-4 grayscale group-hover:grayscale-0 transition-all duration-700 hover:scale-105" 
                referrerPolicy="no-referrer"
               />
            </div>
          </div>
        }
        back={
          <div className="bg-slate-900 text-white bento-card justify-between h-full rounded-3xl p-8 border-2 border-slate-900 shadow-md">
            <div className="absolute top-6 right-6 opacity-10 text-[10px] tracking-[0.2em] font-serif uppercase">[ RECORD SV-02 ]</div>
            <div className="flex flex-col justify-between h-full">
              <div>
                <h3 className="text-xl serif-title text-miao-silver mb-3 border-b border-white/10 pb-2">The Whispering Armour</h3>
                <p className="text-xs text-slate-300 leading-relaxed font-light mb-4">
                  Miao silver is forged as a form of sacred protection. The giant curved horns replicate the water buffalo totem. The clinking of hundreds of delicate silver balls on chest pieces wards off dark mountain spirits and announces a maiden's presence across highlands.
                </p>
              </div>
              <div className="p-3.5 bg-miao-silver/10 rounded-xl border border-miao-silver/20 italic text-[11px] text-slate-300">
                <span className="font-bold text-[10px] text-miao-silver uppercase block mb-1">Filigree Mastery</span>
                Smelted at 99.9% purity over coal fires, silver bars are drawn into filaments thinner than human hair and hand-soldered with tiny tweezers.
              </div>
              <span className="text-[9px] text-white/40 tracking-widest uppercase">Click to flip card</span>
            </div>
          </div>
        }
      />

      {/* 3. Architecture Block */}
      <BentoCardWrapper
        className="md:col-span-4 md:row-span-2"
        isFlipped={flippedArch}
        onFlip={() => setFlippedArch(!flippedArch)}
        front={
          <div className="bg-miao-grey text-slate-900 bento-card justify-between h-full rounded-3xl p-8 border-2 border-slate-900 shadow-md">
            <div className="flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Home size={16} className="text-slate-700" />
                  <h3 className="text-2xl serif-title leading-none">Stilt Houses</h3>
                </div>
                <p className="text-[9px] text-slate-500 uppercase tracking-widest mb-6 leading-none">Miao Diaojiaolou</p>
                <div className="space-y-3">
                  {[
                    { label: 'Structure', value: 'Wood / Fir' },
                    { label: 'Design', value: '3-Storey Stilted' },
                    { label: 'Region', value: 'SE Guizhou' }
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between border-b border-slate-300 pb-1 text-xs font-semibold">
                      <span className="text-slate-500 uppercase text-[9px]">{item.label}</span>
                      <span className="text-slate-900">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-6 flex justify-center opacity-40">
                 <svg viewBox="0 0 100 40" className="w-20 stroke-slate-900 fill-none">
                   <path d="M10 35 L30 15 L50 35 M50 15 L70 5 L90 15" strokeWidth="1" />
                   <rect x="25" y="20" width="10" height="10" />
                 </svg>
              </div>
            </div>
          </div>
        }
        back={
          <div className="bg-[#2a2624] text-[#ece0ce] bento-card justify-between h-full rounded-3xl p-8 border-2 border-slate-900 shadow-md">
            <div className="absolute top-6 right-6 opacity-10 text-[10px] tracking-[0.2em] font-serif uppercase">[ DWELL AD-03 ]</div>
            <div className="flex flex-col justify-between h-full">
              <div>
                <h3 className="text-xl serif-title text-miao-orange mb-3 border-b border-white/10 pb-2 font-bold">Gravity-Defying Fir Nests</h3>
                <p className="text-xs text-[#dfd5c4] leading-relaxed font-light mb-4">
                  Built on vertical hillsides without a single iron nail, Diaojiaolou use interlocking mortise-and-tenon joints out of fir wood. The second floor features a signature curved frame balcony called "Meiren Kao" (Scenery Sitter), where weavers sit to catch mountain breezes.
                </p>
              </div>
              <div className="p-3 bg-black/20 rounded-xl border border-white/10 italic text-[11px] text-[#dfd5c4]">
                <span className="font-bold text-[9px] text-miao-orange uppercase block mb-1">Ancestral Tree Pillar</span>
                The central stilt-timber is logged with special prayers and acts as the spiritual heart, supporting family lineages across centuries.
              </div>
              <span className="text-[9px] opacity-40 tracking-widest uppercase">Click to flip card</span>
            </div>
          </div>
        }
      />

      {/* 4. Embroidery & Batik Block */}
      <BentoCardWrapper
        className="md:col-span-4 md:row-span-2"
        isFlipped={flippedCraft}
        onFlip={() => setFlippedCraft(!flippedCraft)}
        front={
          <div className="bg-miao-red text-white bento-card justify-center items-center text-center group h-full rounded-3xl p-8 border-2 border-slate-900 shadow-md">
            <div className="border-2 border-white/20 p-8 w-full h-full flex flex-col justify-center items-center group-hover:border-white/55 transition-colors duration-500 rounded-2xl">
              <Palette size={28} className="text-white/80 mb-3" />
              <h3 className="text-3xl serif-title italic mb-2">Embroidery & Batik</h3>
              <p className="text-xs opacity-75 uppercase tracking-[0.2em] font-medium font-serif">"The Wordless History"</p>
              <span className="mt-6 text-[9px] uppercase tracking-widest text-[#ece0ce] font-extrabold block">CLICK TO EXPLORE MYTHS</span>
            </div>
          </div>
        }
        back={
          <div className="bg-[#1C2A39] text-white bento-card justify-between h-full rounded-3xl p-8 border-2 border-slate-900 shadow-md">
            <div className="absolute top-6 right-6 opacity-10 text-[10px] tracking-[0.2em] font-serif uppercase">[ CRAFT BT-04 ]</div>
            <div className="flex flex-col justify-between h-full">
              <div>
                <h3 className="text-xl serif-title text-miao-silver mb-3 border-b border-white/10 pb-2">Log of Butterfly Mother</h3>
                <p className="text-xs text-slate-300 leading-relaxed font-light mb-4">
                  Miao cosmology states all creation hatched from the twelve mystical eggs of the divine Butterfly Mother (Mai Bang), born of a maple timber. Batik drawings celebrate this mythical flora using wax pens on organic linen.
                </p>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/10 italic text-[11px] text-slate-300">
                <span className="font-bold text-[9px] text-[#2ac8fc] uppercase block mb-1">Ice Veins effect</span>
                Cold wax is cracked before final indigo vat dipping, causing unpredictable veins of color that mimic frozen mountain stream cracks.
              </div>
              <span className="text-[9px] text-white/40 tracking-widest uppercase">Click to flip card</span>
            </div>
          </div>
        }
      />

      {/* 5. Music Block */}
      <BentoCardWrapper
        className="md:col-span-4 md:row-span-2"
        isFlipped={flippedMusic}
        onFlip={() => setFlippedMusic(!flippedMusic)}
        front={
          <div className="bg-miao-green text-slate-950 bento-card h-full rounded-3xl p-8 border-2 border-slate-900 shadow-md">
            <div className="flex flex-col justify-between h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full border-2 border-slate-900 flex items-center justify-center font-serif font-black text-xl italic bg-white pb-1">
                  SHENG
                </div>
                <div>
                  <h3 className="text-2xl serif-title leading-tight">Lusheng Dance</h3>
                  <span className="text-[8px] uppercase tracking-widest text-slate-600 font-extrabold">BAMBOO WINDS</span>
                </div>
              </div>
              <p className="text-xs text-slate-800 leading-relaxed font-medium">
                The Lusheng is the eternal soul of the mountain hills. When the multi-piped organ sounds, concentric ethnic dances unite villages.
              </p>
              <div className="mt-4 text-[9px] tracking-widest uppercase text-slate-800 font-extrabold">CLICK FOR MUSIC ACOUSTICS</div>
            </div>
          </div>
        }
        back={
          <div className="bg-[#1c2e24] text-[#d9e5d6] bento-card justify-between h-full rounded-3xl p-8 border-2 border-slate-900 shadow-md">
            <div className="absolute top-6 right-6 opacity-10 text-[10px] tracking-[0.2em] font-serif uppercase">[ MUSIC MC-05 ]</div>
            <div className="flex flex-col justify-between h-full">
              <div>
                <h3 className="text-xl serif-title text-emerald-400 mb-3 border-b border-white/10 pb-2">Chords of the Wind Organ</h3>
                <p className="text-xs text-slate-300 leading-relaxed font-light mb-4">
                  Constructed from hand-cured bamboo trunks fitted with brass alloy tongues, the instrument produces deep resonant drones that simulate mountain breezes and bird chirps. Young boys slide and sway together during matchmaker assemblies.
                </p>
              </div>
              <div className="p-3 bg-black/20 rounded-xl border border-white/10 italic text-[11px] text-slate-300">
                <span className="font-bold text-[9px] text-emerald-400 uppercase block mb-1">Acoustic Range</span>
                The majestic vibration of a three-meter copper Lusheng wind-pipe easily cuts through heavy valley mists, audible up to two miles away.
              </div>
              <span className="text-[9px] opacity-40 tracking-widest uppercase">Click to flip card</span>
            </div>
          </div>
        }
      />

      {/* 6. Distribution Block */}
      <BentoCardWrapper
        className="md:col-span-5 md:row-span-2"
        isFlipped={flippedDist}
        onFlip={() => setFlippedDist(!flippedDist)}
        front={
          <div className="bg-white text-slate-900 bento-card h-full rounded-3xl p-8 border-2 border-slate-900 shadow-md">
            <div className="flex flex-col justify-between h-full">
              <div>
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-6 pb-2 border-b border-slate-100">
                   Distribution Ratio
                </h3>
                <div className="space-y-4">
                  {[
                    { region: 'GUIZHOU', value: '50.3%', width: 'w-[50.3%]' },
                    { region: 'HUNAN', value: '20.8%', width: 'w-[20.8%]' },
                    { region: 'YUNNAN', value: '12.4%', width: 'w-[12.4%]' }
                  ].map((item, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-[11px] font-semibold mb-1 tracking-tight text-slate-700">
                        <span>{item.region}</span>
                        <span>{item.value}</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded">
                        <div className={`bg-slate-900 h-full rounded ${item.width}`} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pt-2 border-t border-slate-50 italic">
                <p className="text-[9px] text-slate-400 font-serif">Click to expand territorial history</p>
              </div>
            </div>
          </div>
        }
        back={
          <div className="bg-[#4d212b] text-white bento-card justify-between h-full rounded-3xl p-8 border-2 border-slate-900 shadow-md">
            <div className="absolute top-6 right-6 opacity-10 text-[10px] tracking-[0.2em] font-serif uppercase">[ GEO DM-06 ]</div>
            <div className="flex flex-col justify-between h-full">
              <div>
                <h3 className="text-xl serif-title text-[#ffbeca] mb-3 border-b border-white/10 pb-2">A Tapestry of Mountain Clans</h3>
                <p className="text-xs text-slate-200 leading-relaxed font-light mb-4">
                  Divided across different high-altitude territories, different clans evolved distinct hairstyles, earning titles like the Long-horn Miao, Red Miao, and Black Miao. Their dresses use specialized hues but honor identical totemic patterns.
                </p>
              </div>
              <div className="p-3 bg-black/20 rounded-xl border border-white/5 italic text-[11px] text-slate-200">
                <span className="font-bold text-[9px] text-[#ffbeca] uppercase block mb-1">High Altitude Refuge</span>
                Settling above mountain lines allowed the Miao to maintain their colorful textile visual language isolated from historic outside empire changes.
              </div>
              <span className="text-[9px] opacity-40 tracking-widest uppercase">Click to flip card</span>
            </div>
          </div>
        }
      />

      {/* 7. Quote/Tagline Block */}
      <BentoCardWrapper
        className="md:col-span-7 md:row-span-2"
        isFlipped={flippedTagline}
        onFlip={() => setFlippedTagline(!flippedTagline)}
        front={
          <div className="bg-miao-orange text-white bento-card flex-row items-center gap-8 h-full rounded-3xl p-8 border-2 border-slate-900 shadow-md">
            <div className="flex-1 flex flex-col justify-between h-full">
              <span className="text-[8px] tracking-[0.3em] uppercase bg-white/15 px-3 py-1 rounded-full self-start inline-block">Proverb of the Hearth</span>
              <p className="serif-title italic text-2xl md:text-3xl font-light leading-snug">"When silver bells ring, the clouds begin to dance."</p>
              <p className="text-white/80 text-[10px] tracking-[0.2em] uppercase font-bold">Resonance of the Plateau Highlands</p>
            </div>
            <div className="w-16 h-16 bg-white flex items-center justify-center rounded-full border-2 border-slate-900 text-slate-900 shrink-0 shadow-lg hover:rotate-12 transition-transform">
               <ArrowDownCircle size={32} strokeWidth={1} />
            </div>
          </div>
        }
        back={
          <div className="bg-zinc-900 text-white bento-card justify-between h-full rounded-3xl p-8 border-2 border-slate-900 shadow-md">
            <div className="absolute top-6 right-6 opacity-10 text-[10px] tracking-[0.2em] font-serif uppercase">[ SAYING SV-07 ]</div>
            <div className="flex flex-col justify-between h-full">
              <div>
                <h3 className="text-xl serif-title text-miao-orange mb-3 border-b border-white/10 pb-2">Pride of the High Peaks</h3>
                <p className="text-xs text-slate-300 leading-relaxed font-light mb-4">
                  As the elders state: "A woman without her silver armor is not a complete human." The sound of silver bells walking is the triumphant reply to severe remote mountain isolation. To wear the silver is to hold the mountain's pride in modern light.
                </p>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/10 italic text-[11px] text-slate-300">
                <span className="font-bold text-[9px] text-[#ffbe7a] uppercase block mb-1">Rhythmic Drumming</span>
                Walking in festive silver creates a direct percussion tempo, aligning every stride with ancestral rhythm.
              </div>
              <span className="text-[9px] opacity-40 tracking-widest uppercase">Click to flip card</span>
            </div>
          </div>
        }
      />

    </div>
  );
};

const CostumesPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-28 mb-24">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="mb-16 border-l-4 border-miao-red pl-6 py-2"
      >
        <span className="text-xs uppercase font-extrabold tracking-widest text-miao-red">GALLERY EXHIBITION</span>
        <h2 className="text-4xl md:text-5xl serif-title mt-1 mb-4">History Written on the Body</h2>
        <p className="text-slate-500 max-w-2xl font-semibold tracking-tight">
          Miao costumes are revered by experts as a "living chronicle of a nation." From clinking silver to intricate embroidery and fresh batik, 
          every texture and hue tells a story of thousands of years of epic migration.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {COSTUMES.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <div 
              className="group relative h-[450px] cursor-pointer [perspective:1000px]"
              id={`costume-card-${item.id}`}
            >
              <div className="relative h-full w-full rounded-3xl transition-all duration-500 [transform-style:preserve-3d] hover:shadow-lg border-2 border-slate-900 group-hover:scale-[1.01]">
                <div className="absolute inset-0 h-full w-full bento-card rounded-2xl bg-white p-6 flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-6">
                    <span className="text-[9px] px-2 py-0.5 font-bold uppercase tracking-widest bg-slate-105 border border-slate-200 text-slate-800 rounded">{item.tag}</span>
                    <Heart size={16} className="text-slate-400 hover:text-miao-red transition-colors" />
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-center gap-4">
                    <div className="w-16 h-[2px] bg-slate-900 opacity-20 mx-auto" />
                    <h3 className="text-3xl serif-title text-center text-slate-900 leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-[10px] text-slate-500 text-center uppercase tracking-[0.25em] font-medium">{item.subtitle}</p>
                  </div>

                  <div className="mt-8 flex flex-col items-center gap-1 bg-slate-50 p-4 border border-slate-100 rounded-2xl">
                     <p className="text-[10px] text-slate-700 font-bold uppercase tracking-widest">Significance</p>
                     <p className="text-[11px] text-slate-500 text-center leading-relaxed font-light">{item.desc}</p>
                  </div>

                  <div className="mt-4 p-3 bg-miao-indigo/5 border border-miao-indigo/10 rounded-xl">
                    <span className="text-[9px] font-bold text-miao-indigo uppercase tracking-widest block mb-0.5">CULTURAL FACT</span>
                    <p className="text-[11px] text-slate-600 leading-relaxed font-light">{item.fact}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 bento-card bg-miao-grey border-dashed rounded-3xl p-8 border-2 border-slate-900">
        <div className="flex flex-col md:flex-row items-center gap-8 py-4">
           <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shrink-0 border border-slate-200 shadow-sm">
             <Palette size={32} className="text-miao-red" />
           </div>
           <div>
             <h3 className="text-xl serif-title mb-2">Customize Your Digital Heritage</h3>
             <p className="text-sm text-slate-600 font-medium max-w-xl">
               Reconstruct classic Miao embroidery patterns using AI. Upload a photo and we will generate a unique digital 
               art piece featuring you in a "Hundred-Bird Coat".
             </p>
           </div>
           <button className="md:ml-auto px-8 py-3 bg-slate-900 text-white text-xs font-bold uppercase tracking-widest rounded-none hover:bg-slate-800 transition-colors border border-slate-900">
             Try Now
           </button>
        </div>
      </div>
    </div>
  );
};

// --- Festivals View (Distinct Split and Accordion design) ---
const FestivalsPage = () => {
  const [selectedFestival, setSelectedFestival] = useState(FESTIVALS_DATA[0]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-28 mb-24">
      {/* Page Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-16 border-l-4 border-miao-orange pl-6 py-2"
      >
        <span className="text-xs uppercase font-extrabold tracking-widest text-miao-orange">SEASONAL CALENDAR</span>
        <h2 className="text-4xl md:text-5xl serif-title mt-1 mb-4">Chronicles of the Sacred High Peak Winds</h2>
        <p className="text-slate-500 max-w-2xl font-semibold tracking-tight">
          A spiritual almanac of seasonal gatherings where deep karst mountain valleys echo with clinking silver, 
          gong beats, and hypnotic Lusheng flutes to preserve memories of creation.
        </p>
      </motion.div>

      {/* Section body: Asymmetric columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Sticky, gorgeous focus window */}
        <div className="lg:col-span-5 h-[560px] lg:sticky lg:top-28">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedFestival.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`h-full border-2 border-slate-900 p-8 rounded-3xl flex flex-col justify-between relative overflow-hidden shadow-lg ${selectedFestival.accentBg}`}
            >
              <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-slate-900/5 select-none pointer-events-none" />
              
              <div className="relative z-10">
                <div className="flex justify-between items-center mb-6">
                  <span className={`text-[9px] font-bold uppercase tracking-widest px-3 py-1 border border-current rounded-full ${selectedFestival.accentColor}`}>
                    Active Chronicle
                  </span>
                  <div className="flex items-center gap-1.5 text-slate-500 text-[10px] font-bold">
                    <MapPin size={12} />
                    <span>GUIZHOU</span>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-3xl serif-title leading-tight mb-1">{selectedFestival.title}</h3>
                  <p className="text-xs opacity-60 italic font-serif">{selectedFestival.nativeTitle}</p>
                </div>

                <div className="space-y-4 border-y border-slate-900/15 py-6">
                  <div className="flex gap-4 text-xs">
                    <span className="font-extrabold uppercase w-20 text-[9px] tracking-wider text-slate-500 self-center">TIMING:</span>
                    <span className="font-bold">{selectedFestival.date}</span>
                  </div>
                  <div className="flex gap-4 text-xs">
                    <span className="font-extrabold uppercase w-20 text-[9px] tracking-wider text-slate-500 self-center">CENTER:</span>
                    <span className="font-medium text-slate-700">{selectedFestival.location}</span>
                  </div>
                  <div className="flex gap-4 text-xs">
                    <span className="font-extrabold uppercase w-20 text-[9px] tracking-wider text-slate-500 self-center">SPIRIT:</span>
                    <span className="font-extrabold uppercase tracking-wide text-miao-red text-[10px]">{selectedFestival.coreSpirit}</span>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-6">
                <h4 className="text-[10px] uppercase tracking-widest font-extrabold text-slate-500 mb-2">Sacred Ancestral Legend</h4>
                <p className="text-xs leading-relaxed font-light italic text-slate-700">
                  "{selectedFestival.legend}"
                </p>
              </div>

              <div className="absolute bottom-4 right-4 opacity-10">
                <Calendar size={180} strokeWidth={0.5} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Column: Detailed narrative scroll items */}
        <div className="lg:col-span-7 space-y-6">
          {FESTIVALS_DATA.map((fest) => {
            const isSelected = selectedFestival.id === fest.id;
            return (
              <div 
                key={fest.id}
                id={`fest-row-${fest.id}`}
                onClick={() => setSelectedFestival(fest)}
                className={`border-2 border-slate-950 p-6 rounded-3xl cursor-pointer transition-all duration-300 ${isSelected ? 'bg-white shadow-md ring-1 ring-slate-900' : 'bg-[#fcfbf9]/60 hover:bg-[#fcfbf9]'}`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[9px] font-extrabold text-slate-400 tracking-widest block mb-1 uppercase">{fest.date}</span>
                    <h3 className="text-xl serif-title hover:text-miao-red transition-colors flex items-center gap-2">
                      {fest.title}
                      {isSelected && <CheckCircle size={14} className="text-miao-orange" />}
                    </h3>
                    <p className="text-[10px] text-slate-500 font-serif italic mt-0.5">{fest.nativeTitle}</p>
                  </div>
                  <div className="h-8 w-8 bg-slate-900 text-white rounded-full flex items-center justify-center font-bold text-xs">
                    +
                  </div>
                </div>

                <p className="text-xs font-light text-slate-600 mt-4 leading-relaxed">
                  {fest.shortDesc}
                </p>

                {/* Expanded Accordion details if selected */}
                {isSelected && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.3 }}
                    className="mt-6 pt-6 border-t border-slate-100 space-y-5"
                  >
                    <div>
                      <h4 className="text-[10px] uppercase tracking-widest font-extrabold text-slate-900 mb-3 flex items-center gap-1.5">
                        <Info size={12} className="text-miao-orange" />
                        Festive Rituals & Customs
                      </h4>
                      <div className="space-y-4">
                        {fest.customs.map((cust, idx) => (
                          <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                            <span className="text-xs font-bold text-miao-indigo shrink-0">{cust.name}</span>
                            <span className="text-xs font-light text-slate-600 border-l-0 md:border-l md:pl-4 border-slate-300">{cust.detail}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};

// --- Arts View (Interactive studio workflow and dictionary) ---
const ArtsPage = () => {
  const [selectedCraft, setSelectedCraft] = useState(MASTER_CRAFTS[0]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-28 mb-24">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="mb-16 border-l-4 border-slate-900 pl-6 py-2"
      >
        <span className="text-xs uppercase font-extrabold tracking-widest text-slate-500">INDIGENOUS GUILD</span>
        <h2 className="text-4xl md:text-5xl serif-title mt-1 mb-4">The Wordless Archives: Masterpieces of Creation</h2>
        <p className="text-slate-500 max-w-2xl font-semibold tracking-tight">
          Discover physical archives of myth sewn, hand-forged, and wax-dyed by Miao grandmasters. 
          Step into our visual guild workshop to learn actual craftsmanship.
        </p>
      </motion.div>

      {/* Guild workshop switcher */}
      <div className="flex flex-wrap gap-4 mb-10 border-b border-slate-200 pb-6 justify-center md:justify-start">
        {MASTER_CRAFTS.map((craft) => {
          const CraftIcon = craft.icon;
          const isSelected = selectedCraft.id === craft.id;
          return (
            <button
              key={craft.id}
              id={`craft-btn-${craft.id}`}
              onClick={() => setSelectedCraft(craft)}
              className={`flex items-center gap-3 px-6 py-3 border-2 border-slate-950 font-semibold text-xs uppercase tracking-widest transition-all duration-300 rounded-full ${isSelected ? 'bg-slate-950 text-white shadow-md' : 'bg-white text-slate-900 hover:bg-slate-50'}`}
            >
              <CraftIcon size={14} />
              <span>{craft.title}</span>
            </button>
          );
        })}
      </div>

      {/* Main Studio Display Row */}
      <div className="bg-white border-2 border-slate-950 rounded-3xl p-8 mb-20 shadow-md">
        <div className="max-w-2xl mb-8">
          <span className="text-xs font-bold text-miao-orange uppercase tracking-widest">{selectedCraft.tagline}</span>
          <h3 className="text-3xl serif-title mt-1 mb-3">{selectedCraft.title} Studio</h3>
          <p className="text-sm leading-relaxed text-slate-600 font-light pr-4">{selectedCraft.summary}</p>
        </div>

        {/* Horizontal steps flow */}
        <div>
          <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-[#938b80] mb-6">4-Stage Workshop Process</h4>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            
            {/* Visual connecting dashed vector row on desktop */}
            <div className="hidden md:block absolute top-[44px] left-[15%] right-[15%] h-[2px] border-t-2 border-dashed border-slate-200 z-0" />

            {selectedCraft.steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-[#faf9f6] p-5 rounded-2xl border-2 border-slate-950 relative z-10 hover:shadow-md transition-shadow group"
              >
                <div className="h-10 w-10 bg-slate-900 text-white rounded-full flex items-center justify-center font-bold text-sm mb-4 border border-slate-950 group-hover:scale-105 transition-transform">
                  {idx + 1}
                </div>
                <h5 className="font-bold text-sm text-slate-905 mb-1">{step.title}</h5>
                <span className="text-[9px] uppercase font-bold tracking-widest text-miao-red block mb-3 font-mono">Tool: {step.tool}</span>
                <p className="text-[11px] text-slate-500 leading-relaxed font-light">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Lower section: Totemic Archive Dictionary */}
      <div className="border-t-2 border-slate-200 pt-16">
        <div className="max-w-xl mb-12">
          <h3 className="text-3xl serif-title mb-3">Glyphs & Totems Dictionary</h3>
          <p className="text-sm text-slate-500 font-light">
            Every motif carved on silver or painted with wild bees-wax is a precise glyph hailing from their sacred genesis myth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {TOTEMS.map((tot, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.02 }}
              className="border-2 border-slate-900 p-6 rounded-3xl bg-white shadow-sm flex flex-col justify-between h-[280px]"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <h4 className="font-serif font-black text-lg text-slate-900 leading-tight">{tot.name}</h4>
                  <span className="text-[10px] bg-miao-grey border border-slate-300 px-2.5 py-0.5 font-bold rounded">{tot.chinese}</span>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed font-light">{tot.desc}</p>
              </div>

              <div className="p-3 bg-miao-grey/40 rounded-xl border border-dotted border-slate-300">
                <span className="text-[8px] font-extrabold text-slate-400 tracking-widest block uppercase mb-0.5">SYMBOLIC MEANING</span>
                <span className="text-xs font-semibold text-slate-700">{tot.meaning}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

    </div>
  );
};

const BottomFooter = () => {
  return (
    <footer className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center text-[10px] text-slate-400 uppercase tracking-[0.2em] border-t border-slate-200">
      <span>© 2026 MIAO SPLENDOR PROJECT</span>
      <span className="hidden md:inline">Preserving intangible cultural treasures</span>
      <span>GUIZHOU, CHINA</span>
    </footer>
  );
};

export default function App() {
  const [view, setView] = useState<'home' | 'costumes' | 'festivals' | 'arts'>('home');

  // Smooth scroll back to top on view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view]);

  return (
    <div className="min-h-screen">
      <Navbar currentView={view} setView={setView} />
      
      <AnimatePresence mode="wait">
        {view === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Hero />
            <BentoGrid />
          </motion.div>
        )}
        
        {view === 'costumes' && (
          <motion.div
            key="costumes"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <CostumesPage />
          </motion.div>
        )}

        {view === 'festivals' && (
          <motion.div
            key="festivals"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <FestivalsPage />
          </motion.div>
        )}

        {view === 'arts' && (
          <motion.div
            key="arts"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ArtsPage />
          </motion.div>
        )}
      </AnimatePresence>

      <BottomFooter />
    </div>
  );
}
