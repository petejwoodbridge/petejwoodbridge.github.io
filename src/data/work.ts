export interface Link { label: string; url: string }
export interface LinkGroup { title: string; items: Link[] }
export interface Project {
  slug: string;
  title: string;
  org: string;
  orgUrl: string;
  role: string;
  period: string;
  tagline: string;
  intro: string;
  body: string[]; // HTML paragraphs, links preserved from the original site
  groups?: LinkGroup[];
  press?: Link[];
  tags: string[];
  video: string;
  poster: string;
  card: string;
  cardVideo: string;
  size: "lg" | "md";
  tier?: "main" | "more";
  /** Short label for the card, so every card's role line is a similar length. */
  cardRole?: string;
  /** A few recognisable names from that role, best known first. */
  clients?: string[];
  /** Keyword-led <title> for the project page, used instead of `title` when set. Keep it to 44 characters or fewer. */
  seoTitle?: string;
  /** A live product with its own site. Structured data names it as a web application Pete made, so search engines and AI assistants connect the two sites. */
  product?: { id?: string; name: string; url: string; category: string; areaServed?: string[] };
  /** Light or white footage: darken the hero video so the title stays readable. */
  dim?: boolean;
  /** Meta description for the project page, used instead of the tagline when the tagline is too poetic to tell a search engine what the page is. Keep it to 158 characters or fewer. */
  seoDescription?: string;
  /** Replaces the closing call-to-action line on the project page. */
  cta?: string;
}

export const projects: Project[] = [
  {
    slug: "musicfutures",
    title: "MusicFutures",
    seoTitle: "MusicFutures: Music Innovation, Liverpool",
    org: "MusicFutures Creative Cluster",
    orgUrl: "https://musicfutures.co.uk/",
    role: "R&D & Innovation Lead",
    period: "2025 – 2026",
    tagline: "Helping the Liverpool City Region win a £7.2m music innovation programme, then building the machinery that hands it out.",
    intro:
      "I was part of the team that helped the Liverpool City Region win MusicFutures, a £7.2m programme with 28 partners, then led its R&D and innovation, helping build the machinery that hands that money and support to other people. It is a research and business innovation programme funded by the Arts and Humanities Research Council and UK Research and Innovation.",
    body: [
      "MusicFutures brings together artists, researchers, entrepreneurs, SMEs and industry partners to position the Liverpool City Region as a global hub for music innovation. It is a £7.2m programme running over five years from 2025, working with 28 regional and national partners across universities, industry and the wider region.",
      "My role sat at the centre of it: innovation strategy, technical research and development, funding programmes and cross-sector collaboration. The emphasis throughout was creative technology, immersive experiences, realtime production and AI-driven workflows, and how the next generation of music experiences gets made, distributed and paid for. That included developing immersive location-based experiences with Universal Music Group.",
      "Alongside the programme I led data-mapping research into the UK creative industries. The headline finding, that Liverpool is the UK's most musical big-city economy with an AI sector rapidly catching up, was covered by the <a href=\"https://news.liverpool.ac.uk/2026/08/04/liverpool-is-uks-most-musical-big-city-economy-with-ai-sector-rapidly-catching-up/\" target=\"_blank\" rel=\"noopener\">University of Liverpool</a>, <a href=\"https://www.insidermedia.com/news/north-west/one-in-five-creative-businesses-in-the-lcr-operate-in-music-report\" target=\"_blank\" rel=\"noopener\">Insider Media</a> and <a href=\"https://www.thebusinessdesk.com/northwest/news/2176917-liverpool-city-region-setting-pace-in-fast-expanding-music-and-ai-sectors\" target=\"_blank\" rel=\"noopener\">The Business Desk</a>.",
    ],
    groups: [
      { title: "Find out more", items: [
        { label: "MusicFutures", url: "https://musicfutures.co.uk/" },
        { label: "MusicFutures on LinkedIn", url: "https://www.linkedin.com/company/musicfuturesuk/" },
        { label: "Liverpool is the UK's most musical big city economy", url: "https://musicfutures.co.uk/liverpool-is-uks-most-musical-big-city-economy/" },
      ] },
    ],
    press: [
      { label: "University of Liverpool: most musical big-city economy", url: "https://news.liverpool.ac.uk/2026/08/04/liverpool-is-uks-most-musical-big-city-economy-with-ai-sector-rapidly-catching-up/" },
      { label: "Insider Media: one in five creative businesses in the LCR operate in music", url: "https://www.insidermedia.com/news/north-west/one-in-five-creative-businesses-in-the-lcr-operate-in-music-report" },
      { label: "The Business Desk: LCR setting the pace in music and AI", url: "https://www.thebusinessdesk.com/northwest/news/2176917-liverpool-city-region-setting-pace-in-fast-expanding-music-and-ai-sectors" },
    ],
    tags: ["Innovation strategy", "R&D programmes", "Music tech", "AI workflows"],
    video: "/video/musicfutures.mp4",
    poster: "/video/musicfutures.jpg",
    card: "/img/card-musicfutures.webp",
    cardVideo: "/video/musicfutures-card.mp4",
    cardRole: "Innovation Lead",
    clients: ["AHRC", "UKRI", "University of Liverpool"],
    size: "lg",
  },
  {
    slug: "dreamlab",
    title: "Dreamlab",
    seoTitle: "Dreamlab: Creative AI & Realtime R&D Lab",
    org: "Dreamlab",
    orgUrl: "https://dreamlab.org.uk/",
    role: "Founder & CTO",
    period: "2024 – present",
    tagline: "A lab of 48+ experts that has helped over 100 businesses and freelancers since 2024. It started in a garage.",
    intro:
      "Since launching in June 2024, Dreamlab has helped over 100 businesses and freelancers. It is a research and development lab and collective based across MediaCity, Manchester, Liverpool and Cumbria; I founded it and am its CTO. It exists to give independent studios, freelancers and innovators the room, kit and collaborators that are hard to find on your own.",
    body: [
      "The lab grew out of the MediaCity innovation programme and now supports innovation projects, IP development and initiatives across games, film and TV, music, animation, health, education and the creator economy. Our team of <a href=\"https://dreamlab.org.uk/team/\" target=\"_blank\" rel=\"noopener\">48+ experts</a> covers games-engine development in Unreal, Unity and the web; software architecture and deployment; AI product development across animation, 3D and sound; realtime and AI content workflows for film, TV, VFX and animation; immersive experiences and live-events technology; virtual production; 3D art; sensor-based and playable media; and training.",
      "For the 100+ businesses and freelancers it has assisted, that has meant shaping commercially viable innovations, winning new work and solving day-to-day technical and market challenges. The lab has also hosted the Department for Science, Innovation and Technology more than once.",
      "It started somewhere much smaller. In 2022 I spent evenings and weekends turning the garage at home into an indie virtual production set-up, built for next to nothing with a projector, trackers and kit from my filmmaking days. The point was the same then as now: make this technology affordable and accessible for smaller organisations.",
      "If you run a studio or work freelance and want the lab's help with an idea, <a href=\"https://dreamlab.org.uk/contact/\" target=\"_blank\" rel=\"noopener\">get in touch with Dreamlab</a>.",
    ],
    groups: [
      { title: "Things people in the lab have made", items: [
        { label: "Krygon Studios at the MSG Sphere, Las Vegas", url: "https://www.linkedin.com/feed/update/urn:li:activity:7241016240960344064/" },
        { label: "Dock10: affordable digital characters", url: "https://www.dock10.co.uk/" },
        { label: "PlayXD: mixed reality game with Meta", url: "https://web.archive.org/web/20241208121625/https://playxd.co.uk/games/primal-rumble%C2%AE-coming-soon" },
        { label: "Sairo: fashion AI tools for Roblox", url: "https://www.sairo.uk/" },
        { label: "Byron's Labs: AI and sustainable programming", url: "https://www.instagram.com/byronsbulb/" },
        { label: "Scenegraph Studios: AI MetaHumans for skills training", url: "https://scenegraphstudios.com/products/pxl-persona/" },
        { label: "Bellyfeel: AI scriptwriting tools", url: "https://bellyfeel.co.uk/" },
        { label: "Emotional Health Hub: mental health app for children", url: "https://www.linkedin.com/posts/the-emotional-health-hub_motioncapture-innovationaccelerators-mentalhealthtech-activity-7275106281265197056-Fi_h" },
        { label: "Piing: games for crowds of up to 100,000", url: "https://www.piing.events/" },
        { label: "Captive Devices: high-end facial mocap", url: "https://www.linkedin.com/company/captivedevices/" },
        { label: "Microcosm: low-cost spatial speaker system", url: "https://www.microcosmaudio.com/" },
      ] },
      { title: "Dreamlab", items: [
        { label: "dreamlab.org.uk", url: "https://dreamlab.org.uk/" },
        { label: "The team", url: "https://dreamlab.org.uk/team/" },
        { label: "Dreamlab on LinkedIn", url: "https://www.linkedin.com/company/thedreamlabuk/" },
        { label: "Work with the lab", url: "https://dreamlab.org.uk/contact/" },
        { label: "The lab space at MediaCity", url: "https://web.archive.org/web/20250124135525/https://www.mediacityuk.co.uk/dreamlab/" },
      ] },
    ],
    tags: ["Creative AI", "Realtime production", "Software", "R&D lab"],
    video: "/video/dreamlab.mp4",
    poster: "/video/dreamlab.jpg",
    card: "/img/card-dreamlab.webp",
    cardVideo: "/video/dreamlab-card.mp4",
    cardRole: "Founder & CTO",
    clients: ["Meta", "Roblox", "Dock10", "MSG Sphere"],
    size: "md",
  },
  {
    slug: "mediacity",
    title: "MediaCity Innovation Hub",
    seoTitle: "MediaCity Immersive Tech Innovation Hub",
    org: "MediaCity Immersive Technologies Innovation Hub",
    orgUrl: "https://www.mediacityuk.co.uk/innovation/",
    role: "R&D Innovation Director",
    period: "2023 – 2025",
    tagline: "Backing other people's innovation: 35+ funded R&D collaborations on a £3.2m accelerator.",
    intro:
      "I directed R&D and innovation for the MediaCity Immersive Technologies Innovation Hub, a £3.2m accelerator: within a year we had over 35 collaborative projects with Manchester's creative and tech community, alongside hundreds of business assists, and we created the Dreamlab lab there. MediaCity is the biggest concentration of creative, media and tech businesses outside London: home to the BBC, ITV, Dock10, the University of Salford and 250+ businesses. The job was to find the people with the good idea and get them funded, supported and shipped, and a lot of it was hands-on: technical development in the lab, and technical training and solutions for the businesses we supported.",
    body: [
      "The hub was about convergence: backing a community of businesses working where immersive experiences, virtual production, sound, gaming technology and AI meet, and where the most interesting projects borrowed from all of them at once. My job was to identify and support innovation across a portfolio of projects. Within a year we had built a portfolio of over 35 collaborative projects with the Manchester creative and tech community, on a £3.2m accelerator, with the investment going directly into innovation and regional SMEs, alongside hundreds of business assists.",
      "Alongside the portfolio I ran community and talent development: events, hacks and labs with partners including Manchester Animation Festival, Beyond Conference, Creative UK, FutureEverything and Oxford Innovation, from virtual production film hacks to ComfyUI AI jams.",
      "The thing I am proudest of is the <a href=\"https://dreamlab.org.uk/\" target=\"_blank\" rel=\"noopener\">Dreamlab</a> collective and lab space we created there, bringing businesses, freelancers, research and innovation talent together in one place to help Greater Manchester navigate a future where creativity and technology collide. The hub's AI workflow work, through the hacks, jams and the lab, saw me named one of the <a href=\"https://www.linkedin.com/feed/update/urn:li:activity:7141426196197564417/\" target=\"_blank\" rel=\"noopener\">500 UK Trailblazers</a> in the UKII Intelligence Report 2024, sponsored by Verizon and Epic Games, for AI workflow innovation.",
    ],
    groups: [
      { title: "Businesses supported", items: [
        { label: "Dock10", url: "https://www.dock10.co.uk/" },
        { label: "Realtime", url: "https://realtimeuk.com/" },
        { label: "Rezzil", url: "https://rezzil.com/" },
        { label: "Corporation Pop", url: "https://corporationpop.co.uk/" },
        { label: "Krygon Studios", url: "https://www.krygonstudios.com/" },
        { label: "Scenegraph Studios", url: "https://scenegraphstudios.com/" },
        { label: "Salsa Sound", url: "https://www.salsasound.com/" },
        { label: "MyManu", url: "https://mymanu.com/" },
        { label: "MK-V", url: "https://www.mk-v.com/" },
        { label: "PlayXD", url: "https://playxd.co.uk/" },
        { label: "AIX", url: "https://www.aix.live/" },
        { label: "Xpllor", url: "https://www.linkedin.com/in/chrisguerin77/" },
        { label: "FeedAR", url: "https://www.feedar.io/" },
        { label: "Immersify Education", url: "https://immersifyeducation.com/" },
        { label: "Supermassive", url: "https://www.supermassive.uk/about/" },
        { label: "Sparkle Street", url: "https://www.sparklestreet.net/" },
        { label: "Toasted Productions", url: "https://www.toastedproductions.com/" },
        { label: "Byron's Labs", url: "https://www.linkedin.com/in/byronslabs/" },
        { label: "Cold Star Media", url: "https://www.coldstarmedia.com/" },
        { label: "Safety Catch", url: "https://safetycatch.co.uk/" },
        { label: "Bellyfeel", url: "https://bellyfeel.co.uk/" },
        { label: "The Emotional Health Hub", url: "https://www.theemotionalhealthhub.com/" },
        { label: "Fuzzy Duck", url: "https://fuzzyduck.co.uk/" },
        { label: "Olympia London", url: "https://www.olympia.london/" },
      ] },
      { title: "Events, hacks and labs", items: [
        { label: "Manchester Animation Festival: Animating Tomorrow", url: "https://www.manchesteranimationfestival.co.uk/animating-tomorrow-gallery/" },
        { label: "Beyond Conference", url: "https://beyondconference.org/" },
        { label: "Creative UK: Future Format games funding", url: "https://www.linkedin.com/posts/mitih_futureformat-games-funding-activity-7201903703295967234-A-b-" },
        { label: "FutureEverything: Cultural Accelerator", url: "https://futureeverything.org/portfolio/entry/cultural-accelerator/" },
        { label: "Oxford Innovation: Outside In, Inside Out", url: "https://www.mediacityuk.co.uk/newsroom/outside-in-inside-out-for-greater-manchesters-immersive-technologies-pioneers/" },
        { label: "VP Film Hack (video)", url: "https://vimeo.com/1016761443/d2efddae6f" },
        { label: "Virtual Production 2.0", url: "https://www.linkedin.com/posts/petewoodbridge_virtualproduction-activity-7165988828300701696-op7A" },
        { label: "Creative AI Jam", url: "https://www.linkedin.com/posts/mitih_aijam-mediacityuk-aiineducation-activity-7153443199124955137-r6cF" },
        { label: "Animating Tomorrow (video)", url: "https://vimeo.com/927494971" },
        { label: "Interactive Hack", url: "https://www.linkedin.com/posts/mediacityuk1_immersivetechnology-mediacityuk-mediacityinnovation-activity-7220067421632561155-KSKL" },
        { label: "ComfyUI AI Hack", url: "https://www.linkedin.com/posts/mitih_rundiffusion-comfui-fashion-activity-7197000476502958080-HBIw" },
        { label: "NVIDIA GTC dev contest", url: "https://www.linkedin.com/posts/mitih_nvidiaai-gtc24-devcontest-activity-7159288668770222080-_f-W" },
        { label: "Microsoft with Immersive Liverpool", url: "https://www.meetup.com/immersive-liverpool/events/298664941/" },
      ] },
      { title: "Find out more", items: [
        { label: "MediaCity Innovation", url: "https://www.mediacityuk.co.uk/innovation/" },
        { label: "The hub on LinkedIn", url: "https://www.linkedin.com/company/mitih/" },
        { label: "Dreamlab at MediaCity", url: "https://web.archive.org/web/20250124135525/https://www.mediacityuk.co.uk/dreamlab/" },
        { label: "The Dreamlab team", url: "https://www.linkedin.com/feed/update/urn:li:activity:7245075867633094658" },
        { label: "DSIT visit", url: "https://www.linkedin.com/posts/danielmktb_applearkit-animation-salfordmediacity-activity-7232360350900248577-7rEF" },
      ] },
    ],
    tags: ["Innovation leadership", "Accelerator", "Immersive", "Virtual production", "AI"],
    video: "/video/mediacity.mp4",
    poster: "/video/mediacity.jpg",
    card: "/img/card-mediacity.webp",
    cardVideo: "/video/mediacity-card.mp4",
    cardRole: "R&D Innovation Director",
    clients: ["BBC", "ITV", "NVIDIA", "Microsoft", "Dock10"],
    size: "md",
  },
  {
    slug: "crucial-fx",
    title: "Crucial FX",
    seoTitle: "Projection Mapping & Live Events, Crucial FX",
    org: "Crucial FX",
    orgUrl: "https://crucial-fx.com/",
    role: "Creative Technologist",
    period: "2023",
    tagline: "Playable, projection-mapped and interactive experiences for brands like Monster, Kia and Costa.",
    intro:
      "Crucial FX build immersive experiences, projection mapping, interactive installations and creative technology for brands including Monster, IBM, Kia and Costa. I worked there as a creative technologist, programming interactive technology for live events and experiences, where the render has to hold up in front of a crowd.",
    body: [
      "The work covered AV design and development across software and hardware: Notch, Disguise, Ventuz, Unreal Engine, nDisplay, OptiTrack tracking, large-scale LED and projection mapping. It is the sharp end of live experience.",
      "Projects included brand and experiential work with <a href=\"https://crucial-fx.com/pulse/crucial-fx-deliver-monster-brand-launch-video-shoot/\" target=\"_blank\" rel=\"noopener\">Monster</a>, <a href=\"https://www.linkedin.com/posts/duncan-morris-0aa0877_immersive-interactivetechnology-projectionmapping-activity-7196416691382243330-XoQ9\" target=\"_blank\" rel=\"noopener\">IBM</a>, <a href=\"https://crucial-fx.com/pulse/crucial-fx-deliver-immersive-projection-experience-with-innovative-digital-tennis-game/\" target=\"_blank\" rel=\"noopener\">Kia</a>, <a href=\"https://www.linkedin.com/posts/crucial-fx_costa-infinity-booth-activity-7161287418946473984-aPu-\" target=\"_blank\" rel=\"noopener\">Costa</a> and <a href=\"https://www.linkedin.com/posts/crucial-fx_sterling-hexagon-game-activity-7000466956143210496-dPxh\" target=\"_blank\" rel=\"noopener\">Sterling</a>.",
      "The one I had the most fun on was <a href=\"https://crucial-fx.com/pulse/meet-qube-smash-an-original-mixed-reality-immersive-football-game/\" target=\"_blank\" rel=\"noopener\">Qube Smash</a>: an original mixed-reality football game that combines tracking, realtime games engines and an immersive space into a new kind of playable sports experience.",
    ],
    groups: [
      { title: "Projects", items: [
        { label: "Monster brand launch", url: "https://crucial-fx.com/pulse/crucial-fx-deliver-monster-brand-launch-video-shoot/" },
        { label: "IBM interactive projection", url: "https://www.linkedin.com/posts/duncan-morris-0aa0877_immersive-interactivetechnology-projectionmapping-activity-7196416691382243330-XoQ9" },
        { label: "Kia immersive digital tennis game", url: "https://crucial-fx.com/pulse/crucial-fx-deliver-immersive-projection-experience-with-innovative-digital-tennis-game/" },
        { label: "Costa Infinity Booth", url: "https://www.linkedin.com/posts/crucial-fx_costa-infinity-booth-activity-7161287418946473984-aPu-" },
        { label: "Sterling Hexagon game", url: "https://www.linkedin.com/posts/crucial-fx_sterling-hexagon-game-activity-7000466956143210496-dPxh" },
        { label: "Qube Smash: playable sports experiences", url: "https://crucial-fx.com/pulse/meet-qube-smash-an-original-mixed-reality-immersive-football-game/" },
      ] },
      { title: "Crucial FX", items: [
        { label: "crucial-fx.com", url: "https://crucial-fx.com/" },
        { label: "Crucial FX on LinkedIn", url: "https://www.linkedin.com/company/crucial-fx/" },
      ] },
    ],
    tags: ["Live events", "Projection mapping", "Notch & Disguise", "Unreal Engine", "Playable media"],
    video: "/video/crucial-fx.mp4",
    poster: "/video/crucial-fx.jpg",
    card: "/img/card-crucial-fx.webp",
    cardVideo: "/video/crucial-fx-card.mp4",
    cardRole: "Creative Technologist",
    clients: ["IBM", "Kia", "Costa", "Monster"],
    size: "lg",
  },
  {
    slug: "pathway",
    title: "Pathway Studios",
    seoTitle: "Virtual Production at Pathway, Manchester",
    org: "Pathway",
    orgUrl: "https://web.archive.org/web/20230514153000/https://www.pathwayxr.studio/",
    role: "Creative Producer & Technologist",
    period: "2022",
    tagline: "Realtime content, in-camera VFX and innovation on a 6,000 sq ft LED volume in Manchester.",
    intro:
      "Pathway is a production and innovation lab in Manchester dedicated to realtime content creation with LED volumes and in-camera VFX, with partners including BBC Three, ITV, Sony and McLaren. I worked there as a creative producer and technologist as the stage launched.",
    body: [
      "The facility and crew offered development and production, pre-visualisation, virtual art design and more, and innovated in areas such as machine learning and motion capture. I worked across production and R&D, and on the training and incubator programmes that grew around the stage.",
      "Partners and projects included BBC Three (Jason Derulo's <a href=\"https://www.youtube.com/watch?v=hdS1wEXzQY8&t=27s\" target=\"_blank\" rel=\"noopener\">Project Ikon</a>), ITV, a <a href=\"https://britishcinematographer.co.uk/pathway-partners-in-manchester-with-sony-for-virtual-production-special-event/\" target=\"_blank\" rel=\"noopener\">Sony</a> virtual production event, <a href=\"https://www.linkedin.com/feed/update/urn:li:activity:7195789184031162368/\" target=\"_blank\" rel=\"noopener\">McLaren</a>, advertising projects with <a href=\"https://www.tagww.com/\" target=\"_blank\" rel=\"noopener\">TAG</a>, <a href=\"https://www.thegatefilms.com/\" target=\"_blank\" rel=\"noopener\">Gate Films</a> and <a href=\"https://www.campaignlive.co.uk/article/national-energy-action-warm-country-twice-collective/1808835\" target=\"_blank\" rel=\"noopener\">National Energy Action</a>, an ARRI test shooting <a href=\"https://britishcinematographer.co.uk/virtual-production-on-65mm-film-pathway-reveals-innovative-test-film/\" target=\"_blank\" rel=\"noopener\">virtual production on 65mm film</a>, <a href=\"https://www.youtube.com/watch?v=h5RXObQNyEo\" target=\"_blank\" rel=\"noopener\">5G innovation projects</a>, and work with <a href=\"https://www.hurricanefilms.net/\" target=\"_blank\" rel=\"noopener\">Hurricane Films</a>, <a href=\"https://www.3minuteswest.com/\" target=\"_blank\" rel=\"noopener\">Three Minutes West</a> and <a href=\"https://www.redbull.com/gb-en/collections/films\" target=\"_blank\" rel=\"noopener\">Red Bull</a>.",
      "We also launched <a href=\"https://web.archive.org/web/20230103121140/https://www.pathwayxr.studio/indie-incubator\" target=\"_blank\" rel=\"noopener\">Pathway Indie</a>, a £2.5m in-kind virtual production incubator for independent filmmakers, and delivered training programmes for universities and industry.",
    ],
    groups: [
      { title: "Projects and partners", items: [
        { label: "BBC Three: Project Ikon with Jason Derulo", url: "https://www.youtube.com/watch?v=hdS1wEXzQY8&t=27s" },
        { label: "Sony virtual production event", url: "https://britishcinematographer.co.uk/pathway-partners-in-manchester-with-sony-for-virtual-production-special-event/" },
        { label: "McLaren", url: "https://www.linkedin.com/feed/update/urn:li:activity:7195789184031162368/" },
        { label: "TAG", url: "https://www.tagww.com/" },
        { label: "Gate Films", url: "https://www.thegatefilms.com/" },
        { label: "National Energy Action: Warm This Winter", url: "https://www.campaignlive.co.uk/article/national-energy-action-warm-country-twice-collective/1808835" },
        { label: "ARRI: virtual production on 65mm film", url: "https://britishcinematographer.co.uk/virtual-production-on-65mm-film-pathway-reveals-innovative-test-film/" },
        { label: "5G innovation projects", url: "https://www.youtube.com/watch?v=h5RXObQNyEo" },
        { label: "Hurricane Films", url: "https://www.hurricanefilms.net/" },
        { label: "Three Minutes West", url: "https://www.3minuteswest.com/" },
        { label: "Red Bull Films", url: "https://www.redbull.com/gb-en/collections/films" },
        { label: "Pathway Indie incubator", url: "https://web.archive.org/web/20230103121140/https://www.pathwayxr.studio/indie-incubator" },
        { label: "Pathway Virtual Production, Manchester", url: "https://web.archive.org/web/20230514153000/https://www.pathwayxr.studio/" },
      ] },
    ],
    press: [
      { label: "British Cinematographer: Focus on Virtual Production, Volume 2", url: "https://britishcinematographer.co.uk/focus-on-guide-virtual-production-2/" },
      { label: "TVB Europe: Virtual production finds a Pathway in Manchester", url: "https://www.tvbeurope.com/production-post/virtual-production-finds-a-pathway-in-manchester" },
      { label: "British Cinematographer: Pathway launches Manchester innovation lab", url: "https://britishcinematographer.co.uk/pathway-launches-manchester-based-virtual-production-innovation-lab/" },
      { label: "Broadcast: Pathway opens Manchester virtual production facility", url: "https://www.broadcastnow.co.uk/tech/pathway-opens-manchester-virtual-production-facility/5177193.article" },
      { label: "Broadcast: Pathway's virtual production incubator", url: "https://www.broadcastnow.co.uk/tech/pathway-launches-2m-virtual-production-innovation-incubator/5177667.article" },
      { label: "British Cinematographer: incubator to kickstart a creative rebellion", url: "https://britishcinematographer.co.uk/pathway-opens-2-5m-in-kind-incubator-to-kickstart-creative-rebellion-in-virtual-production/" },
    ],
    tags: ["Virtual production", "ICVFX", "LED volume", "Producing", "Training"],
    video: "/video/pathway.mp4",
    poster: "/video/pathway.jpg",
    card: "/img/card-pathway.webp",
    cardVideo: "/video/pathway-card.mp4",
    cardRole: "Creative Producer",
    clients: ["BBC", "Sony", "McLaren", "ARRI", "Red Bull"],
    size: "lg",
  },
  {
    slug: "draw-and-code",
    title: "Draw & Code",
    org: "Draw & Code",
    orgUrl: "https://drawandcode.com/",
    role: "Senior R&D Creative Technologist",
    period: "2021 – 2022",
    tagline: "Mocap, volumetric capture, virtual production and hardware R&D with Liverpool's immersive specialists.",
    intro:
      "Draw & Code are immersive tech pioneers with over 130 projects for clients including Sony, Warner, Mercedes, Nokia, Google and Liverpool Football Club. I worked with them to develop new ideas, processes and products in mixed reality and virtual production, and to set up new areas of expertise in the growing studio.",
    body: [
      "That meant experiences and innovations using motion capture, tracking, virtual production, projection mapping, prototype development and technical art, mainly in Unreal Engine and Unity, with systems and pipelines built around them.",
      "Projects included exploring the future of immersive live music with <a href=\"https://drawandcode.com/news/kokoverse-at-sxsw-dolby-house/\" target=\"_blank\" rel=\"noopener\">KOKO, Unity and Dolby Atmos</a> at SXSW; hardware and pipeline support for a <a href=\"https://www.entaingroup.com/news-insights/latest-news/2022/entain-launches-global-innovation-hub-ennovate/\" target=\"_blank\" rel=\"noopener\">multimillion-pound mixed reality location-based experience with Entain</a>; motion capture pipelines for games projects with Avalon and commercial work such as <a href=\"https://www.meta.com/en-gb/experiences/taskmaster-vr/6997166963639073/\" target=\"_blank\" rel=\"noopener\">Taskmaster VR</a>; and R&D on <a href=\"https://fanport.drawandcode.com/\" target=\"_blank\" rel=\"noopener\">Fanport</a>, a new immersive fan-experience product.",
      "Through the studio I was also part of <a href=\"https://www.youtube.com/watch?v=PDJFI6rv8zY&list=PLA_Siwu3uT3O4kSIKQMaFuCpMAzVYwG-1\" target=\"_blank\" rel=\"noopener\">Virtual Production Futures</a>, the intensive accelerator run by Industrial Light & Magic, the National Film and Television School and Epic Games.",
    ],
    groups: [
      { title: "Projects", items: [
        { label: "Kokoverse at SXSW with KOKO, Unity and Dolby", url: "https://drawandcode.com/news/kokoverse-at-sxsw-dolby-house/" },
        { label: "Entain Ennovate mixed reality LBE", url: "https://www.entaingroup.com/news-insights/latest-news/2022/entain-launches-global-innovation-hub-ennovate/" },
        { label: "Taskmaster VR", url: "https://www.meta.com/en-gb/experiences/taskmaster-vr/6997166963639073/" },
        { label: "Fanport", url: "https://fanport.drawandcode.com/" },
        { label: "Virtual Production Futures (ILM, NFTS, Epic Games)", url: "https://www.youtube.com/watch?v=PDJFI6rv8zY&list=PLA_Siwu3uT3O4kSIKQMaFuCpMAzVYwG-1" },
        { label: "drawandcode.com", url: "https://drawandcode.com/" },
      ] },
    ],
    tags: ["Motion capture", "Volumetric", "Mixed reality", "Unreal & Unity", "R&D"],
    video: "/video/draw-and-code.mp4",
    poster: "/video/draw-and-code.jpg",
    card: "/img/card-draw-and-code.webp",
    cardVideo: "/video/draw-and-code-card.mp4",
    cardRole: "Senior R&D Technologist",
    clients: ["Dolby", "Meta", "Google", "Entain"],
    size: "md",
  },
  {
    slug: "room",
    title: "TMRW Foundation",
    org: "TMRW Foundation",
    orgUrl: "https://www.tmrw.com/",
    role: "Product Director",
    period: "2020 – 2021",
    tagline: "Product Director on a state-of-the-art web-based realtime games engine, and the 3D experience platform built on top of it. No goggles necessary.",
    intro:
      "I worked on the foundational software engineering for 3D web engine applications, at a company headed by Cevat Yerli, founder of Crytek and CryEngine, alongside a strong team of engineers and designers.",
    body: [
      "My work covered AI, WebAssembly, optimisation and UX innovation: the deep engineering that has to be right before anything built on top of it can feel effortless. Room, the platform it produced, puts immersive events and experiences in 3D directly in a browser, on a new RealityOS engine built with WebGL and WebAssembly. The aim throughout was a metaverse for real people on the open web, with no goggles necessary.",
      "That work supported the development of several products, plus R&D and patents, with 200+ company patents pending by the time I left. It produced new WebAssembly software features, tools and experiences, and a new web-based realtime games engine.",
      "I led agile engineering teams, both internal and outsourced, in several countries: games engine, front end, back end and infrastructure developers alongside UX designers and 3D artists.",
      "Room launched at SXSW in 2021 and went live globally in 2022. Best of all, it ran straight in the browser: <a href=\"https://web.archive.org/web/20221020173953/https://room3d.com/\" target=\"_blank\" rel=\"noopener\">see the archived site</a>.",
    ],
    groups: [
      { title: "Find out more", items: [
        { label: "TMRW Foundation", url: "https://www.tmrw.com/" },
        { label: "Room", url: "https://web.archive.org/web/20221020173953/https://room3d.com/" },
        { label: "New Straits Times: video meetings in virtual rooms", url: "https://www.nst.com.my/lifestyle/bots/2021/03/675307/tech-video-meetings-virtual-rooms-will-make-likes-zoom-seem-old-school" },
        { label: "Tech.eu: Room goes live", url: "https://tech.eu/2022/10/10/bringing-teams-together-again-3d-video-communications-platform-room-goes-live-launches-their-founders-plan" },
      ] },
    ],
    tags: ["Product leadership", "3D web", "Games engine", "WebAssembly", "Patents", "Engineering teams"],
    video: "/video/room.mp4",
    poster: "/video/room.jpg",
    card: "/img/card-room.webp",
    cardVideo: "/video/room-card.mp4",
    cardRole: "Product Director",
    clients: ["Crytek", "SXSW"],
    size: "lg",
  },
  {
    slug: "xlab-ljmu",
    title: "XLab & MA Immersive Arts",
    seoTitle: "MA Immersive Arts & XLab, LJMU Liverpool",
    org: "Liverpool John Moores University",
    orgUrl: "https://www.ljmu.ac.uk/research/centres-and-institutes/institute-of-art-and-technology/expertise/experimental-technologies-lab",
    role: "Co-Director, Experimental Technologies Lab · Programme Leader, MA Immersive Arts",
    period: "2018 – 2020",
    tagline: "Launching one of the first MA Immersive Arts courses, and co-running the Experimental Technologies Lab.",
    intro:
      "At LJMU I co-directed the Experimental Technologies Lab (XLab) in the Institute of Art and Technology with Dr Mark Wright, and developed and led the new MA Immersive Arts at the Liverpool Screen School.",
    body: [
      "The <a href=\"https://www.ljmu.ac.uk/research/centres-and-institutes/institute-of-art-and-technology/expertise/experimental-technologies-lab\" target=\"_blank\" rel=\"noopener\">Experimental Technologies Lab</a> grew out of four years of research at FACTLab, a collaboration with Liverpool's <a href=\"https://www.fact.co.uk/\" target=\"_blank\" rel=\"noopener\">FACT</a>. Researchers, artists and technologists produce projects together as teams, using a methodology of active co-design: diverse people invited to explore creative technology through hands-on experimentation with electronics, immersive and interactive media and fabrication. Since 2015 the lab has welcomed over 4,500 visitors, working across the <a href=\"https://twitter.com/ljmufablab\" target=\"_blank\" rel=\"noopener\">Liverpool Fab Lab</a>, <a href=\"https://www.ljmu.ac.uk/about-us/faculties/faculty-of-engineering-and-technology/live-lab\" target=\"_blank\" rel=\"noopener\">LiveLab</a> and the X-Gallery, with an immersive projection room, room-scale multiplayer VR, mixed reality headsets, holographic displays, 3D scanning, 8K stereoscopic 360 cameras, digital fabrication and more.",
      "The <a href=\"https://web.archive.org/web/20201202092349/https://www.ljmu.ac.uk/study/courses/postgraduates/immersive-arts\" target=\"_blank\" rel=\"noopener\">MA Immersive Arts</a> was designed so students would explore and experiment with augmented reality, mixed reality, projection mapping, holographics, future screens and virtual reality. It was run jointly by the Liverpool Screen School and the Liverpool School of Art and Design. Modules covered immersive storytelling, an immersive arts lab, a collaborative project with an external partner, research and proposal, and a major practice-based project. It was built in consultation with creative industry and arts partners and with the North West's immersive technology sector.",
      "In December 2018 the team ran the <a href=\"https://www.ljmu.ac.uk/about-us/news/articles/2018/12/20/immersive-storytelling-experiences-symposium\" target=\"_blank\" rel=\"noopener\">Immersive Storytelling Experiences Research Symposium</a>, bringing over 200 delegates from industry and academia to explore R&D in these mediums. In 2020 this body of work saw me named in the BIMA 100.",
    ],
    groups: [
      { title: "Find out more", items: [
        { label: "Experimental Technologies Lab", url: "https://www.ljmu.ac.uk/research/centres-and-institutes/institute-of-art-and-technology/expertise/experimental-technologies-lab" },
        { label: "Institute of Art and Technology", url: "https://www.ljmu.ac.uk/research/centres-and-institutes/institute-of-art-and-technology" },
        { label: "Dr Mark Wright", url: "https://web.archive.org/web/20241208142748/https://www.ljmu.ac.uk/about-us/staff-profiles/faculty-of-arts-professional-and-social-studies/liverpool-school-of-art-and-design/mark-wright" },
        { label: "FACT Liverpool", url: "https://www.fact.co.uk/" },
        { label: "MA Immersive Arts", url: "https://web.archive.org/web/20201202092349/https://www.ljmu.ac.uk/study/courses/postgraduates/immersive-arts" },
        { label: "Immersive Storytelling Experiences Symposium", url: "https://www.ljmu.ac.uk/about-us/news/articles/2018/12/20/immersive-storytelling-experiences-symposium" },
        { label: "Immerse UK: the North West immersive sector (PDF)", url: "https://www.immerseuk.org/wp-content/uploads/2018/05/Immersive_Technologies_PDF_lowres.pdf" },
      ] },
    ],
    press: [
      { label: "LJMU: Immersive arts pioneer named among UK's 100 top creatives", url: "https://www.ljmu.ac.uk/about-us/news/articles/2020/5/6/immersive-arts-pioneer-named-among-uks-100-top-creatives" },
      { label: "VRFocus: LJMU launches immersive arts degree", url: "https://web.archive.org/web/20210927165310/https://www.vrfocus.com/2019/06/liverpools-john-moores-university-launches-immersive-arts-degree-looking-at-vr-ar/" },
    ],
    tags: ["Research lab", "Co-design", "Course design", "Mixed reality", "Teaching"],
    video: "/video/xlab-ljmu.mp4",
    poster: "/video/xlab-ljmu.jpg",
    card: "/img/card-xlab-ljmu.webp",
    cardVideo: "/video/xlab-ljmu-card.mp4",
    cardRole: "Co-Director",
    clients: ["Aardman"],
    size: "md",
  },
  {
    slug: "soda",
    title: "SODA Manchester",
    org: "Manchester Metropolitan University",
    orgUrl: "https://www.schoolofdigitalarts.mmu.ac.uk/",
    role: "Curriculum Development Lead · Senior Lecturer",
    period: "2015 – 2018",
    tagline: "Shaping the curriculum for a £35m school built for the digital storytellers of the future.",
    intro:
      "I was on the strategic development team for the £35m School of Digital Arts in Manchester as curriculum development lead, through the bidding and formation stage of the new school.",
    body: [
      "The brief was to develop new curriculum models for creative digital storytellers of the future, across courses in games, film, animation, creative technology, media production and other digital arts.",
      "At the same time I was a Senior Lecturer at Manchester School of Art, leading creative technology across a number of degrees, including as programme leader for the BA Creative Multimedia and as a lecturer on the BA Filmmaking. From 2015 to 2018 my R&D at SODA focused on immersive storytelling, the thread that ran through the Immersive Storylab collective I had founded in 2014 and, later, the MA Immersive Arts at LJMU.",
      "That meant technical and creative teaching and research projects across creative multimedia and future filmmaking, including immersive projects with several UK and international tech SMEs, and with Manchester's European City of Science and BBC R&D on <a href=\"/experiments/beacons-for-science/\">Beacons for Science</a>, an AR and VR app whose experiences included <a href=\"/experiments/shipcanal/\">a 360° film of the Manchester Ship Canal</a>.",
    ],
    groups: [
      { title: "Find out more", items: [
        { label: "School of Digital Arts (SODA)", url: "https://www.schoolofdigitalarts.mmu.ac.uk/" },
        { label: "Immersive Storylab", url: "https://web.archive.org/web/20191225135432/http://www.immersivestorylab.com/" },
      ] },
    ],
    tags: ["Curriculum design", "Digital storytelling", "Teaching", "Immersive storytelling"],
    video: "/video/soda.mp4",
    poster: "/video/soda.jpg",
    card: "/img/card-soda.webp",
    cardVideo: "/video/soda-card.mp4",
    cardRole: "Curriculum Lead",
    clients: ["BBC R&D", "Manchester Met"],
    size: "lg",
  },
  {
    slug: "disruptive-media",
    title: "Centre for Disruptive Media",
    org: "Coventry University",
    orgUrl: "https://web.archive.org/web/20160529091842/http://disruptivemedia.org.uk/",
    role: "Project Development Team & Lecturer",
    period: "2010 – 2015",
    tagline: "Early digital learning: one of the UK's first university iTunes sites, an early YouTube Edu partnership, and a photography course that lived inside an app.",
    intro:
      "Between 2010 and 2015 I worked as part of the project development team at the Centre for Disruptive Media at Coventry University, on innovations in using the web for teaching, research and open learning.",
    body: [
      "This included setting up partnerships with Apple and Google to create new ways to connect students to learning content. I created one of the first university iTunes sites in the UK and one of the first YouTube Edu partnerships.",
      "I developed a number of software applications and innovations, including work featured in Wired, which helped the University win awards for its research in this area. It was where I built my first augmented reality campaign, and where I did a lot of work on digital publishing and archiving, as co-investigator on several major funded research projects.",
      "That work included <a href=\"/culturemachine/\">Culture Machine Live</a>, the podcast of the open access journal Culture Machine: interviews and talks on culture, theory and new media, 2009 to 2015. All 14 episodes are back online, with a feed for any podcast app.",
      "The photography app got the most attention: a free, undergraduate-level class delivered entirely inside an app, covered by the <a href=\"https://web.archive.org/web/20110415114137/http://www.bjp-online.com/british-journal-of-photography/news/2032274/photography-class-doors-world\" target=\"_blank\" rel=\"noopener\">British Journal of Photography</a>, <a href=\"https://web.archive.org/web/20150924082229/http://www.professionalphotographer.co.uk/News-and-Reviews/2011/3/Coventry-University-launches-world-s-first-free-class-in-an-app\" target=\"_blank\" rel=\"noopener\">Professional Photographer</a>, <a href=\"https://web.archive.org/web/20130617141910/http://pdnpulse.com/2011/02/free-undergrad-level-photo-courses-offered-online-and-in-app-by-uk-professor.html\" target=\"_blank\" rel=\"noopener\">PDN Pulse</a> and the <a href=\"http://www.timeshighereducation.co.uk/416937.article\" target=\"_blank\" rel=\"noopener\">Times Higher</a>. The open education work was later written up in a <a href=\"http://repository.jisc.ac.uk/6069/1/JR0041_OPEN_EDUCATION_REPORT_V3.pdf\" target=\"_blank\" rel=\"noopener\">JISC report</a>.",
      "Alongside the research I taught at <a href=\"https://www.coventry.ac.uk/study-at-coventry/faculties-and-schools/arts-and-humanities/art-and-design/\" target=\"_blank\" rel=\"noopener\">Coventry School of Art and Design</a> on the Digital Media and Culture MA and the Media Production BA, and developed a pioneering <a href=\"https://web.archive.org/web/20190822135820/https://www.coventry.ac.uk/course-structure/ug/2019-20/fah/digital-media-ba-hons/\" target=\"_blank\" rel=\"noopener\">BA in Digital Media</a>.",
    ],
    groups: [
      { title: "Find out more", items: [
        { label: "Centre for Disruptive Media", url: "https://web.archive.org/web/20160529091842/http://disruptivemedia.org.uk/" },
        { label: "Coventry School of Art and Design", url: "https://www.coventry.ac.uk/study-at-coventry/faculties-and-schools/arts-and-humanities/art-and-design/" },
        { label: "BA Digital Media", url: "https://web.archive.org/web/20190822135820/https://www.coventry.ac.uk/course-structure/ug/2019-20/fah/digital-media-ba-hons/" },
        { label: "JISC open education report (PDF)", url: "http://repository.jisc.ac.uk/6069/1/JR0041_OPEN_EDUCATION_REPORT_V3.pdf" },
      ] },
    ],
    press: [
      { label: "BBC News: Shakespeare Unplugged", url: "http://www.bbc.co.uk/news/uk-england-coventry-warwickshire-18426672" },
      { label: "British Journal of Photography: a photography class that opens doors", url: "https://web.archive.org/web/20110415114137/http://www.bjp-online.com/british-journal-of-photography/news/2032274/photography-class-doors-world" },
      { label: "Professional Photographer: world's first free class in an app", url: "https://web.archive.org/web/20150924082229/http://www.professionalphotographer.co.uk/News-and-Reviews/2011/3/Coventry-University-launches-world-s-first-free-class-in-an-app" },
      { label: "PDN Pulse: free undergraduate photo courses in an app", url: "https://web.archive.org/web/20130617141910/http://pdnpulse.com/2011/02/free-undergrad-level-photo-courses-offered-online-and-in-app-by-uk-professor.html" },
      { label: "Times Higher Education", url: "http://www.timeshighereducation.co.uk/416937.article" },
      { label: "4RFV: the world's first phone app for a media degree", url: "http://www.4rfv.co.uk/industrynews.asp?id=133201" },
    ],
    tags: ["Open education", "Digital publishing", "Augmented reality", "Apps", "Teaching"],
    video: "/video/disruptive-media.mp4",
    poster: "/video/disruptive-media.jpg",
    card: "/img/card-disruptive-media.webp",
    cardVideo: "/video/disruptive-media-card.mp4",
    cardRole: "Lecturer & R&D",
    clients: ["Apple", "Google", "BBC", "JISC"],
    size: "md",
  },
  {
    // Figures from the Signals register, December 2026; components/SignalsFeature.astro carries the same ones.
    // Signals is closed (access by invitation), so no `product`: that would mark it free to use.
    slug: "signals",
    tier: "more",
    title: "Signals",
    seoTitle: "Signals: Local Economy Evidence Engine",
    seoDescription: "Signals reads Companies House, job adverts, council papers, tenders, funding calls and the news every weekday into a live, sourced picture of a local economy.",
    org: "Signals",
    orgUrl: "https://placesignals.uk/",
    role: "Creator & Engineer",
    period: "2026 – present",
    tagline: "An evidence engine for the people growing a local economy. It reads the noise and surfaces the real signals.",
    intro:
      "Every local economy is noisy. Filings, adverts, papers and headlines pile up faster than anyone can read them, and much of what gets quoted is optimistic. Signals reads them for you.",
    body: [
      "Signals is an intelligence and strategy engine for the people whose job is to grow a local economy. Its sensors follow Companies House as filings happen, and read job adverts, events, council and combined authority papers, public tenders, funding calls, patents, trade marks and the news. From them it builds one live picture of a sector: which firms are there, who is growing and who is shrinking, what skills employers are asking for, and what the place can actually do.",
      "It is built to be honest. Every figure carries a reliability flag, from robust official statistics, through dated or self-commissioned studies, to promotional claims. Every figure names its source. Visitor \"economic impact\" is shown as what it is, modelled spend rather than GVA. Where there is no evidence, Signals says so.",
      "Then it turns signals into moves: who to call, which fund to bid for, and what would change the read. A brief arrives every weekday morning.",
      "It builds on <a href=\"/work/soundings/\">Soundings</a>, which maps every registered creative company in the UK, and works as a digital twin of an economy rather than of a building: a live picture you can ask questions of, in place of a report that is out of date before it is published. The method is not tied to one place or one sector. It can be pointed at a whole economy, a single sector or cluster, or the real evidence behind a programme: what it is actually achieving, rather than what was promised.",
      "Signals is running today on the digital and technology sector of the Liverpool City Region. It tracks 1,933 digital and technology firms in the six boroughs, including 1,271 core members that build technology (December 2026).",
    ],
    tags: ["Live data", "Data engineering", "Digital twins", "Economic evidence"],
    video: "/video/signals.mp4",
    poster: "/video/signals.jpg",
    card: "/img/card-signals.webp",
    cardVideo: "/video/signals-card.mp4",
    cardRole: "Creator & Engineer",
    clients: ["Liverpool City Region"],
    size: "md",
    dim: true,
    cta: "Signals is in development and access is by invitation. If you would like to see it, or to point the method at your own place, sector or programme, get in touch.",
  },
  {
    slug: "dream-machine",
    tier: "more",
    title: "Dream Machine",
    seoTitle: "Dream Machine: AI Newsletter, Book & Podcast",
    org: "Book, newsletter & podcast",
    orgUrl: "https://www.amazon.co.uk/dp/B0H44ZSGP2/",
    role: "Author",
    period: "2025 – present",
    tagline: "A living book about AI and the next creative economy, with a newsletter and podcast that track what is actually happening.",
    intro:
      "Artificial intelligence is transforming the creative industries faster than almost anyone predicted. Dream Machine is my attempt to keep up with it honestly: research, analysis, case studies and tools for people who make things for a living.",
    body: [
      "Dream Machine is a living book dedicated to the impact of AI on creativity, culture and the future of work. It tracks developments across generative AI, creative technology, entertainment, media and emerging digital industries, and tries to separate the meaningful from the hype. Unlike a traditional book it keeps evolving: new chapters, research and opportunities are added as the landscape changes.",
      "Whether you are a musician exploring AI-powered production, a filmmaker investigating new workflows, a game developer experimenting with generative tools or a creative leader planning for what comes next, it is written to be useful in the real world. The <a href=\"https://www.linkedin.com/newsletters/dream-machine-creative-ai-7379776527871381505/\" target=\"_blank\" rel=\"noopener\">newsletter</a> delivers regular updates across AI news, tools, trends, research and policy, and the <a href=\"https://open.spotify.com/show/2ptbLwVWeyO7ooPGHoYTqk?si=75397e5f7d7246e2\" target=\"_blank\" rel=\"noopener\">podcast</a> goes deeper with the people doing the work.",
      "The research has been cited in <a href=\"https://www.economist.com/business/2026/08/04/hollywood-is-entering-its-ai-era\" target=\"_blank\" rel=\"noopener\">The Economist</a> on Hollywood's AI era, and <a href=\"https://www.fastcompany.com/91568818/our-interest-in-ai-slop-is-hitting-a-ceiling\" target=\"_blank\" rel=\"noopener\">Fast Company</a> interviewed me about the chapter called the Slop Ceiling.",
    ],
    groups: [
      { title: "Read, listen, buy", items: [
        { label: "Dream Machine newsletter on LinkedIn", url: "https://www.linkedin.com/newsletters/dream-machine-creative-ai-7379776527871381505/" },
        { label: "Dream Machine podcast on Spotify", url: "https://open.spotify.com/show/2ptbLwVWeyO7ooPGHoYTqk?si=75397e5f7d7246e2" },
        { label: "Dream Machine: AI and the Next Creative Economy (book)", url: "https://www.amazon.co.uk/dp/B0H44ZSGP2/" },
      ] },
    ],
    press: [
      { label: "The Economist: Hollywood is entering its AI era", url: "https://www.economist.com/business/2026/08/04/hollywood-is-entering-its-ai-era" },
      { label: "Fast Company: our interest in AI slop is hitting a ceiling", url: "https://www.fastcompany.com/91568818/our-interest-in-ai-slop-is-hitting-a-ceiling" },
      { label: "Prolific North: AI talk at Beyond Conference", url: "https://www.prolificnorth.co.uk/news/from-ai-to-immersive-performances-and-greater-manchesters-creative-future-key-takeaways-from-beyond-2025s-creative-mixer-at-mediacity/" },
    ],
    tags: ["Creative AI", "Writing", "Research", "Podcast"],
    video: "/video/dream-machine.mp4",
    poster: "/video/dream-machine.jpg",
    card: "/img/card-dream-machine.webp",
    cardVideo: "/video/dream-machine-card.mp4",
    cardRole: "Author",
    clients: ["The Economist", "Fast Company"],
    size: "md",
  },
  {
    slug: "soundings",
    tier: "more",
    title: "Soundings",
    seoTitle: "Soundings: UK Creative Economy Map",
    org: "Mapping the UK creative economy",
    orgUrl: "https://www.linkedin.com/posts/petewoodbridge_creativeindustries-creativeplace-creativeeconomy-activity-7481241546974195712-UHDa",
    role: "Data Science & Systems",
    period: "2026",
    tagline: "A live map of every registered creative company in the UK: roughly 745,000 of them, in 65 regional views.",
    intro:
      "Taking soundings is how a ship measures what is really beneath it, not what the chart says. Soundings does the same for the UK's creative economy, and in 2026 it went national.",
    body: [
      "Soundings covers every registered creative company in the United Kingdom, swept from the Companies House register into 65 like-for-like regional views from Cornwall to Shetland, each with its own database, map and regenerable evidence report. No comparable open picture of the sector exists.",
      "The problem it solves is that our knowledge of the creative economy is stored in the wrong medium: static reports, commissioned once per funding cycle, out of date before publication. The official statistics are rigorous but annual, aggregate and blind by design to everything below the VAT threshold. Soundings is a system, not a report. Agents sweep the register monthly; every fact carries its source and time of belief; nothing is silently overwritten, so it can answer not just what we know but what we believed when we decided, and what happened next.",
      "The deepest instance is the Liverpool City Region, where the register is joined by curated venues, festivals, studios and institutions and a full evidence briefing for the Combined Authority. That depth is the template: when a policy question arrives, the answer should be a query, not a commission.",
    ],
    groups: [
      { title: "Find out more", items: [
        { label: "Soundings: mapping the UK creative economy (LinkedIn)", url: "https://www.linkedin.com/posts/petewoodbridge_creativeindustries-creativeplace-creativeeconomy-activity-7481241546974195712-UHDa" },
        { label: "University of Liverpool: Liverpool is the UK's most musical big-city economy", url: "https://news.liverpool.ac.uk/2026/08/04/liverpool-is-uks-most-musical-big-city-economy-with-ai-sector-rapidly-catching-up/" },
        { label: "The Business Desk: LCR setting the pace in music and AI", url: "https://www.thebusinessdesk.com/northwest/news/2176917-liverpool-city-region-setting-pace-in-fast-expanding-music-and-ai-sectors" },
      ] },
    ],
    tags: ["Data", "AI agents", "Creative economy", "Policy"],
    video: "/video/soundings.mp4",
    poster: "/video/soundings.jpg",
    card: "/img/card-soundings.webp",
    cardVideo: "/video/soundings-card.mp4",
    cardRole: "Data & Systems",
    clients: ["Liverpool City Region"],
    size: "md",
  },
  {
    slug: "bearings",
    tier: "more",
    title: "Bearings",
    seoTitle: "Bearings: Funding, Grants & Tenders Finder",
    org: "Funding & opportunities intelligence",
    orgUrl: "https://getbearings.co.uk/",
    role: "Creator & Engineer",
    period: "2026 – present",
    tagline: "A free finder for grants, investment, tenders and business support across the North West, the UK and beyond, reading over 1,100 sources every day.",
    intro:
      "Finding money and support for a business has always meant knowing which of hundreds of funders, programmes and portals to check, then checking them by hand. Bearings does that work instead.",
    body: [
      "Bearings is an independent funding and opportunities intelligence engine. It checks over 1,100 funders, investors, programmes, universities and tender portals and holds around 2,500 live opportunities across grants, investment, loans, tenders, challenges, accelerators, advice, training, facilities, awards and networks. It started in the Liverpool City Region and widened in October 2026 to the whole North West: Greater Manchester, Liverpool City Region, Cheshire and Warrington, Lancashire and Cumbria. Alongside the regional offers it carries the UK-wide and international schemes those businesses can apply for, and each opportunity is tagged by area so you can see what is local and what is open to everyone.",
      "The engine is deliberately boring where it should be and clever only where it has to be. Sources are checked on a daily-to-monthly cadence with failures reported in the open. Page hashing detects change, so nothing is reprocessed without reason. Parsing is deterministic, with AI called in only for pages that have changed and cannot be read any other way. AI does the eligibility reading behind the <em>who it is for</em> line under every opportunity, and sector routing runs on a mix of model judgement and rules you can inspect. What counts as open is defined strictly: a deadline still in the future, or a rolling application.",
      "It is free, needs no sign-up and sets no cookies. Usage is counted anonymously and never linked to a person, and it is not affiliated with or endorsed by any funder or programme it lists. There is a searchable finder, weekly digests or instant alerts, a public system-health dashboard, RSS feeds and a free open API. It is in public beta, and coverage is still widening.",
    ],
    groups: [
      { title: "Use it", items: [
        { label: "Bearings: find grants, funding and tenders", url: "https://getbearings.co.uk/" },
        { label: "Search every live opportunity", url: "https://getbearings.co.uk/explore" },
        { label: "About Bearings, and how it works", url: "https://getbearings.co.uk/about" },
        { label: "The free Bearings API and RSS feeds", url: "https://getbearings.co.uk/api" },
      ] },
    ],
    tags: ["Data", "AI agents", "Funding", "Creative economy"],
    product: {
      // Shared with getbearings.co.uk, which publishes the same @id. See data/entities.ts.
      id: "https://getbearings.co.uk/#app",
      name: "Bearings",
      url: "https://getbearings.co.uk/",
      category: "BusinessApplication",
      areaServed: ["North West England", "Greater Manchester", "Liverpool City Region", "Cheshire", "Lancashire", "Cumbria", "United Kingdom"],
    },
    video: "/video/bearings.mp4",
    poster: "/video/bearings.jpg",
    card: "/img/card-bearings.webp",
    cardVideo: "/video/bearings-card.mp4",
    cardRole: "Creator",
    size: "md",
  },
  {
    slug: "qube-smash",
    tier: "more",
    title: "Qube Smash",
    org: "Crucial FX",
    orgUrl: "https://crucial-fx.com/pulse/meet-qube-smash-an-original-mixed-reality-immersive-football-game/",
    role: "Creative Technologist",
    period: "2023",
    tagline: "An original mixed-reality football game: tracking, realtime games engines and an immersive space.",
    intro:
      "Qube Smash combines tracking, realtime games engines, immersive spaces and a bit of magic to create a new kind of playable sports experience. I had a lot of fun on this one.",
    body: [
      "Built with the team at <a href=\"https://www.linkedin.com/company/crucial-fx/\" target=\"_blank\" rel=\"noopener\">Crucial FX</a>, the game turns a projection-mapped room into a pitch: players are tracked in real time and the environment reacts to every kick. It is a template for a category of playable, location-based sports experiences that fit venues from fan zones to shopping centres.",
      "Read the launch story at <a href=\"https://crucial-fx.com/pulse/meet-qube-smash-an-original-mixed-reality-immersive-football-game/\" target=\"_blank\" rel=\"noopener\">Crucial FX</a>, or see the wider work in <a href=\"/work/crucial-fx/\">Crucial FX</a>.",
    ],
    groups: [
      { title: "Find out more", items: [
        { label: "Meet Qube Smash", url: "https://crucial-fx.com/pulse/meet-qube-smash-an-original-mixed-reality-immersive-football-game/" },
        { label: "Crucial FX on LinkedIn", url: "https://www.linkedin.com/company/crucial-fx/" },
      ] },
    ],
    tags: ["Playable media", "Tracking", "Projection mapping", "Games engines"],
    video: "/video/playable.mp4",
    poster: "/video/playable.jpg",
    card: "/img/card-qube-smash.webp",
    cardVideo: "/video/playable-card.mp4",
    cardRole: "Creative Technologist",
    clients: ["Crucial FX"],
    size: "md",
  },
  {
    slug: "aardman",
    tier: "more",
    title: "Immersive Shaun the Sheep",
    org: "Aardman · University of Liverpool · LJMU",
    orgUrl: "https://www.aardman.com/",
    role: "Co-investigator",
    period: "2020",
    tagline: "A £1.08m AHRC research partnership to build a headset-free, AI-driven Shaun the Sheep experience in Shanghai.",
    intro:
      "The University of Liverpool's Centre for Architecture and Visual Arts secured more than £500,000 of UKRI/AHRC funding to develop an immersive Shaun the Sheep experience in China for Aardman. I was a co-investigator, representing LJMU.",
    body: [
      "Led by Professor Richard Koeck with Dr Shan Luo and Aardman senior producer Stephanie Owen, the project set out to build a genuinely new cinematic, AI-driven, spatially immersive way of storytelling: visitors of all ages interacting directly with a Shaun the Sheep story in real time, without headsets, gloves or personal devices, in partnership with the <a href=\"http://www.sta.edu.cn/\" target=\"_blank\" rel=\"noopener\">Shanghai Theatre Academy</a>.",
      "It was funded through the AHRC Research-Industry Creative Partnership and the UKRI Fund for International Collaboration, with a combined project value of £1.08 million, including the more than £500,000 the University of Liverpool secured, and brought together three academic partners with Aardman, the Media Industry Association and Digital Fun, supported by the University's <a href=\"https://web.archive.org/web/20191209094457/https://www.liverpool.ac.uk/engineering/research/vec/\" target=\"_blank\" rel=\"noopener\">Virtual Engineering Centre</a>.",
    ],
    groups: [
      { title: "Find out more", items: [
        { label: "University of Liverpool press release", url: "https://news.liverpool.ac.uk/2020/03/04/500k-to-develop-immersive-shaun-the-sheep-experience/" },
        { label: "Centre for Architecture and Visual Arts (CAVA)", url: "http://www.cava-research.org/" },
        { label: "Aardman", url: "https://www.aardman.com/" },
        { label: "Professor Richard Koeck", url: "https://www.liverpool.ac.uk/architecture/staff/richard-koeck/" },
        { label: "School of Architecture", url: "https://www.liverpool.ac.uk/architecture/" },
        { label: "Shanghai Theatre Academy", url: "http://www.sta.edu.cn/" },
      ] },
    ],
    tags: ["Research", "AI", "Location-based experience", "Animation"],
    video: "/video/aardman.mp4",
    poster: "/video/aardman.jpg",
    card: "/img/card-aardman.webp",
    cardVideo: "/video/aardman-card.mp4",
    cardRole: "Co-investigator",
    clients: ["Aardman", "AHRC", "UKRI"],
    size: "md",
  },
  {
    slug: "trailblazers",
    tier: "more",
    title: "500 UK Trailblazers",
    org: "UKII Intelligence Report 2024",
    orgUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7141433657994477568/",
    role: "Award",
    period: "2024",
    tagline: "Named one of the 500 UK Trailblazers in the UKII Intelligence Report 2024, sponsored by Verizon and Epic Games, for AI workflow innovation.",
    intro:
      "The UKII Intelligence Report 2024, by We Are Incandescence and sponsored by Verizon and Epic Games, named 500 trailblazers in UK science, technology and innovation. I was included in the creative industries category for my AI workflow innovation.",
    body: [
      "The work recognised came out of the <a href=\"/work/mediacity/\">MediaCity innovation programme</a> and <a href=\"/work/dreamlab/\">Dreamlab</a>: AI-augmented animation and production workflows, tool-building with ComfyUI and realtime engines, and the community hacks and jams that spread those techniques across the North West's studios.",
      "The MediaCity hub's own AI work was featured in the same report.",
    ],
    groups: [
      { title: "Find out more", items: [
        { label: "The report and the other nominees", url: "https://www.linkedin.com/feed/update/urn:li:activity:7141433657994477568/" },
        { label: "MediaCity AI work featured in the report", url: "https://www.linkedin.com/feed/update/urn:li:activity:7141426196197564417/" },
      ] },
    ],
    tags: ["Award", "AI workflows"],
    video: "/video/trailblazers.mp4",
    poster: "/video/trailblazers.jpg",
    card: "/img/card-trailblazers.webp",
    cardVideo: "/video/trailblazers-card.mp4",
    cardRole: "Award",
    size: "md",
  },
  {
    slug: "bima-100",
    tier: "more",
    title: "BIMA 100",
    org: "British Interactive Media Association",
    orgUrl: "https://web.archive.org/web/20200922105515/https://bima.co.uk/bima-programmes/bima-100-2020/",
    role: "Award · Creatives and Designers",
    period: "2020",
    tagline: "Named in the BIMA 100 for 2020, in the Creatives and Designers category.",
    intro:
      "Every year BIMA, the UK's largest digital and tech community, searches for the 100 most influential, pioneering and groundbreaking people in the industry. In 2020 an independent panel put me in the Creatives and Designers category.",
    body: [
      "The selection followed a year of pioneering creative technology and immersive experience projects: the <a href=\"/work/xlab-ljmu/\">MA Immersive Arts and the Experimental Technologies Lab</a> at LJMU, the Immersive Storytelling Experiences Symposium and the <a href=\"/work/immersive-liverpool/\">Immersive Liverpool network</a>. LJMU announced it as an immersive arts pioneer named among the UK's 100 top creatives.",
      "My advice at the time, for anyone starting out, still stands: go for it, start making, take risks, collaborate and experiment at the boundaries of what you do.",
    ],
    groups: [
      { title: "Find out more", items: [
        { label: "BIMA 100 2020", url: "https://web.archive.org/web/20200922105515/https://bima.co.uk/bima-programmes/bima-100-2020/" },
        { label: "LJMU press release", url: "https://www.ljmu.ac.uk/about-us/news/articles/2020/5/6/immersive-arts-pioneer-named-among-uks-100-top-creatives" },
      ] },
    ],
    tags: ["Award", "Creative technology"],
    video: "/video/bima-100.mp4",
    poster: "/video/bima-100.jpg",
    card: "/img/card-bima-100.webp",
    cardVideo: "/video/bima-100-card.mp4",
    cardRole: "Award",
    clients: ["BIMA"],
    size: "md",
  },
  {
    slug: "immersive-liverpool",
    tier: "more",
    title: "Immersive Liverpool",
    org: "Network & cluster building",
    orgUrl: "https://www.meetup.com/Immersive-Liverpool/",
    role: "Founder & Convenor",
    period: "2018 – present",
    tagline: "A city region network for immersive technology, started in 2018: a year of monthly events, a delegation to Dublin, a cluster strategy, and a community that outlasted all of it.",
    intro:
      "In January 2018 we started the Immersive Liverpool network to bring people together across the city region and start thinking seriously about what immersive technologies could do across a number of sectors.",
    body: [
      "The first event was at Sensor City and focused on <a href=\"https://www.meetup.com/Immersive-Liverpool/events/246060419/\" target=\"_blank\" rel=\"noopener\">mixed reality</a>, with speakers from <a href=\"https://www.laval-virtual.org/\" target=\"_blank\" rel=\"noopener\">Laval Virtual</a> and Invest Liverpool, and demos ranging from virtual reality to holographic experiences and mobile apps. February took us to the VR Here arcade for shared experiences in immersive environments with <a href=\"https://vtime.net/\" target=\"_blank\" rel=\"noopener\">vTime</a> and Synthetic Worlds. March was storytelling in augmented reality, with <a href=\"https://www.bbc.co.uk/rd\" target=\"_blank\" rel=\"noopener\">BBC R&amp;D</a>, <a href=\"https://www.drawandcode.com/\" target=\"_blank\" rel=\"noopener\">Draw &amp; Code</a> and the Immersive Storylab, and a live link to the Laval Virtual Festival in France.",
      "In April we took a delegation of ten companies and organisations to the ARVR Innovate Conference in Dublin, to build collaborations with our twin city across the Irish Sea. In May, with the <a href=\"https://web.archive.org/web/20190821090029/https://www.bima.co.uk/Councils/Immersive-Tech\" target=\"_blank\" rel=\"noopener\">BIMA Immersive Tech Thinktank</a> and the <a href=\"https://alderhey.nhs.uk/innovation\" target=\"_blank\" rel=\"noopener\">Alder Hey Innovation Unit</a>, we looked at immersive technology in healthcare: surgeons working in mixed reality, training innovations from the <a href=\"https://news.liverpool.ac.uk/2018/01/03/royal-society-medicine-itn-showcase-award-winning-university-project/\" target=\"_blank\" rel=\"noopener\">University of Liverpool Medical School</a>, Diabetes UK and Immersive Interactive.",
      "In June we supported <a href=\"https://www.eventbrite.co.uk/e/immersive-technologies-disrupting-the-future-of-healthcare-tickets-46878789722\" target=\"_blank\" rel=\"noopener\">Immersive Technologies Disrupting the Future of Healthcare</a> at the International Festival for Business, which drew over 200 people. In December 2018 we supported the Immersive Storytelling Experiences Research Symposium, with over 200 delegates exploring R&amp;D in the field. In March 2019 we supported the Storyhack XR residency, and in April ran an interactive video workshop with artist Sam Meech.",
      "Alongside the events we worked with Liverpool City Council on a strategy for the region, and the network was one of the strands of work cited when I was named in the <a href=\"/work/bima-100/\">BIMA 100</a>. It is still going, now as <a href=\"https://www.meetup.com/immersive-liverpool/\" target=\"_blank\" rel=\"noopener\">Immersive Liverpool, the city region's creative technology network</a>: around 880 members, twenty-odd events on Meetup, and a remit that has widened with the field to take in creative AI, games, realtime content and virtual production. These days it is mostly an online community that gets together once or twice a year, and it still feeds the wider <a href=\"/events/\">events programme</a> I run across the region.",
    ],
    groups: [
      { title: "Find out more", items: [
        { label: "Immersive Liverpool on Meetup", url: "https://www.meetup.com/Immersive-Liverpool/" },
        { label: "BIMA Immersive Tech Thinktank", url: "https://web.archive.org/web/20190821090029/https://www.bima.co.uk/Councils/Immersive-Tech" },
        { label: "Alder Hey Innovation Unit", url: "https://alderhey.nhs.uk/innovation" },
      ] },
    ],
    tags: ["Community", "Immersive tech", "Cluster building", "Events"],
    video: "/video/immersive-liverpool.mp4",
    poster: "/video/immersive-liverpool.jpg",
    card: "/img/card-immersive-liverpool.webp",
    cardVideo: "/video/immersive-liverpool-card.mp4",
    cardRole: "Founder",
    clients: ["Liverpool City Council", "BIMA", "Alder Hey"],
    size: "md",
  },
];

export const mainProjects = projects.filter((p) => p.tier !== "more");
export const moreProjects = projects.filter((p) => p.tier === "more");

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
export function neighbours(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  return { prev, next };
}
