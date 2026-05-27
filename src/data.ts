import { RelationshipOption, CardTheme } from "./types";

export const RELATIONSHIPS: RelationshipOption[] = [
  { id: "Family", label: "Family", icon: "👨‍👩‍👧" },
  { id: "Special Person", label: "Special Person", icon: "💖" },
  { id: "Friend", label: "Friend", icon: "🫂" },
  { id: "Bro", label: "Bro", icon: "👦" },
  { id: "Senior Brother", label: "Senior Brother", icon: "👦" },
  { id: "Senior apu", label: "Senior apu", icon: "👧" },
];

export const SPECIAL_MESSAGES: Record<string, string> = {
  sheehab: `🌙 Eid Mubarak sheehab boka ❤️

Tui amar life er ekta strong support.
Ei Eid e Allah tor jibon e anuk unlimited success, good health ar endless happiness. 
Tui ja chaish sob puron hok ar tui always emon confident ar strong thakish. 🤍

Tor hasi ar energy shobshomoy emni bright thakuk.
Life e joto challenges ashuk, tui always easy vabe face korte parbi.
Stay blessed bro, ar Eid ta enjoy kor full fun ar peace niye. 💪🌙

ar tomar ssc 27 te GPA 5 pawar toufik dek, inshallah.`,

  pihu: `🌙 Eid Mubarak! 💖

Tumi amar life er shei special person, jar kotha bhule thaka jay na.
Ei Eid e ami shudhu etai chai—tomar chokhe jeno shobshomoy happiness thake, tomar mon jeno shanti te bhore thake, ar tomar protita din jeno sundor hoy. ✨

Tumi jekhanei thako, Allah jeno tomake best life, best smile ar endless peace den. Tomar hasi ta amar jonno onek special, ar ami chai ei Eid tomar jibon e onek khushi niye asuk. 🤍🌙`,


  mizan: `🌙 Eid Mubarak! Baba,

Your love, guidance, and sacrifices mean everything to me. 
May Allah bless you with good health, happiness, peace, and a long life filled with joy. 
Thank you for always being my strength and support. May this Eid bring endless blessings to you and our family. 🌙✨`,



  parshi: `🌙 Eid Mubarak cutie! 💖

dowa kori next eider age jeno tumi ekti valo job pao, ar tumi jeno shobshomoy happy thako.

Tumi jeno tomar life er special person ke khuje pao, jar madhome tumi onek khushi ar shanti pabe ebong ami mama hobo, ar tumi jeno shobshomoy healthy thako. 🌸`
};

export const CARD_THEMES: CardTheme[] = [
  {
    id: "classic-teal",
    name: "Classic Teal",
    bgClass: "from-[#0f4c5c] via-[#0b3c49] to-[#06242e]",
    textColor: "text-slate-100",
    accentColor: "border-amber-400/50 shadow-amber-500/10",
    badgeBg: "bg-amber-400/10 border-amber-400/30 text-amber-300",
    accentText: "text-amber-400",
  },
  {
    id: "royal-gold",
    name: "Royal Gold",
    bgClass: "from-[#110c00] via-[#221700] to-[#040300]",
    textColor: "text-amber-50/90",
    accentColor: "border-amber-300 shadow-amber-400/20",
    badgeBg: "bg-amber-500/15 border-amber-300/40 text-amber-200",
    accentText: "text-amber-300",
  },
  {
    id: "midnight-cosmic",
    name: "Midnight Cosmic",
    bgClass: "from-[#0d1527] via-[#102a43] to-[#070b13]",
    textColor: "text-slate-100",
    accentColor: "border-teal-400/40 shadow-teal-500/15",
    badgeBg: "bg-teal-400/10 border-teal-400/30 text-teal-300",
    accentText: "text-teal-400",
  },
  {
    id: "deep-crimson",
    name: "Deep Crimson",
    bgClass: "from-[#3b1219] via-[#250a10] to-[#120306]",
    textColor: "text-rose-50",
    accentColor: "border-rose-400/40 shadow-rose-500/15",
    badgeBg: "bg-rose-500/10 border-rose-400/30 text-rose-300",
    accentText: "text-rose-400",
  }
];

export function generateWish(name: string, relationId: string): { text: string; isSpecial: boolean; matchedName?: string } {
  const trimmedName = name.trim();
  const searchName = trimmedName.toLowerCase();
  
  // Custom display name defaults to "Dear" if empty, just like original Tkinter code!
  const displayName = trimmedName === "" ? "Dear" : trimmedName;

  // 1. Check for SPECIAL NAMES first
  if (searchName in SPECIAL_MESSAGES) {
    return {
      text: SPECIAL_MESSAGES[searchName],
      isSpecial: true,
      matchedName: searchName
    };
  }

  // 2. Check relationship-based wishes (exactly replicating Python if-eligibility rules)
  let wishText = "";
  
  if (relationId === "Family") {
    wishText = `🌙 Eid Mubarak ${displayName}! 👨‍👩‍👧

Having family like you is the greatest blessing.
May Allah fill our home with peace, love, happiness, and endless joy.

May Allah bless you with endless happiness, pure love, good health ar peaceful life.
Apnar protita din hok anondo ar positivity te bhora 🤲🌙

Wishing you a beautiful Eid full of smiles! ✨`;
  } else if (relationId === "Friend") {
    wishText = `🌙 Eid Mubarak ${displayName}! 🫂

Thank you for being such an amazing friend.
May Allah bless you with endless happiness, good health, and success in all that you do.

May our friendship grow stronger with each passing day.
khali eid deikha gali dilam na 😂`;
  } else if (relationId === "Senior Brother") {
    wishText = `🌙 Eid Mubarak ${displayName}! ❤️

Allah tomake strength, respect, success ar peaceful life dan korun. 
Always strong thako ar emni smile korte thako ✨

May this Eid strengthen our bond and fill our hearts with love, trust, and endless beautiful moments together.
You make my world brighter ✨`;
  } else if (relationId === "Bro") {
    wishText = `🌙 Eid Mubarak Brother ${displayName}! 👦

May Allah bless you with strength, success, happiness, and good health.
Keep shining and making everyone proud! ✨`;
  } else if (relationId === "Senior apu") {
    wishText = `🌙 Eid Mubarak Sister ${displayName}! 👧

Tomar life hok flowers er moto colorful ar beautiful. 
May Allah fill your heart with happiness, peace ar endless blessings 🤍✨

May your days always stay colorful, and full of love and success ✨`;
  } else if (relationId === "Special Person") {
    wishText = `🌙 Eid Mubarak ${displayName}! 📚

Tomar life hok Eid er chader moto bright ar beautiful. 
Allah tomar shob dukkho dure rekhe happiness, peace ar endless smile diye bhore dik. 

Tomar presence amar life ke onek beautiful kore. 
Ei Eid e Allah tomar moner shob iccha puron korun ar tomar life always happy rakhun ✨. 

Stay blessed always 🤍✨.`;
  } else {
    // Default
    wishText = `🌙 Eid Mubarak ${displayName}! 💖

May this Eid bring happiness, peace, success, and blessings into your life.
Have a joyful and memorable Eid! ✨`;
  }

  return {
    text: wishText,
    isSpecial: false
  };
}
