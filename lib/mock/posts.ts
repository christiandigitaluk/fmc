import type { Post } from "@/lib/types";

export const posts: Post[] = [
  {
    slug: "christmas-across-the-circuit-2026",
    title: "Christmas across the circuit",
    excerpt:
      "Carols, nativities, Christingles and Christmas Day worship at our churches, from 13 to 31 December. Everyone's welcome.",
    body: [
      "From candlelit carols and nativities to Christingles and Christmas Day worship, there's a warm welcome waiting at our churches this Christmas.",
      "Services run from Sunday 13 December right through to the New Year's Eve watchnight, so wherever you live in the circuit, there's one near you. Bring family and friends, whether you come every week or it's your first time.",
      "[See every Christmas service, with times, places and add to calendar](/christmas)",
    ],
    // A designed graphic with its own text, so it is shown whole.
    coverImage: "/images/news-christmas-across-the-circuit-2026.jpg",
    coverFit: "contain",
    publishedAt: "2026-12-09",
    tags: ["Circuit news", "Christmas"],
  },
  {
    slug: "norman-grigg-thanksgiving",
    title: "Giving thanks for the Revd Norman Grigg",
    excerpt:
      "Norman's funeral and service of thanksgiving took place on 1 December. Donations in his memory are warmly welcomed for All We Can.",
    body: [
      "Norman was much loved and deeply respected across the Forest Circuit, and we give thanks for his life, his faith and all he gave to so many.",
      "His funeral and a service of thanksgiving celebrating his life took place on Tuesday 1 December, at Walworth Methodist Church in Southwark. Please continue to hold Norman's family in your prayers.",
      "## Donations in Norman's memory",
      "In loving memory of the Revd Norman Grigg, donations in lieu of flowers are warmly welcomed for All We Can, the Methodist charity working alongside local communities around the world to tackle poverty and injustice. It is a fitting way to honour Norman's lifelong dedication to faith and global service.",
      "[Give in Norman's memory on JustGiving](https://www.justgiving.com/page/rev-norman-grigg)",
    ],
    // Was the service notice, with directions and livestream links, until
    // the services on 1 December; now a short tribute. The slug is kept so
    // links already shared still work.
    coverImage: "/images/news-norman-grigg-tribute.png",
    // A typographic graphic, not a photograph, so it is shown whole.
    coverFit: "contain",
    publishedAt: "2026-11-12",
    tags: ["Circuit news"],
  },
  {
    slug: "one-circuit-one-front-door",
    title: "One circuit, one front door",
    excerpt:
      "Ten churches, one circuit, and until now no single place that held it all together. Our new website and brand identity are live.",
    coverImage: "/images/og-share.png",
    // A centred mark, not a photograph: cropping it to fill would cut it off.
    coverFit: "contain",
    publishedAt: "2026-08-20",
    tags: ["Circuit news", "Communications"],
    body: [
      "Ten churches. One circuit. Until now, no single place that held it all together. Today we are launching a new website for the Forest Methodist Circuit, together with a brand identity that gives us a consistent look and voice for the first time.",
      "For too long the circuit has worked as several disconnected units. Each church has its own rhythms, its own notices and its own way of passing news along, and that local character is a strength worth protecting. What has been missing is a central point of connection: somewhere a member of one congregation can see what is happening in the other nine, and somewhere a newcomer can find us without already knowing which door to knock on.",
      "This is not a cosmetic exercise. It answers the first of the five priorities set out in our Mission Strategy 2025 to 28, which commits the circuit to developing a communications strategy and network, “to promote a greater sense of circuit identity, better sharing of information, ideas and resources between churches; and enable better sharing of circuit decisions and activities across the churches.” The website is the first substantial piece of that work.",
      "Find a church is the part we expect to be used most. Every one of our ten churches has its own page carrying service times, facilities, contact details and a map, so anyone new to the area can find their nearest congregation in seconds rather than assembling it from search results and out of date listings.",
      "The preaching plan is now interactive. Instead of squinting at a printed grid, you can filter by church or by date to see who is preaching where, and the plan on screen is always the current one. A print button is built in for anyone who still wants a copy for the noticeboard, and what prints is exactly what you are looking at.",
      "The events page brings the whole circuit diary into a single view. Community lunches, Messy Church, anniversary services and our new Talks & Learning strand now sit alongside one another, filterable by category and by church, each with a full address and an add to calendar button. If something worth your time is happening at Woodford or Loughton, you should no longer have to hear about it by accident.",
      "The resource hub gathers the documents people ask for again and again: the current preaching plan, the circuit overview map & safeguarding policy. All of them are properly formatted, downloadable, and in one predictable place.",
      "Alongside the site, the circuit now has a proper visual identity. A logo, a defined colour palette, a pair of typefaces and a set of guidelines that carry across print, email signatures, letterheads and newsletters. It means a poster in Chingford and a letter from the circuit office will look as though they come from the same family, because they do.",
      "A website is only ever as good as what is on it. Please send us your news, your events and your photographs, so that this becomes a genuine shared noticeboard rather than a brochure that sits still. Heaven touching earth, in ten places at once, is a good deal easier to see when we are all looking at the same thing.",
    ],
  },
];
