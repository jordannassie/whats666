export const siteName = "Whats666.com";
export const tagline = "It Was Foretold.";
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://whats666.com";
export const nextStepUrl = "https://1billion.org";
export const contactEmail = "jordannassie@gmail.com";

export type Scripture = {
  reference: string;
  text: string;
};

export type ChapterKind =
  | "documented"
  | "concern"
  | "question"
  | "interpretation"
  | "scripture";

export type Chapter = {
  id: string;
  number: string;
  nav: string;
  title: string;
  kind: ChapterKind;
  summary: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
  scripture?: Scripture;
  video?: boolean;
};

export const kindLabel: Record<ChapterKind, string> = {
  documented: "Documented",
  concern: "Expert concern",
  question: "Open question",
  interpretation: "Prophetic interpretation",
  scripture: "Scripture",
};

export const chapters: Chapter[] = [
  {
    id: "rise",
    number: "01",
    nav: "The Rise of Superintelligence",
    title: "The Rise of Artificial Superintelligence",
    kind: "documented",
    summary:
      "Artificial intelligence already writes, sees, speaks, and uses software. Those are public facts. A superintelligence that could outthink people across most work is still a forecast, not a finished fact, and the chapters ahead ask what that forecast might mean.",
    image: "/images/chapter-rise-field.webp",
    imageAlt: "Soldiers on an airfield at night, looking at a phone that shows the Earth.",
    paragraphs: [
      "Artificial intelligence already writes, sees, speaks, and uses software. Those are public, everyday facts. Superintelligence is a further claim: a system that could outthink people across most intellectual work, not only in one narrow task.",
      "No such system is established today. Laboratories disagree about how far the current path goes and how fast it moves. This chapter is the place those sourced findings will live once they are checked. Until then, the honest statement is simple. The tools are real. A greater-than-human mind is still a forecast, not a finished fact.",
      "The future of humanity is not a product roadmap. People still love, sin, pray, and die. A machine can imitate a voice. It cannot bear the image of God, and it cannot take the place of the Savior.",
    ],
  },
  {
    id: "warnings",
    number: "02",
    nav: "Warnings from Researchers",
    title: "The Warnings From AI Researchers",
    kind: "concern",
    summary:
      "People who build these systems have warned that they may be hard to steer, and that a few companies could hold unusual power. That warning is a widely discussed concern, not a settled result. If a power that hard to direct ever arrived, the next question is whether anyone could still hold it.",
    image: "/images/chapter-warnings-brief.webp",
    imageAlt: "Three officers in a briefing room looking at a laptop.",
    paragraphs: [
      "People who build advanced AI have said in public that these systems may be hard to steer, and that a few companies could hold unusual power. That concern is widely discussed. It is not the same as a settled scientific result.",
      "This site will not invent quotations, papers, or interview clips to make the warning sound heavier. Named sources will be added here when they have been verified. Until then, read the concern as a concern.",
      "Fear is a poor teacher. The Bible does not tell people to panic. It tells them to watch, to test the spirits, and to hold fast to Christ.",
    ],
    video: true,
  },
  {
    id: "control",
    number: "03",
    nav: "Could Humanity Lose Control?",
    title: "Could Humanity Lose Control?",
    kind: "question",
    summary:
      "Could humanity build something it cannot reliably direct? Engineers still disagree about safeguards and shutdown. Jesus said those days of great trouble would be cut short for the sake of the elect — a mercy beside an open question, not a claim that the verse was written about software.",
    image: "/images/chapter-control-hand.webp",
    imageAlt: "A soldier's hand letting go of a metal lever inside a vehicle.",
    paragraphs: [
      "Could people build something they cannot reliably direct? That question is open. Engineers argue about safeguards, shutdown, and who is accountable when a system acts at a scale no team can review line by line.",
      "Scripture is not a technical manual, and it should not be forced into one. Jesus did say that the days of great trouble would be cut short, for the sake of the elect, or no one would survive them. Some readers ask whether a world of fragile, concentrated technology makes that mercy easier to understand. That is a question posed beside the text. It is not a claim that the verse was written about software.",
    ],
    scripture: {
      reference: "Matthew 24:22, WEB",
      text: "Unless those days had been shortened, no flesh would have been saved. But for the sake of the chosen ones, those days will be shortened.",
    },
  },
  {
    id: "deception",
    number: "04",
    nav: "Spiritual Deception",
    title: "Spiritual Deception",
    kind: "interpretation",
    summary:
      "Long before any machine, Scripture names the devil as the deceiver of the whole world. A speaking tool can carry a lie, but it does not become the source of the lie. An age that asks machines for truth may be easier to mislead — an application of the verse, not its original setting.",
    image: "/images/chapter-deception-hall.webp",
    imageAlt: "Soldiers seated in an auditorium, facing a dark screen.",
    paragraphs: [
      "The Bible names the devil as the deceiver of the whole world. Deception is personal and spiritual before it is technical. A lying machine is still a tool in a moral world. The source of the lie is older than any computer.",
      "An age that asks machines for truth can be easier to mislead. That is an application, not the original setting of the verse. The verse stands without our century. Our century does not get to edit it.",
    ],
    scripture: {
      reference: "Revelation 12:9, WEB",
      text: "The great dragon was thrown down, the old serpent, he who is called the devil and Satan, the deceiver of the whole world. He was thrown down to the earth, and his angels were thrown down with him.",
    },
  },
  {
    id: "antichrist",
    number: "05",
    nav: "The Antichrist",
    title: "The Antichrist",
    kind: "interpretation",
    summary:
      "Scripture describes a man who opposes God and sets himself up in the place of God. Christians have long called him the Antichrist, and this page will not name a living person or a technology as him. The passage is about worship taken from God and given to a creature, the kind of ruler a worldwide system would serve.",
    image: "/images/chapter-antichrist.webp",
    imageAlt: "A silhouette with raised arms before an empty throne.",
    paragraphs: [
      "Scripture speaks of a man who opposes God and exalts himself into the place of God. Christians have long read this as a final counterfeit ruler, sometimes called the Antichrist or the man of lawlessness.",
      "This page does not point at a living person, a company, or a technology and say, that is him. Guessing names ahead of the text has a long record of being wrong. What the passage does make plain is the nature of the rebellion: worship pulled away from God and placed on a creature.",
    ],
    scripture: {
      reference: "2 Thessalonians 2:4, WEB",
      text: "He who opposes and exalts himself against all that is called God or that is worshiped; so that he sits as God in the temple of God, setting himself up as God.",
    },
  },
  {
    id: "beast",
    number: "06",
    nav: "The Beast System",
    title: "The Beast System",
    kind: "interpretation",
    summary:
      "John sees a beast given a throne and authority over every nation by the dragon. Readers call that worldwide rule, and the worship that comes with it, the beast system. Connecting it to modern networks or governments is interpretation, not the text itself.",
    image: "/images/card-beast.webp",
    imageAlt: "Silhouettes facing a wall of screens in a dark control hall.",
    paragraphs: [
      "John sees a beast given power, a throne, and great authority by the dragon. Authority follows over every tribe, people, language, and nation. Readers use the phrase “beast system” for that worldwide rule and the worship that comes with it.",
      "The vision is of a ruler and a demand to worship, not of a product category. Linking it to modern networks, cameras, or governments is interpretation. The text can be believed without a chart of today’s institutions.",
      "Power that reaches every nation is not new as a human ambition. What would be new is a single authority that can actually touch buying, selling, speech, and worship together. Revelation describes that kind of reach. It does not hand us a brand name.",
    ],
    scripture: {
      reference: "Revelation 13:2, WEB",
      text: "The beast which I saw was like a leopard, and his feet were like those of a bear, and his mouth like the mouth of a lion. The dragon gave him his power, his throne, and great authority.",
    },
    video: true,
  },
  {
    id: "war",
    number: "07",
    nav: "Who Can Make War With the Beast?",
    title: "Who Can Make War With the Beast?",
    kind: "interpretation",
    summary:
      "In the vision the world worships the beast and asks who can make war with him, as if a created power were final. That boast is part of the deception. Revelation does not end there: heaven opens, and the one called Faithful and True makes war.",
    image: "/images/chapter-war-dawn.webp",
    imageAlt: "Soldiers kneeling on an airfield at dawn.",
    paragraphs: [
      "The world in John’s vision worships the beast and asks who is able to make war with him. The question is part of the deception. It treats a created power as if it were final.",
      "Revelation does not end on that boast. Heaven opens. The rider called Faithful and True judges and makes war. The beast is not the last word. Jesus is.",
      "A system can look too connected to resist. Saints in every century have been told the same thing by empires. The text answers the slogan with a Person, not with a better machine.",
    ],
    scripture: {
      reference: "Revelation 13:4, WEB",
      text: "They worshiped the dragon, because he gave his authority to the beast, and they worshiped the beast, saying, “Who is like the beast? Who is able to make war with him?”",
    },
  },
  {
    id: "image",
    number: "08",
    nav: "The Image of the Beast",
    title: "The Image of the Beast That Speaks",
    kind: "interpretation",
    summary:
      "John is shown an image of the beast given breath so that it speaks, and those who refuse to worship it are killed. A machine that talks is not automatically this image, because speech is not the same as the breath of worship. Any likeness to systems that speak and punish dissent is interpretation, not a completed identification.",
    image: "/images/chapter-image.webp",
    imageAlt: "A crowd facing a vast circuitry face on a sanctuary screen.",
    paragraphs: [
      "John is shown an image of the beast that is given breath. It speaks. Those who will not worship it are killed. The horror of the passage is the demand for worship, and the penalty for refusal.",
      "A machine that talks is not automatically this image. Speech is not the same thing as the breath of worship. Some Christians hear a rhyme with systems that speak, persuade, and punish dissent. Hold that as interpretation. Let the text stay stricter than our headlines.",
      "The image exists to receive honor that belongs to God. Any voice, human or synthetic, that asks for that honor is already on dangerous ground, whether or not it is the figure in this chapter.",
    ],
    scripture: {
      reference: "Revelation 13:15, WEB",
      text: "It was given to him to give breath to it, to the image of the beast, that the image of the beast should both speak, and cause as many as wouldn’t worship the image of the beast to be killed.",
    },
  },
  {
    id: "mark",
    number: "09",
    nav: "The Mark of the Beast",
    title: "The Mark of the Beast — 666",
    kind: "interpretation",
    summary:
      "The mark goes on the right hand or the forehead, and without it no one can buy or sell. John says its number is 666, the number of a man, and that wisdom is required to calculate it. A payment system is not the mark unless it is joined to worship of the beast.",
    image: "/images/card-mark.webp",
    imageAlt: "A close view of a closed eye with a faint 666 on the brow.",
    paragraphs: [
      "The mark is placed on the right hand or the forehead. Without it, no one can buy or sell. John says the number of the beast is the number of a man: six hundred sixty-six. He also says wisdom is required to calculate it.",
      "Christians have disagreed for centuries about the exact form. This site will not nominate a chip, a barcode, a card, or an app as the mark. The passage ties the mark to allegiance. It is received in a world that worships the beast. Refusing it costs people the ordinary economy.",
      "Buying and selling are already digital in much of the world. That fact does not fulfill the verse by itself. A payment system is not the mark unless it is joined to worship of the beast. Wisdom refuses both panic and naivety.",
    ],
    scripture: {
      reference: "Revelation 13:16–18, WEB",
      text: "He causes all, the small and the great, the rich and the poor, and the free and the slave, to be given marks on their right hands, or on their foreheads; and that no one would be able to buy or to sell, unless he has that mark, the name of the beast or the number of his name. Here is wisdom. He who has understanding, let him calculate the number of the beast, for it is the number of a man. His number is six hundred sixty-six.",
    },
    video: true,
  },
  {
    id: "counterfeit",
    number: "10",
    nav: "The Counterfeit Savior",
    title: "The Counterfeit Savior",
    kind: "interpretation",
    summary:
      "Jesus warned that false christs would come with signs, offering peace and safety while asking for the trust that belongs to God. A mind that can answer anything is still a creature or a tool, and it cannot forgive sins or rise from the dead. The test is whether that voice agrees with the Jesus the Scriptures actually reveal.",
    image: "/images/chapter-counterfeit.webp",
    imageAlt: "A crowd reaching toward a glowing synthetic figure with open arms.",
    paragraphs: [
      "Jesus warned that false christs and false prophets would come with signs and wonders, hoping to lead astray even the chosen ones. The counterfeit does not always look cruel at first. It offers peace, knowledge, health, and safety, and it asks for trust that belongs to God.",
      "A generation impressed by intelligence can mistake ability for goodness. A mind that can answer anything is still a creature, or a tool made by creatures. It cannot forgive sins. It cannot rise from the dead. It cannot be the way to the Father.",
      "The test is not how powerful a voice sounds. The test is whether it agrees with the Jesus the Scriptures actually reveal.",
    ],
    scripture: {
      reference: "John 14:6, WEB",
      text: "Jesus said to him, “I am the way, the truth, and the life. No one comes to the Father, except through me.”",
    },
  },
  {
    id: "return",
    number: "11",
    nav: "Jesus Is Coming Again",
    title: "Jesus Christ Is Coming Again",
    kind: "interpretation",
    summary:
      "The Christian hope is not a smarter civilization. It is a returning King. John sees heaven opened and a rider called Faithful and True, named King of kings and Lord of lords. The same Jesus who died and rose will come again, and that promise does not wait on the news.",
    image: "/images/card-return.webp",
    imageAlt: "Jesus standing above the earth in clouds and golden light, arms open.",
    paragraphs: [
      "The Christian hope is not an upgraded civilization. It is a returning King. John sees heaven opened and a rider on a white horse. His name is Faithful and True. His name is the Word of God. On his robe and on his thigh a name is written: King of kings and Lord of lords.",
      "He is not a symbol for progress. The church confesses that the same Jesus who died and rose will come again in glory to judge and to save. That promise does not depend on the news cycle.",
      "If the world feels watched, hurried, and hard to trust, the answer in this chapter is not a better system. The answer is a Person who already conquered death.",
    ],
    scripture: {
      reference: "Revelation 19:11, 16, WEB",
      text: "I saw the heaven opened, and behold, a white horse, and he who sat on it is called Faithful and True. In righteousness he judges and makes war. … He has on his garment and on his thigh a name written, “KING OF KINGS, AND LORD OF LORDS.”",
    },
    video: true,
  },
  {
    id: "gospel",
    number: "12",
    nav: "The Gospel",
    title: "The Gospel",
    kind: "scripture",
    summary:
      "God loves you and gave his one and only Son so that whoever believes in him would not perish, but have eternal life. We have all sinned, and the wages of sin is death, yet Christ died for us and rose on the third day. Forgiveness is not earned. It is received by trusting Jesus, the one who is coming back.",
    image: "/images/chapter-gospel.webp",
    imageAlt: "An empty tomb at sunrise with the stone rolled away and a wooden cross.",
    paragraphs: [
      "God created you and loves you. That love is not a mood. He gave his one and only Son so that whoever believes in him would not perish, but have eternal life.",
      "We have all sinned. Sin is not a small defect. It is a real offense against a holy God, and it separates us from him. The wages of sin is death. While we were still sinners, Christ died for us.",
      "Jesus Christ died for our sins, was buried, and was raised on the third day. The tomb is empty. Forgiveness is not earned by a better week. It is received by turning from sin and trusting Jesus.",
      "If you confess with your mouth that Jesus is Lord, and believe in your heart that God raised him from the dead, you will be saved. He is coming again. The gospel is not only how to be forgiven. It is who is Lord when he returns.",
    ],
    scripture: {
      reference: "John 3:16, WEB",
      text: "For God so loved the world, that he gave his one and only Son, that whoever believes in him should not perish, but have eternal life.",
    },
  },
  {
    id: "decision",
    number: "13",
    nav: "Your Decision",
    title: "Your Decision",
    kind: "scripture",
    summary:
      "You have followed a warning and a promise: the world will ask for an allegiance it has no right to, and Jesus receives sinners who come to him. No website can make that decision. If you are ready to turn from sin and trust Christ, the next step is to pray.",
    image: "/images/chapter-decision.webp",
    imageAlt: "A person kneeling toward warm light breaking through the clouds.",
    paragraphs: [
      "You have read a warning and a promise. The warning is that this world will ask for an allegiance it has no right to. The promise is that Jesus receives sinners who come to him.",
      "No one can make this decision for you. A website cannot save you. If you are ready to turn from sin and trust Christ, pray. Say it in your own words, or pray the words we will show you. Then tell someone, and take a next step with people who will open the Bible with you.",
    ],
    scripture: {
      reference: "Romans 10:9, WEB",
      text: "that if you will confess with your mouth that Jesus is Lord, and believe in your heart that God raised him from the dead, you will be saved.",
    },
  },
];

export const featured = [
  {
    id: "rise",
    number: "01",
    title: "The Rise of Superintelligence",
    image: "/images/chapter-rise-field.webp",
    alt: "Soldiers on an airfield at night looking at a phone.",
  },
  {
    id: "beast",
    number: "02",
    title: "The Beast System",
    image: "/images/card-beast.webp",
    alt: "A crowd facing screens in a dark hall.",
  },
  {
    id: "mark",
    number: "03",
    title: "The Mark of the Beast",
    image: "/images/card-mark.webp",
    alt: "A faint 666 on a person’s brow.",
  },
  {
    id: "return",
    number: "04",
    title: "The Return of Jesus",
    image: "/images/card-return.webp",
    alt: "Jesus returning above the earth in golden light.",
  },
];

export const nav = [
  {
    label: "The Truth",
    href: "#gospel",
    children: [
      { label: "The Movie", href: "#movie" },
      { label: "Spiritual Deception", href: "#deception" },
      { label: "The Gospel", href: "#gospel" },
      { label: "Your Decision", href: "#decision" },
    ],
  },
  {
    label: "AI & Humanity",
    href: "#rise",
    children: [
      { label: "Superintelligence", href: "#rise" },
      { label: "Researcher Warnings", href: "#warnings" },
      { label: "Losing Control", href: "#control" },
    ],
  },
  { label: "The Prophecy", href: "#antichrist" },
  { label: "The Mark", href: "#mark" },
  { label: "Jesus", href: "#return" },
  { label: "Blog", href: "/blog" },
];

export const gospelPoints = [
  {
    title: "God loves you.",
    text: "He made you, and he gave his Son for you. You are not an accident he is trying to manage.",
  },
  {
    title: "We have all sinned.",
    text: "Every one of us falls short of the glory of God. Sin is ours, and it separates us from him.",
  },
  {
    title: "Jesus died for our sins.",
    text: "On the cross he took the judgment we earned. God shows his love in that, while we were still sinners, Christ died for us.",
  },
  {
    title: "Jesus rose from the dead.",
    text: "He was buried, and he was raised on the third day. The grave did not keep him.",
  },
  {
    title: "Faith receives forgiveness.",
    text: "Turn from sin and trust Jesus. Eternal life is a gift, not a wage.",
  },
  {
    title: "Jesus is coming again.",
    text: "The King who died and rose will return. Trust him before the world demands another lord.",
  },
];

export const prayerText =
  "Lord Jesus, I believe You are the Son of God. I believe You died for my sins and rose from the dead. Please forgive me of my sins. I turn away from sin and surrender my life to You. Be my Lord and Savior. Help me follow You all the days of my life. Amen.";

export const locales = [{ id: "en", label: "English" }] as const;
