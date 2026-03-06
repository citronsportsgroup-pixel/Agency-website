export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: "agency-news" | "transfers" | "interviews" | "press-releases";
  date: string;
  image: string;
  author: string;
}

export const news: NewsItem[] = [
  {
    id: "silva-contract-extension",
    title: "Marcos Silva Signs Record Contract Extension with Barcelona",
    excerpt: "Our client Marcos Silva has agreed to a five-year contract extension with FC Barcelona, cementing his legacy at the club.",
    content: "In a landmark deal brokered by Citron Sports Management Group, Marcos Silva has signed a record-breaking five-year contract extension with FC Barcelona. The deal includes performance bonuses and commercial rights arrangements that reflect Silva's status as one of the world's premier strikers.",
    category: "transfers",
    date: "2026-02-28",
    image: "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=800&h=450&fit=crop",
    author: "Citron Sports Management Group",
  },
  {
    id: "youth-academy-partnership",
    title: "Citron Sports Management Group Launches Youth Development Partnership in Africa",
    excerpt: "A new partnership with top academies across West Africa will identify and nurture the next generation of football talent.",
    content: "Citron Sports Management Group is proud to announce a strategic partnership with leading football academies in Nigeria, Ghana, and Ivory Coast. This initiative will provide scouting, mentorship, and development pathways for young African talents looking to pursue careers in European football.",
    category: "agency-news",
    date: "2026-02-15",
    image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=800&h=450&fit=crop",
    author: "Citron Sports Management Group",
  },
  {
    id: "andersson-interview",
    title: "Exclusive Interview: Lucas Andersson on Life at Manchester City",
    excerpt: "The Swedish midfielder opens up about his journey from Malmö to the Premier League and his ambitions for the future.",
    content: "In an exclusive interview with Citron Sports Management Group, Lucas Andersson discusses his remarkable journey from Swedish football to becoming a key player at Manchester City. He talks about adapting to the Premier League, working under top managers, and his aspirations for the World Cup.",
    category: "interviews",
    date: "2026-02-10",
    image: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800&h=450&fit=crop",
    author: "Citron Sports Management Group",
  },
  {
    id: "annual-review-2025",
    title: "Citron Sports Management Group Annual Review: A Record-Breaking Year",
    excerpt: "2025 was our most successful year yet, with over €500M in completed transfers and 15 new client signings.",
    content: "Citron Sports Management Group is pleased to share our 2025 annual review. Key highlights include over €500M in completed transfer deals, 15 new client signings, expansion into Asian markets, and the launch of our dedicated player wellness program.",
    category: "press-releases",
    date: "2026-01-20",
    image: "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=800&h=450&fit=crop",
    author: "Citron Sports Management Group",
  },
  {
    id: "okafor-breakthrough",
    title: "Yusuf Okafor Named Eredivisie Young Player of the Month",
    excerpt: "Our youngest client continues to make waves in Dutch football with stunning performances for Ajax Amsterdam.",
    content: "17-year-old Yusuf Okafor has been named Eredivisie Young Player of the Month following a series of outstanding performances for Ajax Amsterdam. The Nigerian winger scored three goals and provided two assists in four matches, showcasing the incredible potential that Citron Sports Management Group identified early in his career.",
    category: "agency-news",
    date: "2026-01-15",
    image: "https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=800&h=450&fit=crop",
    author: "Citron Sports Management Group",
  },
  {
    id: "morales-transfer",
    title: "Santiago Morales Transfer Saga: Latest Updates",
    excerpt: "Multiple clubs are vying for the Colombian striker's signature as the transfer window heats up.",
    content: "Santiago Morales continues to attract interest from Europe's elite clubs. Citron Sports Management Group is managing negotiations with several Premier League and La Liga clubs, ensuring the best possible outcome for our client. A decision is expected in the coming weeks.",
    category: "transfers",
    date: "2026-01-10",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=450&fit=crop",
    author: "Citron Sports Management Group",
  },
];
