import type { CircuitEvent } from "@/lib/types";

export const events: CircuitEvent[] = [
  {
    slug: "2nd-highams-park-guides-centenary",
    title: "2nd Highams Park Guides Centenary Thanksgiving Service",
    category: "Special Services",
    startDateTime: "2026-09-20T14:00:00",
    endDateTime: "2026-09-20T15:30:00",
    churchSlug: "winchester-road",
    description:
      "Celebrating 100 years of 2nd Highams Park Guides, followed by coffee and cake. Current and past members of the Uniformed Organisations, friends and anyone associated with the group are warmly invited. To help with numbers, please RSVP by 30 June 2026 to 2ndhighamsparkguides@gmail.com or Debbie Crawford on 07702 165456.",
  },
  {
    slug: "our-fear-our-hope-prof-anthony-reddie",
    title: "Our Fear, Our Hope with Prof Anthony Reddie",
    category: "Talks & Learning",
    startDateTime: "2026-10-03T10:00:00",
    endDateTime: "2026-10-03T13:00:00",
    churchSlug: "shern-hall",
    description:
      "Looking at the afterlife through cultural, theological and pastoral perspectives, with Prof Anthony Reddie.",
    ticketUrl:
      "https://www.eventbrite.com/e/our-fear-our-hope-with-prof-anthony-reddie-tickets-1995663566449",
  },
  {
    slug: "community-lunch-woodford",
    title: "Community Lunch",
    category: "Community",
    startDateTime: "2026-09-14T12:00:00",
    endDateTime: "2026-09-14T13:30:00",
    churchSlug: "woodford",
    description:
      "A 3-course meal for just £6, with coffee, tea and biscuits. Everyone welcome — come along, reconnect and meet new people. Held on the 2nd Monday of every month.",
    recurrence: { nthWeekday: 2, weekday: 1 },
  },
  {
    slug: "messy-church-woodford",
    title: "Messy Church",
    category: "Youth",
    startDateTime: "2026-08-16T15:30:00",
    endDateTime: "2026-08-16T17:30:00",
    churchSlug: "woodford",
    description:
      "A church for people who find sitting still and being quiet impossible. Themed activities, crafts, singing, dance, drama, a short talk and snacks, for children, young people and their families. Held on the 3rd Sunday of every month, 3:30-5:30pm. Contact office.woodford@forestcircuit.org.uk or 07746 540193.",
    recurrence: { nthWeekday: 3, weekday: 0 },
    image: "/images/messy-church-logo.png",
    imageDisplay: "logo",
  },
  {
    slug: "praise-150-anniversary-concert",
    title: "Praise 150 Anniversary Concert",
    category: "Special Services",
    startDateTime: "2026-09-19T19:00:00",
    endDateTime: "2026-09-19T21:00:00",
    churchSlug: "woodford",
    description:
      "A celebration of worship and community marking 150 years, featuring the Salway Singers, Indoor Pigeon, Shern Hall Steel Band, Gospel Choir, a piano recital from Debbie Hii, gospel soloist Londiwe Dhlomo-Dlamini, dance, and Crescendo Music School. Free entry, voluntary donations welcome — all proceeds go to local charities.",
  },
  {
    slug: "evangelism-workshop-emma-nash",
    title: "Worship and Evangelism Workshop with Emma Nash",
    category: "Worship",
    startDateTime: "2026-09-06T10:30:00",
    endDateTime: "2026-09-06T14:00:00",
    churchSlug: "loughton",
    description:
      "Worship at 10.30am with visiting preacher Emma Nash, from the Methodist Connexional Evangelism and Growth team, followed at 12 by a workshop Emma is leading. Emma says: “Bring your packed lunch and gather with others for an evangelism workshop that’s practical, down-to-earth, and doesn’t assume we’re all happy preaching to strangers. I will help us all explore how we meet with God, how to have simple faith conversations, and how we might weave faith-sharing into church activities we’re already doing.”",
  },
  {
    slug: "black-history-month-notting-hill-carnival",
    title: "Black History Month: 60 Years of Notting Hill Carnival",
    category: "Special Services",
    startDateTime: "2026-10-17T17:30:00",
    endDateTime: "2026-10-17T21:00:00",
    churchSlug: "shern-hall",
    description:
      "A fundraising evening of spoken word, music and thanksgiving celebrating 60 years of Notting Hill Carnival, featuring the Shern Hall Methodist Youth Steelband and more exciting acts. Light refreshments served. Adults £15, ages 12–18 £5, under 11s free — donations welcome. Call 0208 503 6750 or 0208 550 2763.",
  },
  {
    slug: "peoples-emergency-briefing-loughton",
    title: "People's Emergency Briefing: Community Screening",
    category: "Talks & Learning",
    startDateTime: "2026-10-14T19:30:00",
    endDateTime: "2026-10-14T21:00:00",
    churchSlug: "loughton",
    description:
      "A screening of the People's Emergency Briefing, a 50 minute film on what climate change means for everyday life in the UK, hosted with the Emergency Planning Society.",
    ticketUrl: "https://loughtonmethodistchurch.churchsuite.com/events/t137h14a",
  },
  {
    slug: "eco-exhibition-loughton",
    title: "Eco Exhibition",
    category: "Community",
    startDateTime: "2026-10-16T10:00:00",
    endDateTime: "2026-10-17T16:00:00",
    churchSlug: "loughton",
    description:
      "Energy saving ideas and planet saving thoughts. Drop in any time between 10am and 4pm on either day.",
  },
  {
    slug: "annual-bereavement-service-loughton",
    title: "Annual Bereavement Service",
    category: "Special Services",
    startDateTime: "2026-10-24T16:00:00",
    // The flyer gives a start time only. An hour is an assumption, so the
    // calendar entry has an end; the page itself shows only the start.
    endDateTime: "2026-10-24T17:00:00",
    churchSlug: "loughton",
    description:
      "A time to remember loved ones. You may like to come and remember them quietly, or to light a candle. If you would like your loved one's name read out during the service, please contact the Church Office on 020 8502 3071 or administrator@loughtonmethodist.org.uk by Monday 19 October.",
  },
  {
    slug: "christmas-bazaar-winchester-road-2026",
    title: "Christmas Bazaar",
    category: "Community",
    startDateTime: "2026-11-28T10:00:00",
    endDateTime: "2026-11-28T15:00:00",
    churchSlug: "winchester-road",
    description:
      "Santa's Grotto, homemade cakes, Christmas gifts and crafts, jams and sweets, with tea, coffee and lunches served. Open 10am to 3pm. Entrance £1, children free.",
    image: "/images/christmas-bazaar-winchester-road-2026-poster.webp",
  },
  {
    slug: "table-top-sale-leytonstone-2026",
    title: "Christmas Table Top Sale",
    category: "Community",
    startDateTime: "2026-11-07T10:00:00",
    endDateTime: "2026-11-07T15:00:00",
    churchSlug: "leytonstone",
    description:
      "Great items at great prices: toys, baby and adult clothes, books, shoes, plants, household items, plates and cups. Open 10am to 3pm. Admission free. Shop local and support the church.",
  },
  {
    slug: "world-diabetes-day-shern-hall-2026",
    title: "World Diabetes Day 2026",
    category: "Community",
    startDateTime: "2026-11-14T11:00:00",
    endDateTime: "2026-11-14T14:00:00",
    churchSlug: "shern-hall",
    description:
      "Early action on diabetes: prevention and ageing well. Community health organisations, lively talks, food demonstrations, refreshments, and testimonials and inspiration for us all. For those with pre-diabetes, Type 2 and gestational diabetes. No need to book; fully accessible venue. Buses W12 and W16 (eastbound) stop outside, and Leabridge Road is a five minute walk. More information: wfdiabetes2uk@gmail.com.",
    image: "/images/world-diabetes-day-2026-poster.webp",
  },
  {
    slug: "advent-sunday-circuit-service-2026",
    title: "Watching & Praying: Advent Sunday Circuit Service",
    category: "Special Services",
    startDateTime: "2026-11-29T18:00:00",
    endDateTime: "2026-11-29T19:00:00",
    churchSlug: "woodford",
    description:
      "A reflective, prayerful circuit service for Advent Sunday, watching and praying for the coming of Christ and his kingdom. Everyone from across the circuit is warmly welcome.",
    image: "/images/advent-sunday-2026-poster.webp",
  },
  // Advent and Christmas 2026. Sent by Revd Stephanie Njeru for Leyton Trinity,
  // Lighthouse and Winchester Road; Cann Hall's, Leytonstone's and Trinity Debden's
  // posters; Woodford's list; and Loughton's (Jane Gooding) and Shern Hall's lists.
  // Listed on /christmas as well as the events page, through `season`.
  {
    slug: "christmas-2026-winchester-road-pop-up-nativity",
    title: "Pop-up Nativity",
    category: "Special Services",
    startDateTime: "2026-12-13T10:30:00",
    endDateTime: "2026-12-13T11:30:00",
    churchSlug: "winchester-road",
    description:
      "A pop-up nativity for all ages. Come as you are and be part of the Christmas story.",
    season: "christmas",
  },
  {
    slug: "christmas-2026-lighthouse-carols",
    title: "Carol Service",
    category: "Special Services",
    startDateTime: "2026-12-13T11:00:00",
    endDateTime: "2026-12-13T12:00:00",
    churchSlug: "lighthouse-walthamstow",
    description:
      "A morning of carols to welcome Christmas. Everyone is welcome.",
    season: "christmas",
  },
  {
    slug: "christmas-2026-highams-park-bereavement-service",
    title: "Churches Together Bereavement Service",
    category: "Special Services",
    startDateTime: "2026-12-13T15:00:00",
    endDateTime: "2026-12-13T16:00:00",
    churchSlug: "winchester-road",
    location: "Highams Park Baptist Church, Cavendish Road, Highams Park, E4 9NG",
    description:
      "A gentle Churches Together service in Highams Park for anyone remembering someone they love this Christmas. All are welcome.",
    season: "christmas",
  },
  {
    slug: "christmas-2026-winchester-road-favourite-carols",
    title: "Favourite Carols",
    category: "Special Services",
    startDateTime: "2026-12-20T10:30:00",
    endDateTime: "2026-12-20T11:30:00",
    churchSlug: "winchester-road",
    description:
      "Sing your favourite carols together as Christmas draws near.",
    season: "christmas",
  },
  {
    slug: "christmas-2026-leyton-trinity-nativity-carols",
    title: "Nativity and Carols",
    category: "Special Services",
    startDateTime: "2026-12-20T11:00:00",
    endDateTime: "2026-12-20T12:00:00",
    churchSlug: "leyton-trinity",
    description:
      "The nativity story and much-loved carols, for all ages.",
    season: "christmas",
  },
  {
    slug: "christmas-2026-winchester-road-lessons-carols",
    title: "Lessons and Carols",
    category: "Special Services",
    startDateTime: "2026-12-20T16:00:00",
    endDateTime: "2026-12-20T17:00:00",
    churchSlug: "winchester-road",
    description:
      "The Christmas story told in readings and carols.",
    season: "christmas",
  },
  {
    slug: "christmas-2026-lighthouse-christingle",
    title: "Christingle",
    category: "Special Services",
    startDateTime: "2026-12-20T18:00:00",
    endDateTime: "2026-12-20T19:00:00",
    churchSlug: "lighthouse-walthamstow",
    description:
      "A candlelit Christingle service, a favourite with children and families.",
    season: "christmas",
  },
  {
    slug: "christmas-2026-cann-hall-carol-service",
    title: "Christmas Eve Carol Service",
    category: "Special Services",
    startDateTime: "2026-12-24T17:00:00",
    endDateTime: "2026-12-24T18:00:00",
    churchSlug: "cann-hall",
    description:
      "Cann Hall warmly invites you to its Christmas Eve carol service.",
    season: "christmas",
  },
  {
    slug: "christmas-2026-lighthouse-midnight-communion",
    title: "Midnight Communion",
    category: "Special Services",
    startDateTime: "2026-12-24T23:30:00",
    endDateTime: "2026-12-24T23:59:00",
    churchSlug: "lighthouse-walthamstow",
    description:
      "Welcome Christmas Day with Holy Communion at midnight.",
    season: "christmas",
  },
  {
    slug: "christmas-2026-cann-hall-christmas-day",
    title: "Christmas Day Celebration",
    category: "Worship",
    startDateTime: "2026-12-25T09:00:00",
    endDateTime: "2026-12-25T10:00:00",
    churchSlug: "cann-hall",
    description:
      "Celebrate the birth of Jesus on Christmas morning.",
    season: "christmas",
  },
  {
    slug: "christmas-2026-leyton-trinity-christmas-day",
    title: "Christmas Day All Age Worship",
    category: "Worship",
    startDateTime: "2026-12-25T10:00:00",
    endDateTime: "2026-12-25T11:00:00",
    churchSlug: "leyton-trinity",
    description:
      "All-age worship to celebrate Christmas Day together.",
    season: "christmas",
  },
  {
    slug: "christmas-2026-winchester-road-christmas-day",
    title: "Christmas Day All Age Worship",
    category: "Worship",
    startDateTime: "2026-12-25T10:30:00",
    endDateTime: "2026-12-25T11:30:00",
    churchSlug: "winchester-road",
    description:
      "All-age worship to celebrate Christmas Day together.",
    season: "christmas",
  },
  {
    slug: "christmas-2026-leytonstone-carol-service",
    title: "Carol Service",
    category: "Special Services",
    startDateTime: "2026-12-20T11:00:00",
    endDateTime: "2026-12-20T12:00:00",
    churchSlug: "leytonstone",
    description:
      "Join Leytonstone for a joyful carol service as Christmas draws near.",
    image: "/images/christmas-2026-leytonstone-poster.webp",
    season: "christmas",
  },
  {
    slug: "christmas-2026-leytonstone-christmas-day",
    title: "Christmas Day Celebration Service",
    category: "Worship",
    startDateTime: "2026-12-25T10:00:00",
    endDateTime: "2026-12-25T11:00:00",
    churchSlug: "leytonstone",
    description:
      "Celebrate the birth of Jesus on Christmas morning.",
    image: "/images/christmas-2026-leytonstone-poster.webp",
    season: "christmas",
  },
  {
    slug: "christmas-2026-leytonstone-watchnight",
    title: "Watchnight Service",
    category: "Special Services",
    startDateTime: "2026-12-31T23:00:00",
    endDateTime: "2026-12-31T23:59:00",
    churchSlug: "leytonstone",
    description:
      "See in the New Year with prayer and worship.",
    image: "/images/christmas-2026-leytonstone-poster.webp",
    season: "christmas",
  },
  {
    slug: "christmas-2026-woodford-community-christmas-lunch",
    title: "Community Christmas Lunch",
    category: "Community",
    startDateTime: "2026-12-14T12:00:00",
    endDateTime: "2026-12-14T13:30:00",
    churchSlug: "woodford",
    description:
      "This month's Community Lunch is a Christmas lunch. Please let Kathy know you're coming by Thursday 10 December, on 07710 698373.",
    season: "christmas",
  },
  {
    slug: "christmas-2026-woodford-carol-service",
    title: "Traditional Carol Service",
    category: "Special Services",
    startDateTime: "2026-12-20T10:30:00",
    endDateTime: "2026-12-20T11:30:00",
    churchSlug: "woodford",
    description:
      "A traditional carol service led by Janet Tweedale.",
    season: "christmas",
  },
  {
    slug: "christmas-2026-woodford-christmas-day",
    title: "Christmas Day Service",
    category: "Worship",
    startDateTime: "2026-12-25T10:00:00",
    endDateTime: "2026-12-25T11:00:00",
    churchSlug: "woodford",
    description:
      "Christmas morning worship led by Revd Kong Ching Hii.",
    season: "christmas",
  },
  {
    slug: "christmas-2026-trinity-debden-christingle",
    title: "Christingle",
    category: "Special Services",
    startDateTime: "2026-12-13T10:30:00",
    endDateTime: "2026-12-13T11:30:00",
    churchSlug: "loughton-trinity",
    description:
      "A Christingle service for the whole family. Fun, free and family-friendly.",
    season: "christmas",
  },
  {
    slug: "christmas-2026-trinity-debden-nativity",
    title: "Nativity Service",
    category: "Special Services",
    startDateTime: "2026-12-20T10:30:00",
    endDateTime: "2026-12-20T11:30:00",
    churchSlug: "loughton-trinity",
    description:
      "The Christmas story told for all ages. Fun, free and family-friendly.",
    season: "christmas",
  },
  {
    slug: "christmas-2026-trinity-debden-carols-by-candlelight",
    title: "Carols by Candlelight",
    category: "Special Services",
    startDateTime: "2026-12-24T16:00:00",
    endDateTime: "2026-12-24T17:00:00",
    churchSlug: "loughton-trinity",
    description:
      "Carols by candlelight for all ages on Christmas Eve. Fun, free and family-friendly.",
    season: "christmas",
  },
  {
    slug: "christmas-2026-south-chingford-christmas-day",
    title: "Christmas Day Service",
    category: "Worship",
    startDateTime: "2026-12-25T10:30:00",
    endDateTime: "2026-12-25T11:30:00",
    churchSlug: "south-chingford",
    description:
      "Celebrate the birth of Jesus on Christmas morning.",
    season: "christmas",
  },
  {
    slug: "christmas-2026-loughton-carols-and-coffee",
    title: "Carols and Coffee",
    category: "Community",
    startDateTime: "2026-12-17T11:00:00",
    endDateTime: "2026-12-17T12:00:00",
    churchSlug: "loughton",
    description:
      "Coffee and a carol singalong with the LMC Singers in Wesley's Café. Everyone is welcome.",
    image: "/images/christmas-2026-loughton-carols-and-coffee-poster.webp",
    season: "christmas",
  },
  {
    slug: "christmas-2026-loughton-carols-by-candlelight",
    title: "Carols by Candlelight",
    category: "Special Services",
    startDateTime: "2026-12-20T18:00:00",
    endDateTime: "2026-12-20T19:00:00",
    churchSlug: "loughton",
    description:
      "An evening of carols by candlelight as Christmas draws near. Everyone is welcome.",
    season: "christmas",
  },
  {
    slug: "christmas-2026-loughton-crib-service",
    title: "Crib Service",
    category: "Special Services",
    startDateTime: "2026-12-24T15:00:00",
    endDateTime: "2026-12-24T16:00:00",
    churchSlug: "loughton",
    description:
      "The Christmas story told around the crib on Christmas Eve afternoon.",
    season: "christmas",
  },
  {
    slug: "christmas-2026-loughton-midnight-communion",
    title: "Midnight Communion",
    category: "Special Services",
    startDateTime: "2026-12-24T23:30:00",
    endDateTime: "2026-12-24T23:59:00",
    churchSlug: "loughton",
    description:
      "Welcome Christmas Day with Holy Communion at midnight.",
    season: "christmas",
  },
  {
    slug: "christmas-2026-loughton-christmas-day",
    title: "Christmas Day Celebration",
    category: "Worship",
    startDateTime: "2026-12-25T10:30:00",
    endDateTime: "2026-12-25T11:30:00",
    churchSlug: "loughton",
    description:
      "Celebrate the birth of Jesus on Christmas morning.",
    season: "christmas",
  },
  {
    slug: "christmas-2026-loughton-carols-in-the-cafe",
    title: "Carols in the Café",
    category: "Special Services",
    startDateTime: "2026-12-27T10:30:00",
    endDateTime: "2026-12-27T11:30:00",
    churchSlug: "loughton",
    description:
      "Sing carols together in the café on the Sunday after Christmas.",
    season: "christmas",
  },
  {
    slug: "christmas-2026-shern-hall-carol-service",
    title: "Carol Service",
    category: "Special Services",
    startDateTime: "2026-12-20T11:00:00",
    endDateTime: "2026-12-20T13:00:00",
    churchSlug: "shern-hall",
    description:
      "A carol service, followed by a meal together. Everyone is welcome.",
    season: "christmas",
  },
  {
    slug: "christmas-2026-shern-hall-final-sunday",
    title: "Final Sunday Service of 2026",
    category: "Worship",
    startDateTime: "2026-12-27T11:00:00",
    endDateTime: "2026-12-27T12:00:00",
    churchSlug: "shern-hall",
    description:
      "Shern Hall's last Sunday service of the year.",
    season: "christmas",
  },
  {
    slug: "christmas-2026-shern-hall-watchnight",
    title: "Watchnight Service",
    category: "Special Services",
    startDateTime: "2026-12-31T22:30:00",
    endDateTime: "2026-12-31T23:59:00",
    churchSlug: "shern-hall",
    description:
      "See in the New Year with worship and testimonies.",
    season: "christmas",
  },
  // Not part of the Christmas listing: it opens the new year, so it's on the
  // events page only.
  {
    slug: "covenant-service-shern-hall-2027",
    title: "Covenant Service",
    category: "Special Services",
    startDateTime: "2027-01-03T11:00:00",
    endDateTime: "2027-01-03T12:00:00",
    churchSlug: "shern-hall",
    description:
      "Begin the new year by renewing our covenant with God, in the Methodist tradition.",
  },
];

// Messy Vintage at Loughton, sent by Jane Gooding. Monthly on a Saturday, but
// on the 1st or 2nd Saturday depending on the month, so each 2027 date is its
// own entry rather than a recurrence.
const MESSY_VINTAGE_2027 = [
  "2027-01-09", "2027-02-13", "2027-03-13", "2027-04-10", "2027-05-08", "2027-06-12",
  "2027-07-10", "2027-08-07", "2027-09-04", "2027-10-09", "2027-11-13", "2027-12-04",
];
events.push(
  ...MESSY_VINTAGE_2027.map((date): CircuitEvent => ({
    slug: `messy-vintage-loughton-${date}`,
    title: "Messy Vintage",
    category: "Community",
    startDateTime: `${date}T14:30:00`,
    endDateTime: `${date}T17:00:00`,
    churchSlug: "loughton",
    description:
      "A gentle, sociable way into worship for people in later life, in the spirit of Messy Church: Christ-centred fellowship, craft, conversation and afternoon tea, once a month on a Saturday afternoon. For more details, contact the Church Office on 020 8502 3071.",
    image: "/images/messy-vintage-loughton.webp",
  })),
);
