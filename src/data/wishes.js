// Change these names any time — they flow through the whole page.
export const FAMILY = {
  kid: "Junior",
  dad: "Arulraj",
};

// Prices checked on Amazon.in on 17 Dec 2026. They change often.
export const WISHES = [
  {
    id: "camera",
    owner: "kid",
    title: "Panda Mini Camera",
    product: "Cason Mini Digital Camera for Kids (Panda)",
    image: "/wishes/camera.jpg",
    link: "https://amzn.in/d/05W3d1n3",
    price: 1585,
    mrp: 2995,
    perks: ["48MP dual lens · 1080p video", "Built-in games & silly filters", "4GB card included"],
    note: "I promise to take only 4,000 photos a day. Mostly of Appa snoring on the sofa. 📸",
    accent: "#7cc4ff",
  },
  {
    id: "laptop",
    owner: "kid",
    title: "My First Laptop",
    product: "Toy Laptop for Kids with Mouse, 30 Learning Activities",
    image: "/wishes/laptop.jpg",
    link: "https://amzn.in/d/0jkvbzCG",
    price: 2299,
    mrp: 2999,
    perks: ["30 learning games", "Spelling, maths, typing & music", "Comes with a real mouse 🖱️"],
    note: "Appa has a laptop. I also have VERY important meetings. With my teddy. 💼",
    accent: "#ffcf5c",
  },
  {
    id: "massager",
    owner: "dad",
    title: "Heated Neck Massager",
    product: "Dealsure Wireless Heated Neck & Shoulder Massager",
    image: "/wishes/massager.jpg",
    link: "https://amzn.in/d/0eISQPdB",
    price: 1945,
    mrp: 3999,
    perks: ["Wireless, with built-in heat", "Multiple massage modes", "Neck, shoulders & back"],
    note: "Carried a kid on my shoulders all year. My neck is now a question mark. Please send help. 🙏",
    accent: "#ff7a8a",
  },
];

// One funny verdict for every possible pick. Key = selected ids, sorted, joined by "+".
export const VERDICTS = {
  "": {
    emoji: "🦌",
    title: "The sack is empty…",
    text: "Santa, the reindeer are staring at you. Pick at least one. We left you badam milk!",
  },
  camera: {
    emoji: "📸",
    title: "Just the camera!",
    text: `${FAMILY.kid} becomes the house paparazzi. Appa's sofa naps will be documented in 1080p. Forever.`,
  },
  laptop: {
    emoji: "💻",
    title: "Just the laptop!",
    text: `${FAMILY.kid} is now officially "working from home". Expect status meetings at 6 AM sharp.`,
  },
  massager: {
    emoji: "😌",
    title: "Only Appa's gift?!",
    text: `Bold move, Santa. ${FAMILY.kid} is already drafting a complaint to North Pole HR. In crayon.`,
  },
  "camera+laptop": {
    emoji: "🧒",
    title: "Both for the kid!",
    text: "Appa's neck will survive on hope and Iodex for one more year. Respect, Santa. Respect.",
  },
  "camera+massager": {
    emoji: "🎞️",
    title: "Camera + massager",
    text: `${FAMILY.kid} takes photos, Appa takes a nap. The house is quiet for 15 whole minutes. A Christmas miracle.`,
  },
  "laptop+massager": {
    emoji: "📚",
    title: "Laptop + massager",
    text: `${FAMILY.kid} learns spelling, Appa unlearns neck pain. Everybody grows this Christmas.`,
  },
  "camera+laptop+massager": {
    emoji: "🏆",
    title: "LEGEND MODE unlocked!",
    text: "All three?! Santa, you've been promoted to Favourite Uncle. Your cookies are upgraded to the good Marie biscuits.",
  },
};

export const verdictFor = (ids) => VERDICTS[[...ids].sort().join("+")];

export const rupees = (n) => "₹" + n.toLocaleString("en-IN");
