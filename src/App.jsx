import React, { useState, useEffect, useRef } from 'react';
import { Globe, ArrowLeft, Clock, Share2, ChevronRight, Activity, MapPin, Plus, Minus, ArrowUp, ArrowDown, ArrowLeft as ArrowLeftIcon, ArrowRight, Sun, Moon, Search, X } from 'lucide-react';

// --- TRANSLATIONS ---
const T = {
  en: {
    title: 'Global Observer',
    uplink: 'Establishing Uplink...',
    return: 'Return to Globe',
    global: 'Global',
    local: 'Local',
    liveWorld: 'LIVE / WORLD',
    status: 'Status',
    by: 'By',
    published: 'Published',
    capturedVia: 'Image captured via Global Observer Syndicate',
    readOriginal: 'Read Full Original Source',
    nextStory: 'Next Story',
    initializing: 'Initializing Global Feed',
    simulatedIndex: 'Simulated Index',
    liveUpdates: 'LIVE UPDATES',
    capital: 'Capital',
    population: 'Population',
    clickToExplore: 'Click to explore',
    searchPlaceholder: 'Search country...',
    noResults: 'No results found',
  },
  ka: {
    title: 'გლობალური დამკვირვებელი',
    uplink: 'კავშირის დამყარება...',
    return: 'გლობუსზე დაბრუნება',
    global: 'გლობალური',
    local: 'ლოკალური',
    liveWorld: 'პირდაპირი / მსოფლიო',
    status: 'სტატუსი',
    by: 'ავტორი',
    published: 'გამოქვეყნდა',
    capturedVia: 'სურათი მოპოვებულია Global Observer Syndicate-ის მიერ',
    readOriginal: 'ორიგინალი წყაროს წაკითხვა',
    nextStory: 'შემდეგი სტატია',
    initializing: 'გლობალური არხის ინიციალიზაცია',
    simulatedIndex: 'სიმულირებული ინდექსი',
    liveUpdates: 'პირდაპირი განახლებები',
    capital: 'დედაქალაქი',
    population: 'მოსახლეობა',
    clickToExplore: 'დააჭირე სანახავად',
    searchPlaceholder: 'ქვეყნის ძებნა...',
    noResults: 'შედეგი არ მოიძებნა',
  }
};

// Country info database
const COUNTRY_INFO = {
  'Georgia': { capital: 'Tbilisi', population: '3.7M' },
  'United States of America': { capital: 'Washington D.C.', population: '331M' },
  'Germany': { capital: 'Berlin', population: '83M' },
  'France': { capital: 'Paris', population: '68M' },
  'United Kingdom': { capital: 'London', population: '67M' },
  'Japan': { capital: 'Tokyo', population: '125M' },
  'China': { capital: 'Beijing', population: '1.4B' },
  'Russia': { capital: 'Moscow', population: '144M' },
  'Brazil': { capital: 'Brasília', population: '215M' },
  'India': { capital: 'New Delhi', population: '1.4B' },
  'Turkey': { capital: 'Ankara', population: '85M' },
  'Ukraine': { capital: 'Kyiv', population: '44M' },
  'Poland': { capital: 'Warsaw', population: '38M' },
  'Spain': { capital: 'Madrid', population: '47M' },
  'Italy': { capital: 'Rome', population: '60M' },
  'Canada': { capital: 'Ottawa', population: '38M' },
  'Australia': { capital: 'Canberra', population: '26M' },
  'South Korea': { capital: 'Seoul', population: '52M' },
  'Mexico': { capital: 'Mexico City', population: '130M' },
  'Argentina': { capital: 'Buenos Aires', population: '46M' },
  'Iran': { capital: 'Tehran', population: '88M' },
  'Saudi Arabia': { capital: 'Riyadh', population: '35M' },
  'Israel': { capital: 'Jerusalem', population: '9M' },
  'Pakistan': { capital: 'Islamabad', population: '225M' },
  'Egypt': { capital: 'Cairo', population: '104M' },
  'Nigeria': { capital: 'Abuja', population: '218M' },
  'South Africa': { capital: 'Pretoria', population: '60M' },
  'Ethiopia': { capital: 'Addis Ababa', population: '123M' },
  'Sweden': { capital: 'Stockholm', population: '10M' },
  'Norway': { capital: 'Oslo', population: '5M' },
  'Netherlands': { capital: 'Amsterdam', population: '17M' },
  'Belgium': { capital: 'Brussels', population: '11M' },
  'Switzerland': { capital: 'Bern', population: '8M' },
  'Austria': { capital: 'Vienna', population: '9M' },
  'Greece': { capital: 'Athens', population: '11M' },
  'Portugal': { capital: 'Lisbon', population: '10M' },
  'Romania': { capital: 'Bucharest', population: '19M' },
  'Czech Republic': { capital: 'Prague', population: '10M' },
  'Hungary': { capital: 'Budapest', population: '10M' },
  'Armenia': { capital: 'Yerevan', population: '3M' },
  'Azerbaijan': { capital: 'Baku', population: '10M' },
  'Kazakhstan': { capital: 'Astana', population: '19M' },
  'Belarus': { capital: 'Minsk', population: '9M' },
  'Serbia': { capital: 'Belgrade', population: '7M' },
  'Croatia': { capital: 'Zagreb', population: '4M' },
  'Finland': { capital: 'Helsinki', population: '5M' },
  'Denmark': { capital: 'Copenhagen', population: '6M' },
  'New Zealand': { capital: 'Wellington', population: '5M' },
  'Thailand': { capital: 'Bangkok', population: '72M' },
  'Indonesia': { capital: 'Jakarta', population: '275M' },
  'Malaysia': { capital: 'Kuala Lumpur', population: '33M' },
  'Vietnam': { capital: 'Hanoi', population: '98M' },
  'Philippines': { capital: 'Manila', population: '115M' },
  'Iraq': { capital: 'Baghdad', population: '42M' },
  'Syria': { capital: 'Damascus', population: '22M' },
  'Libya': { capital: 'Tripoli', population: '7M' },
  'Morocco': { capital: 'Rabat', population: '37M' },
  'Algeria': { capital: 'Algiers', population: '45M' },
  'Tunisia': { capital: 'Tunis', population: '12M' },
  'Kenya': { capital: 'Nairobi', population: '55M' },
  'Tanzania': { capital: 'Dodoma', population: '63M' },
  'Colombia': { capital: 'Bogotá', population: '52M' },
  'Venezuela': { capital: 'Caracas', population: '28M' },
  'Chile': { capital: 'Santiago', population: '19M' },
  'Peru': { capital: 'Lima', population: '33M' },
};

const GEOJSON_URL = 'https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson';
const MAP_WIDTH = 2000;
const MAP_HEIGHT = 1200;

function project(lon, lat) {
  const x = (lon + 180) * (MAP_WIDTH / 360);
  const latRad = lat * (Math.PI / 180);
  const mercN = Math.log(Math.tan((Math.PI / 4) + (latRad / 2)));
  const y = (MAP_HEIGHT / 2) - (MAP_WIDTH * mercN / (2 * Math.PI));
  return [x, y];
}

function generateSVGPath(feature) {
  if (!feature.geometry || !feature.geometry.coordinates) return '';
  const type = feature.geometry.type;
  const coords = feature.geometry.coordinates;
  const buildRing = (ring) => "M" + ring.map(coord => {
    const [x, y] = project(coord[0], coord[1]);
    return `${isNaN(x) ? 0 : x.toFixed(2)},${isNaN(y) ? 0 : y.toFixed(2)}`;
  }).join("L") + "Z";
  if (type === 'Polygon') return coords.map(buildRing).join(" ");
  if (type === 'MultiPolygon') return coords.map(polygon => polygon.map(buildRing).join(" ")).join(" ");
  return '';
}

// --- SENTIMENT ENGINE ---
const SENTIMENT_DICT = {
  en: {
    positive: ['growth', 'peace', 'agreement', 'boom', 'recovery', 'positive', 'alliance', 'resolve', 'win', 'succeed', 'progress', 'stability', 'historic', 'deal', 'surge', 'optimism', 'ceasefire', 'innovation'],
    negative: ['crisis', 'war', 'crash', 'death', 'attack', 'tension', 'conflict', 'drop', 'fail', 'disaster', 'loss', 'threat', 'strike', 'violence', 'sanctions', 'plunge', 'protest', 'casualty', 'scandal'],
    volatile: ['shift', 'change', 'unexpected', 'warning', 'alert', 'emergency', 'unprecedented', 'volatile', 'unstable', 'risk', 'escalate', 'snap', 'shock']
  },
  ka: {
    positive: ['ზრდა', 'მშვიდობა', 'შეთანხმება', 'პოზიტიური', 'მოგება', 'წარმატება', 'პროგრესი', 'სტაბილურობა', 'ისტორიული', 'ინოვაცია', 'აღდგენა', 'ალიანსი'],
    negative: ['კრიზისი', 'ომი', 'ავარია', 'სიკვდილი', 'თავდასხმა', 'დაძაბულობა', 'კონფლიქტი', 'მარცხი', 'კატასტროფა', 'დანაკარგი', 'საფრთხე', 'გაფიცვა', 'ძალადობა', 'სანქციები', 'პროტესტი', 'მსხვერპლი', 'სკანდალი'],
    volatile: ['ცვლილება', 'მოულოდნელი', 'გაფრთხილება', 'განგაში', 'საგანგებო', 'არასტაბილური', 'რისკი', 'ესკალაცია', 'შოკი']
  }
};

const analyzeSentiment = (articles, lang = 'en') => {
  if (!articles || articles.length === 0) return { mood: lang === 'ka' ? 'ნეიტრალური' : 'NEUTRAL', color: 'text-zinc-500', bg: 'bg-zinc-500/10', border: 'border-zinc-500/20' };
  const text = articles.map(a => `${a.title} ${a.excerpt}`).join(' ').toLowerCase();
  let pos = 0, neg = 0, vol = 0;
  const dict = SENTIMENT_DICT[lang] || SENTIMENT_DICT.en;
  dict.positive.forEach(w => { pos += (text.match(new RegExp('\\b' + w + '\\b', 'g')) || []).length; });
  dict.negative.forEach(w => { neg += (text.match(new RegExp('\\b' + w + '\\b', 'g')) || []).length; });
  dict.volatile.forEach(w => { vol += (text.match(new RegExp('\\b' + w + '\\b', 'g')) || []).length; });
  const total = pos + neg + vol;
  if (total === 0) return { mood: lang === 'ka' ? 'სტაბილური' : 'STABLE', color: 'text-zinc-400', bg: 'bg-zinc-800', border: 'border-zinc-700' };
  if (vol >= pos && vol >= neg && vol > 0) return { mood: lang === 'ka' ? 'ცვალებადი' : 'VOLATILE', color: 'text-yellow-500', bg: 'bg-yellow-500/10', border: 'border-yellow-500/20' };
  if (neg > pos) return { mood: lang === 'ka' ? 'დაძაბული' : 'TENSE', color: 'text-red-500', bg: 'bg-red-500/10', border: 'border-red-500/20' };
  if (pos > neg) return { mood: lang === 'ka' ? 'ოპტიმისტური' : 'OPTIMISTIC', color: 'text-emerald-500', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' };
  return { mood: lang === 'ka' ? 'შერეული' : 'MIXED', color: 'text-zinc-300', bg: 'bg-zinc-500/10', border: 'border-zinc-500/20' };
};

const getSimulatedMood = (countryName, lang = 'en') => {
  if (!countryName) return { mood: lang === 'ka' ? 'სტაბილური' : 'STABLE', color: '#18181b' };
  const dateStr = new Date().toISOString().split('T')[0];
  const seedStr = countryName + dateStr;
  let hash = 0;
  for (let i = 0; i < seedStr.length; i++) {
    hash = ((hash << 5) - hash) + seedStr.charCodeAt(i);
    hash |= 0;
  }
  const normalized = Math.abs(hash) / 2147483648;
  if (normalized > 0.92) return { mood: lang === 'ka' ? 'დაძაბული' : 'TENSE', color: '#450a0a' };
  if (normalized > 0.82) return { mood: lang === 'ka' ? 'ცვალებადი' : 'VOLATILE', color: '#422006' };
  if (normalized > 0.72) return { mood: lang === 'ka' ? 'ოპტიმისტური' : 'OPTIMISTIC', color: '#022c22' };
  if (normalized > 0.50) return { mood: lang === 'ka' ? 'შერეული' : 'MIXED', color: '#27272a' };
  return { mood: lang === 'ka' ? 'სტაბილური' : 'STABLE', color: '#18181b' };
};

// Build smart search query - fixes Georgia US state problem
const buildSearchQuery = (countryName, perspective, lang) => {
  const perspectiveQueryEn = perspective === 'local' ? 'local news OR domestic OR internal' : 'international world news OR global';
  const perspectiveQueryKa = perspective === 'local' ? 'ადგილობრივი სიახლეები OR შიდა' : 'საერთაშორისო სიახლეები';
  const perspectiveQuery = lang === 'ka' ? perspectiveQueryKa : perspectiveQueryEn;

  // Countries that need disambiguation from US states or other meanings
  const disambiguationMap = {
    'Georgia': '"Georgia" (country OR Tbilisi OR Caucasus OR Georgian government) -"Georgia state" -Atlanta -"University of Georgia" -NCAA -NFL',
    'Jordan': '"Jordan" (country OR Amman OR Hashemite OR kingdom) -"Michael Jordan" -"Jordan river valley"',
    'Virginia': '"Virginia" country -"West Virginia" -state -US -senator',
    'Niger': '"Niger" country -Nigeria',
    'Guinea': '"Guinea" (country OR Conakry) -"Papua New Guinea" -"Equatorial Guinea" -"Guinea-Bissau"',
  };

  const exactTarget = disambiguationMap[countryName] || `"${countryName}"`;
  return encodeURIComponent(`${exactTarget} ${perspectiveQuery} when:7d`);
};

const generateNews = (countryName, perspective = 'global', lang = 'en') => {
  const headlinesEn = [
    `Unprecedented Shifts in ${countryName}'s Policy`,
    `Global Markets React to Developments in ${countryName}`,
    `The New Era of Innovation Emanating from ${countryName}`,
    `${countryName} Announces Sweeping Economic Reforms`,
    `Diplomatic Tensions Rise Around ${countryName}`,
    `${countryName} Leaders Meet Amid Growing Uncertainty`,
  ];
  const headlinesKa = [
    `უპრეცედენტო ცვლილებები ${countryName}-ის პოლიტიკაში`,
    `გლობალური ბაზრების რეაქცია ${countryName}-ის მოვლენებზე`,
    `ინოვაციების ახალი ერა ${countryName}-დან`,
    `${countryName} მასშტაბურ ეკონომიკურ რეფორმებს აცხადებს`,
    `დიპლომატიური დაძაბულობა ${countryName}-ის გარშემო`,
    `${countryName}-ის ლიდერები იკრიბებიან გაზრდილი გაურკვევლობის ფონზე`,
  ];
  const headlines = lang === 'ka' ? headlinesKa : headlinesEn;
  const articles = Array.from({ length: 12 }).map((_, i) => {
    const d = new Date(Date.now() - i * 3600000 * 6);
    const formattedDate = d.toLocaleDateString(lang === 'ka' ? 'ka-GE' : 'en-US', { month: 'short', day: '2-digit', year: 'numeric' }).toUpperCase() + ', ' + d.toLocaleTimeString(lang === 'ka' ? 'ka-GE' : 'en-US', { hour: '2-digit', minute: '2-digit' });
    return {
      id: i,
      title: headlines[i % headlines.length],
      category: T[lang].liveUpdates,
      excerpt: lang === 'ka'
        ? `მოულოდნელი მოვლენების ფონზე, ${countryName}-ის ხელისუფლებამ წარმოადგინა ახალი ინიციატივები.`
        : `In a stunning turn of events, authorities in ${countryName} have unveiled a series of initiatives expected to have global impact.`,
      author: ['Julian Pierce', 'Amara Singh', 'Elena Rostova', 'Marcus Thorne'][i % 4],
      date: formattedDate,
      pubDate: d,
      image: `https://picsum.photos/seed/${countryName.replace(/\s/g, '')}${i}/1200/800`,
      content: lang === 'ka'
        ? `<p class="mb-6 text-2xl font-serif text-zinc-600">${headlines[i % headlines.length]}</p><p class="mb-6">გეოპოლიტიკური ლანდშაფტი კვლავ იცვლება. ანალიტიკოსები ყურადღებით აკვირდებიან მოვლენების განვითარებას.</p>`
        : `<p class="mb-6 text-2xl font-serif text-zinc-600">${headlines[i % headlines.length]}</p><p class="mb-6">The geopolitical landscape is shifting once again. Reports emerging from ${countryName} today outline a highly coordinated effort to restructure major economic and social frameworks.</p>`,
    };
  });
  articles.sentiment = analyzeSentiment(articles, lang);
  return articles;
};

const fetchRealNews = async (countryName, perspective = 'global', lang = 'en') => {
  try {
    const query = buildSearchQuery(countryName, perspective, lang);
    const cacheBuster = Math.floor(Date.now() / 3600000);
    const regionParams = lang === 'ka' ? 'hl=ka&gl=GE&ceid=GE:ka' : 'hl=en-US&gl=US&ceid=US:en';
    const rssUrl = `https://news.google.com/rss/search?q=${query}&${regionParams}&_cb=${cacheBuster}`;
    const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`;

    const response = await fetch(apiUrl);
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
    if (data.status !== 'ok' || !data.items || data.items.length === 0) return generateNews(countryName, perspective, lang);

    // Sort by date: newest first
    const sortedItems = data.items.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));

    const parsedArticles = sortedItems.map((item, i) => {
      const titleParts = item.title.split(' - ');
      const source = titleParts.length > 1 ? titleParts.pop() : 'Global Observer';
      const cleanTitle = titleParts.join(' - ');
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = item.description || item.content || '';
      const cleanExcerpt = (tempDiv.textContent || tempDiv.innerText || '').replace(/\s+/g, ' ').trim();
      const pubDate = new Date(item.pubDate);
      const formattedDate = pubDate.toLocaleDateString(lang === 'ka' ? 'ka-GE' : 'en-US', { month: 'short', day: '2-digit', year: 'numeric' }).toUpperCase() + ', ' + pubDate.toLocaleTimeString(lang === 'ka' ? 'ka-GE' : 'en-US', { hour: '2-digit', minute: '2-digit' });
      return {
        id: item.guid || i.toString(),
        title: cleanTitle,
        category: T[lang].liveUpdates,
        excerpt: cleanExcerpt.substring(0, 180) + '...',
        author: source,
        date: formattedDate,
        pubDate: pubDate,
        image: item.thumbnail || item.enclosure?.link || `https://picsum.photos/seed/${countryName.replace(/\s/g, '')}${i}/1200/800`,
        content: `
          <p class="mb-6 text-2xl font-serif text-zinc-600">${cleanTitle}</p>
          <div class="prose prose-invert prose-zinc max-w-none">
            ${item.content || item.description || `<p>${cleanExcerpt}</p>`}
          </div>
        `,
        link: item.link
      };
    });

    parsedArticles.sentiment = analyzeSentiment(parsedArticles, lang);
    return parsedArticles;
  } catch (error) {
    return generateNews(countryName, perspective, lang);
  }
};

// --- MAIN APP ---
export default function App() {
  const [appState, setAppState] = useState('LOADING');
  const [mapData, setMapData] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [activeArticle, setActiveArticle] = useState(null);
  const [newsCache, setNewsCache] = useState({});
  const [isFetching, setIsFetching] = useState(false);
  const [perspective, setPerspective] = useState('global');
  const [language, setLanguage] = useState('en');
  const [tickerNews, setTickerNews] = useState([]);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    fetch(GEOJSON_URL)
      .then(res => res.json())
      .then(data => {
        const parsedData = data.features
          .filter(f => f.properties.name !== 'Antarctica')
          .map(feature => ({
            id: feature.id || feature.properties.name,
            name: feature.properties.name,
            path: generateSVGPath(feature)
          }));
        setMapData(parsedData);
        setTimeout(() => setAppState('ORBIT'), 800);
      })
      .catch(err => console.error("Failed to load map data", err));
  }, []);

  useEffect(() => {
    const fetchTicker = async () => {
      try {
        const regionParams = language === 'ka' ? 'hl=ka&gl=GE&ceid=GE:ka' : 'hl=en-US&gl=US&ceid=US:en';
        const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(`https://news.google.com/rss/headlines/section/topic/WORLD?${regionParams}`)}`;
        const res = await fetch(apiUrl);
        const data = await res.json();
        if (data.items) setTickerNews(data.items.slice(0, 15).map(item => item.title.split(' - ')[0]));
      } catch (e) {
        setTickerNews(language === 'ka'
          ? ["გლობალური ბაზრები ინფლაციის შიშის ფონზე გაიხსნა", "დიპლომატიური მოლაპარაკებები კრიტიკულ ფაზაშია"]
          : ["Global markets open mixed amid renewed inflation concerns", "Diplomatic talks reach critical juncture in global summit"]);
      }
    };
    fetchTicker();
  }, [language]);

  const handleCountrySelect = async (countryName, overridePerspective = perspective) => {
    setSelectedCountry(countryName);
    setAppState('DESCENT');
    setIsFetching(true);
    const minDelay = new Promise(resolve => setTimeout(resolve, 1500));
    const cacheKey = `${countryName}-${overridePerspective}-${language}`;
    let news = newsCache[cacheKey];
    if (!news) {
      news = await fetchRealNews(countryName, overridePerspective, language);
      setNewsCache(prev => ({ ...prev, [cacheKey]: news }));
    }
    await minDelay;
    setIsFetching(false);
    setAppState('FEED');
  };

  const handlePerspectiveChange = async (newPerspective) => {
    if (newPerspective === perspective || !selectedCountry) return;
    setPerspective(newPerspective);
    setIsFetching(true);
    const cacheKey = `${selectedCountry}-${newPerspective}-${language}`;
    let news = newsCache[cacheKey];
    if (!news) {
      news = await fetchRealNews(selectedCountry, newPerspective, language);
      setNewsCache(prev => ({ ...prev, [cacheKey]: news }));
    }
    setIsFetching(false);
  };

  const handleArticleSelect = (article) => {
    setActiveArticle(article);
    setAppState('STORY');
  };

  const navigateBack = () => {
    if (appState === 'STORY') setAppState('FEED');
    if (appState === 'FEED') {
      setAppState('ORBIT');
      setSelectedCountry(null);
    }
  };

  const bgMain = darkMode ? 'bg-zinc-950 text-zinc-100' : 'bg-zinc-100 text-zinc-900';

  return (
    <div className={`relative w-full h-screen overflow-hidden font-sans selection:bg-zinc-100 selection:text-zinc-900 ${bgMain}`}>
      <div className="pointer-events-none fixed inset-0 z-50 opacity-[0.03] mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>

      {appState === 'LOADING' && <LoadingScreen lang={language} />}

      <WorldMap
        data={mapData}
        isVisible={appState === 'ORBIT' || appState === 'DESCENT'}
        isInteractive={appState === 'ORBIT'}
        onCountryClick={handleCountrySelect}
        isFetching={isFetching}
        tickerNews={tickerNews}
        language={language}
        setLanguage={setLanguage}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <div className={`absolute inset-0 z-20 transition-opacity duration-1000 ${appState === 'FEED' || appState === 'STORY' ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className={`absolute inset-0 backdrop-blur-3xl overflow-y-auto custom-scrollbar ${darkMode ? 'bg-zinc-950/95' : 'bg-zinc-100/95'}`}>
          {appState === 'FEED' && selectedCountry && (
            <NewsFeed
              country={selectedCountry}
              news={newsCache[`${selectedCountry}-${perspective}-${language}`]}
              onBack={navigateBack}
              onArticleClick={handleArticleSelect}
              perspective={perspective}
              onPerspectiveChange={handlePerspectiveChange}
              isFetching={isFetching}
              lang={language}
              darkMode={darkMode}
            />
          )}
          {appState === 'STORY' && activeArticle && (
            <ArticleView article={activeArticle} onBack={navigateBack} lang={language} darkMode={darkMode} />
          )}
        </div>
      </div>
    </div>
  );
}

// --- WORLD MAP ---
function WorldMap({ data, isVisible, isInteractive, onCountryClick, isFetching, tickerNews, language, setLanguage, darkMode, setDarkMode }) {
  const containerRef = useRef(null);
  const svgRef = useRef(null);
  const groupRef = useRef(null);
  const transform = useRef({ x: 0, y: 0, scale: 1 });
  const isDragging = useRef(false);
  const startPos = useRef({ x: 0, y: 0 });
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef(null);
  const dragStartPos = useRef({ x: 0, y: 0 }); // track original position for distance check
  const hasDragged = useRef(false); // true if moved more than threshold
  const DRAG_THRESHOLD = 6; // pixels
  const [hoveredCountry, setHoveredCountry] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const isMobile = window.innerWidth < 768;
      transform.current = {
        x: (rect.width - MAP_WIDTH) / 2,
        y: (rect.height - MAP_HEIGHT) / 2,
        scale: isMobile ? 0.8 : 1.2
      };
      applyTransform(false);
    }
  }, []);

  const applyTransform = (smooth = false) => {
    if (!groupRef.current) return;
    groupRef.current.style.transition = smooth ? 'transform 0.5s cubic-bezier(0.2, 0, 0, 1)' : 'none';
    groupRef.current.style.transform = `translate3d(${transform.current.x}px, ${transform.current.y}px, 0) scale3d(${transform.current.scale}, ${transform.current.scale}, 1)`;
    groupRef.current.style.willChange = 'transform';
  };

  const handleManualZoom = (direction) => {
    if (!isInteractive) return;
    const factor = direction === 'in' ? 1.5 : 0.66;
    const oldScale = transform.current.scale;
    const newScale = Math.min(Math.max(oldScale * factor, 0.5), 20);
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const mouseX = rect.width / 2;
    const mouseY = rect.height / 2;
    const deltaX = (mouseX - transform.current.x) * (newScale / oldScale - 1);
    const deltaY = (mouseY - transform.current.y) * (newScale / oldScale - 1);
    transform.current = { x: transform.current.x - deltaX, y: transform.current.y - deltaY, scale: newScale };
    applyTransform(true);
  };

  const handleManualPan = (dx, dy) => {
    if (!isInteractive) return;
    const moveSpeed = window.innerWidth < 768 ? 100 : 200;
    transform.current = { x: transform.current.x + dx * moveSpeed, y: transform.current.y + dy * moveSpeed, scale: transform.current.scale };
    applyTransform(true);
  };

  const handleDown = (clientX, clientY) => {
    if (!isInteractive) return;
    isDragging.current = true;
    hasDragged.current = false;
    startPos.current = { x: clientX - transform.current.x, y: clientY - transform.current.y };
    dragStartPos.current = { x: clientX, y: clientY };
    if (containerRef.current) containerRef.current.style.cursor = 'grabbing';
  };

  const handleMove = (clientX, clientY) => {
    if (isInteractive) setMousePos({ x: clientX, y: clientY });
    if (!isDragging.current || !isInteractive) return;
    const dx = clientX - dragStartPos.current.x;
    const dy = clientY - dragStartPos.current.y;
    if (Math.sqrt(dx * dx + dy * dy) > DRAG_THRESHOLD) {
      hasDragged.current = true;
    }
    transform.current = { ...transform.current, x: clientX - startPos.current.x, y: clientY - startPos.current.y };
    applyTransform(false);
  };

  const handleUp = () => {
    isDragging.current = false;
    if (containerRef.current) containerRef.current.style.cursor = 'grab';
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const handleWheel = (e) => {
      if (!isInteractive) return;
      e.preventDefault();
      const delta = -e.deltaY * 0.008;
      const oldScale = transform.current.scale;
      const newScale = Math.min(Math.max(oldScale * (1 + delta), 0.5), 20);
      const rect = container.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const deltaX = (mouseX - transform.current.x) * (newScale / oldScale - 1);
      const deltaY = (mouseY - transform.current.y) * (newScale / oldScale - 1);
      transform.current = { x: transform.current.x - deltaX, y: transform.current.y - deltaY, scale: newScale };
      applyTransform(false);
    };
    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => container.removeEventListener('wheel', handleWheel);
  }, [isInteractive]);

  const handlePathClick = (e, country) => {
    if (!isInteractive) return;
    if (hasDragged.current) return; // block accidental clicks after drag
    const pathNode = e.target;
    const bbox = pathNode.getBBox();
    const containerRect = containerRef.current.getBoundingClientRect();
    const screenW = containerRect.width;
    const screenH = containerRect.height;
    const centerX = bbox.x + bbox.width / 2;
    const centerY = bbox.y + bbox.height / 2;
    const isMobile = screenW < 768;
    const framingFactor = isMobile ? 1.0 : 1.5;
    const scaleX = screenW / (bbox.width * framingFactor);
    const scaleY = screenH / (bbox.height * framingFactor);
    let targetScale = Math.min(scaleX, scaleY);
    targetScale = Math.max(targetScale, 3);
    targetScale = Math.min(targetScale, 15);
    const targetX = (screenW / 2) - (centerX * targetScale);
    const targetY = (screenH / 2) - (centerY * targetScale);
    transform.current = { x: targetX, y: targetY, scale: targetScale };
    if (groupRef.current) {
      groupRef.current.style.transition = 'transform 1.4s cubic-bezier(0.76, 0, 0.24, 1)';
      groupRef.current.style.transform = `translate3d(${transform.current.x}px, ${transform.current.y}px, 0) scale3d(${transform.current.scale}, ${transform.current.scale}, 1)`;
    }
    onCountryClick(country.name);
  };

  const mapBg = darkMode ? 'bg-zinc-950' : 'bg-slate-200';
  const countryFillHover = darkMode ? '#e4e4e7' : '#1f2937';
  const countryStroke = darkMode ? 'rgba(113,113,122,0.8)' : 'rgba(156,163,175,0.8)';

  const getCountryFill = (name, isHovered) => {
    if (isHovered) return countryFillHover;
    const mood = getSimulatedMood(name);
    if (!darkMode) {
      const colorMap = {
        '#450a0a': '#fca5a5',
        '#422006': '#fed7aa',
        '#022c22': '#a7f3d0',
        '#27272a': '#d1d5db',
        '#18181b': '#e5e7eb',
      };
      return colorMap[mood.color] || '#e5e7eb';
    }
    return mood.color;
  };

  const hoveredInfo = hoveredCountry ? COUNTRY_INFO[hoveredCountry] : null;
  const hoveredMood = hoveredCountry ? getSimulatedMood(hoveredCountry, language) : null;

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 z-10 transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'} cursor-grab ${mapBg}`}
      onMouseDown={(e) => handleDown(e.clientX, e.clientY)}
      onMouseMove={(e) => handleMove(e.clientX, e.clientY)}
      onMouseUp={handleUp}
      onMouseLeave={handleUp}
      onTouchStart={(e) => { e.stopPropagation(); handleDown(e.touches[0].clientX, e.touches[0].clientY); }}
      onTouchMove={(e) => handleMove(e.touches[0].clientX, e.touches[0].clientY)}
      onTouchEnd={handleUp}
    >
      <div className="absolute inset-0 pointer-events-none opacity-20" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '100px 100px', backgroundPosition: 'center' }}></div>

      {/* Header */}
      <div className="absolute top-4 left-4 md:top-8 md:left-8 z-50 flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8">
        <div className="pointer-events-none flex items-center gap-2 md:gap-3 opacity-80">
          <Activity className="w-4 h-4 md:w-5 md:h-5 text-red-500 animate-pulse" />
          <h1 className={`text-[10px] md:text-xs font-mono tracking-[0.2em] md:tracking-[0.3em] uppercase ${darkMode ? 'text-zinc-100' : 'text-zinc-900'}`}>{T[language].title}</h1>
        </div>

        {/* Language + Dark mode + Search toggles */}
        <div className="flex items-center gap-2">
          <div className={`flex items-center gap-2 text-[10px] md:text-xs font-mono tracking-widest px-3 py-1 rounded-full border pointer-events-auto ${darkMode ? 'bg-zinc-900/80 border-zinc-800 text-zinc-100' : 'bg-white/80 border-zinc-300 text-zinc-900'}`}>
            <button onClick={() => setLanguage('en')} className={`hover:text-current transition-colors py-1 ${language === 'en' ? 'font-bold' : 'opacity-40'}`}>EN</button>
            <span className="opacity-30">|</span>
            <button onClick={() => setLanguage('ka')} className={`hover:text-current transition-colors py-1 ${language === 'ka' ? 'font-bold' : 'opacity-40'}`}>KA</button>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-full border pointer-events-auto transition-colors ${darkMode ? 'bg-zinc-900/80 border-zinc-800 text-yellow-400 hover:bg-zinc-800' : 'bg-white/80 border-zinc-300 text-zinc-700 hover:bg-zinc-100'}`}
          >
            {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
          {/* Search button */}
          <button
            onClick={() => { setSearchOpen(o => !o); setSearchQuery(''); }}
            className={`p-2 rounded-full border pointer-events-auto transition-colors ${darkMode ? 'bg-zinc-900/80 border-zinc-800 text-zinc-300 hover:bg-zinc-800' : 'bg-white/80 border-zinc-300 text-zinc-600 hover:bg-zinc-100'}`}
          >
            <Search className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Search dropdown */}
        {searchOpen && isInteractive && (
          <div className="pointer-events-auto w-64 md:w-72" ref={searchRef}>
            <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border shadow-2xl backdrop-blur-md ${darkMode ? 'bg-zinc-900/95 border-zinc-700' : 'bg-white/95 border-zinc-200'}`}>
              <Search className={`w-4 h-4 shrink-0 ${darkMode ? 'text-zinc-500' : 'text-zinc-400'}`} />
              <input
                autoFocus
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder={T[language].searchPlaceholder}
                className={`flex-1 bg-transparent text-sm font-mono outline-none ${darkMode ? 'text-zinc-100 placeholder:text-zinc-600' : 'text-zinc-900 placeholder:text-zinc-400'}`}
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className={`shrink-0 ${darkMode ? 'text-zinc-500 hover:text-zinc-300' : 'text-zinc-400 hover:text-zinc-700'}`}>
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            {searchQuery.trim().length > 0 && (
              <div className={`mt-1 rounded-xl border overflow-hidden shadow-2xl backdrop-blur-md max-h-60 overflow-y-auto ${darkMode ? 'bg-zinc-900/95 border-zinc-700' : 'bg-white/95 border-zinc-200'}`}>
                {(() => {
                  const q = searchQuery.toLowerCase();
                  const results = data.filter(c => c.name.toLowerCase().includes(q)).slice(0, 10);
                  if (results.length === 0) return (
                    <div className={`px-4 py-3 text-xs font-mono ${darkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>{T[language].noResults}</div>
                  );
                  return results.map(country => (
                    <button
                      key={country.id}
                      onClick={() => { setSearchOpen(false); setSearchQuery(''); onCountryClick(country.name); }}
                      className={`w-full text-left px-4 py-2.5 text-sm font-mono flex items-center gap-2 transition-colors border-b last:border-0 ${darkMode ? 'text-zinc-200 hover:bg-zinc-800 border-zinc-800' : 'text-zinc-800 hover:bg-zinc-50 border-zinc-100'}`}
                    >
                      <MapPin className={`w-3 h-3 shrink-0 ${darkMode ? 'text-zinc-600' : 'text-zinc-400'}`} />
                      {country.name}
                    </button>
                  ));
                })()}
              </div>
            )}
          </div>
        )}
      </div>

      {isFetching && (
        <div className={`absolute top-4 right-4 md:top-8 md:right-8 pointer-events-none flex items-center gap-2 md:gap-3 animate-pulse px-3 md:px-4 py-1.5 md:py-2 rounded-full border z-50 shadow-2xl ${darkMode ? 'bg-zinc-950/90 border-zinc-800' : 'bg-white/90 border-zinc-300'}`}>
          <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-red-500 rounded-full"></div>
          <span className="text-[10px] md:text-xs font-mono tracking-widest uppercase text-red-500">{T[language].uplink}</span>
        </div>
      )}

      {/* Map Controls */}
      {isInteractive && (
        <div className="absolute bottom-16 right-4 md:bottom-16 md:right-12 z-50 flex flex-col gap-3 md:gap-4">
          <div className={`flex flex-col border rounded-xl overflow-hidden backdrop-blur-md shadow-2xl ${darkMode ? 'bg-zinc-900/90 border-zinc-800' : 'bg-white/90 border-zinc-300'}`}>
            <button onClick={() => handleManualPan(0, 1)} className={`p-2.5 md:p-3 transition-colors flex justify-center ${darkMode ? 'hover:bg-zinc-800 text-zinc-400 hover:text-white' : 'hover:bg-zinc-100 text-zinc-500 hover:text-zinc-900'}`}><ArrowUp className="w-4 h-4 md:w-5 md:h-5" /></button>
            <div className={`flex justify-between border-y ${darkMode ? 'border-zinc-800' : 'border-zinc-200'}`}>
              <button onClick={() => handleManualPan(1, 0)} className={`p-2.5 md:p-3 transition-colors border-r ${darkMode ? 'hover:bg-zinc-800 text-zinc-400 hover:text-white border-zinc-800' : 'hover:bg-zinc-100 text-zinc-500 hover:text-zinc-900 border-zinc-200'}`}><ArrowLeftIcon className="w-4 h-4 md:w-5 md:h-5" /></button>
              <button onClick={() => handleManualPan(-1, 0)} className={`p-2.5 md:p-3 transition-colors ${darkMode ? 'hover:bg-zinc-800 text-zinc-400 hover:text-white' : 'hover:bg-zinc-100 text-zinc-500 hover:text-zinc-900'}`}><ArrowRight className="w-4 h-4 md:w-5 md:h-5" /></button>
            </div>
            <button onClick={() => handleManualPan(0, -1)} className={`p-2.5 md:p-3 transition-colors flex justify-center ${darkMode ? 'hover:bg-zinc-800 text-zinc-400 hover:text-white' : 'hover:bg-zinc-100 text-zinc-500 hover:text-zinc-900'}`}><ArrowDown className="w-4 h-4 md:w-5 md:h-5" /></button>
          </div>
          <div className={`flex flex-col border rounded-xl overflow-hidden backdrop-blur-md shadow-2xl ${darkMode ? 'bg-zinc-900/90 border-zinc-800' : 'bg-white/90 border-zinc-300'}`}>
            <button onClick={() => handleManualZoom('in')} className={`p-2.5 md:p-3 transition-colors border-b ${darkMode ? 'hover:bg-zinc-800 text-zinc-400 hover:text-white border-zinc-800' : 'hover:bg-zinc-100 text-zinc-500 hover:text-zinc-900 border-zinc-200'}`}><Plus className="w-4 h-4 md:w-5 md:h-5" /></button>
            <button onClick={() => handleManualZoom('out')} className={`p-2.5 md:p-3 transition-colors ${darkMode ? 'hover:bg-zinc-800 text-zinc-400 hover:text-white' : 'hover:bg-zinc-100 text-zinc-500 hover:text-zinc-900'}`}><Minus className="w-4 h-4 md:w-5 md:h-5" /></button>
          </div>
        </div>
      )}

      <svg ref={svgRef} className="w-full h-full" style={{ overflow: 'visible' }}>
        <g ref={groupRef} style={{ transformOrigin: '0 0' }}>
          {data.map((country) => (
            <path
              key={country.id}
              d={country.path}
              fill={getCountryFill(country.name, hoveredCountry === country.name)}
              stroke={countryStroke}
              strokeWidth={hoveredCountry === country.name ? 1 : 0.5}
              style={{ vectorEffect: 'non-scaling-stroke', transition: 'fill 0.2s' }}
              onMouseEnter={() => window.innerWidth >= 768 && setHoveredCountry(country.name)}
              onMouseLeave={() => window.innerWidth >= 768 && setHoveredCountry(null)}
              onClick={(e) => handlePathClick(e, country)}
              onTouchEnd={(e) => handlePathClick(e, country)}
            />
          ))}
        </g>
      </svg>

      {/* Country Detail Popup */}
      {hoveredCountry && isInteractive && window.innerWidth >= 768 && (
        <div
          className="pointer-events-none fixed z-50 min-w-[180px] shadow-2xl"
          style={{ left: mousePos.x + 20, top: mousePos.y + 20 }}
        >
          <div className={`rounded-xl border overflow-hidden backdrop-blur-md ${darkMode ? 'bg-zinc-900/95 border-zinc-700' : 'bg-white/95 border-zinc-200'}`}>
            <div className="px-4 py-3 border-b border-inherit">
              <span className={`text-sm font-bold uppercase tracking-widest ${darkMode ? 'text-zinc-100' : 'text-zinc-900'}`}>{hoveredCountry}</span>
            </div>
            <div className="px-4 py-3 flex flex-col gap-1.5">
              {hoveredInfo?.capital && (
                <div className="flex items-center gap-2">
                  <MapPin className={`w-3 h-3 ${darkMode ? 'text-zinc-500' : 'text-zinc-400'}`} />
                  <span className={`text-[11px] font-mono ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>{T[language].capital}: <span className={darkMode ? 'text-zinc-200' : 'text-zinc-800'}>{hoveredInfo.capital}</span></span>
                </div>
              )}
              {hoveredInfo?.population && (
                <div className="flex items-center gap-2">
                  <Activity className={`w-3 h-3 ${darkMode ? 'text-zinc-500' : 'text-zinc-400'}`} />
                  <span className={`text-[11px] font-mono ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>{T[language].population}: <span className={darkMode ? 'text-zinc-200' : 'text-zinc-800'}>{hoveredInfo.population}</span></span>
                </div>
              )}
              {hoveredMood && (
                <div className={`mt-1 text-[10px] font-mono uppercase tracking-widest px-2 py-1 rounded-full text-center ${
                  hoveredMood.color === '#450a0a' ? 'bg-red-500/20 text-red-400' :
                  hoveredMood.color === '#422006' ? 'bg-orange-500/20 text-orange-400' :
                  hoveredMood.color === '#022c22' ? 'bg-emerald-500/20 text-emerald-400' :
                  darkMode ? 'bg-zinc-800 text-zinc-400' : 'bg-zinc-100 text-zinc-500'
                }`}>
                  {T[language].simulatedIndex}: {hoveredMood.mood}
                </div>
              )}
              <div className={`text-[10px] font-mono text-center mt-1 ${darkMode ? 'text-zinc-600' : 'text-zinc-400'}`}>
                {T[language].clickToExplore} →
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Ticker */}
      {isInteractive && tickerNews && tickerNews.length > 0 && (
        <div className="absolute bottom-0 left-0 right-0 h-10 bg-red-600 flex items-center overflow-hidden z-40 shadow-[0_-10px_30px_rgba(220,38,38,0.2)]">
          <div className="bg-zinc-950 text-white font-mono text-[10px] md:text-xs uppercase tracking-widest h-full flex items-center px-4 md:px-6 z-10 shrink-0 border-r border-red-500/30">
            <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-red-500 rounded-full animate-pulse mr-2 md:mr-3"></span>
            {T[language].liveWorld}
          </div>
          <div className="flex-1 overflow-hidden relative h-full">
            <style>{`
              @keyframes ticker { 0% { transform: translateX(100%); } 100% { transform: translateX(-100%); } }
              .animate-ticker { display: inline-block; white-space: nowrap; animation: ticker 20s linear infinite; }
            `}</style>
            <div className="animate-ticker text-white font-serif text-sm h-full flex items-center">
              {tickerNews.map((news, i) => (
                <span key={i} className="mx-6 md:mx-8 flex items-center">
                  <ChevronRight className="w-3 h-3 text-red-900 mr-2 opacity-50" />
                  {news}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// --- NEWS FEED ---
function NewsFeed({ country, news, onBack, onArticleClick, perspective, onPerspectiveChange, isFetching, lang, darkMode }) {
  if (!news || news.length === 0) return null;
  const sentiment = news.sentiment || { mood: 'ANALYZING...', color: 'text-zinc-500', bg: 'bg-zinc-500/10', border: 'border-zinc-500/20' };

  return (
    <div className={`min-h-screen pb-24 animate-in fade-in slide-in-from-bottom-12 duration-1000 ease-out fill-mode-both`}>
      <div className={`sticky top-0 z-40 backdrop-blur-xl border-b px-4 md:px-8 py-4 md:py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-0 ${darkMode ? 'bg-zinc-950/90 border-zinc-900' : 'bg-white/90 border-zinc-200'}`}>
        <div className="flex items-center justify-between w-full md:w-auto">
          <button onClick={onBack} className={`group flex items-center gap-2 md:gap-3 text-[10px] md:text-sm font-mono tracking-widest uppercase transition-colors ${darkMode ? 'text-zinc-400 hover:text-white' : 'text-zinc-500 hover:text-zinc-900'}`}>
            <div className={`w-6 h-6 md:w-8 md:h-8 rounded-full border flex items-center justify-center transition-colors ${darkMode ? 'border-zinc-800 group-hover:border-zinc-500' : 'border-zinc-300 group-hover:border-zinc-500'}`}>
              <ArrowLeft className="w-3 h-3 md:w-4 md:h-4" />
            </div>
            {T[lang].return}
          </button>
          <div className="md:hidden flex items-center gap-2">
            <MapPin className={`w-3 h-3 ${darkMode ? 'text-zinc-600' : 'text-zinc-400'}`} />
            <span className={`font-serif text-lg tracking-wide ${darkMode ? 'text-zinc-100' : 'text-zinc-900'}`}>{country}</span>
          </div>
        </div>

        <div className={`flex items-center justify-between w-full md:w-auto gap-4 md:gap-6 border-t md:border-t-0 pt-4 md:pt-0 ${darkMode ? 'border-zinc-800' : 'border-zinc-200'}`}>
          <div className={`flex rounded-full p-1 border relative w-full md:w-[200px] ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-zinc-100 border-zinc-200'}`}>
            <div className={`absolute top-1 bottom-1 w-[calc(50%-4px)] md:w-[96px] rounded-full transition-transform duration-300 ease-out ${darkMode ? 'bg-zinc-100' : 'bg-white'} ${perspective === 'global' ? 'translate-x-0' : 'translate-x-[100%] md:translate-x-[96px]'}`}></div>
            <button onClick={() => onPerspectiveChange('global')} className={`relative z-10 w-1/2 md:w-[96px] py-1 md:py-1.5 text-[10px] md:text-xs font-mono tracking-widest uppercase transition-colors rounded-full ${perspective === 'global' ? (darkMode ? 'text-zinc-950' : 'text-zinc-900') : (darkMode ? 'text-zinc-500 hover:text-zinc-300' : 'text-zinc-400 hover:text-zinc-700')}`}>{T[lang].global}</button>
            <button onClick={() => onPerspectiveChange('local')} className={`relative z-10 w-1/2 md:w-[96px] py-1 md:py-1.5 text-[10px] md:text-xs font-mono tracking-widest uppercase transition-colors rounded-full ${perspective === 'local' ? (darkMode ? 'text-zinc-950' : 'text-zinc-900') : (darkMode ? 'text-zinc-500 hover:text-zinc-300' : 'text-zinc-400 hover:text-zinc-700')}`}>{T[lang].local}</button>
          </div>

          {isFetching ? (
            <Activity className="w-4 h-4 md:w-5 md:h-5 text-red-500 animate-pulse ml-auto md:ml-0" />
          ) : (
            <div className="flex items-center gap-2 ml-auto md:ml-0">
              <div className="hidden md:flex items-center gap-2">
                <MapPin className={`w-4 h-4 ${darkMode ? 'text-zinc-600' : 'text-zinc-400'}`} />
                <span className={`font-serif text-xl tracking-wide ${darkMode ? 'text-zinc-100' : 'text-zinc-900'}`}>{country}</span>
              </div>
              <div className={`px-2 py-0.5 md:px-3 md:py-1 rounded-full border text-[8px] md:text-[10px] font-mono tracking-widest uppercase ${sentiment.bg} ${sentiment.color} ${sentiment.border} whitespace-nowrap`}>
                {T[lang].status}: {sentiment.mood}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className={`max-w-[1600px] mx-auto px-4 md:px-8 pt-8 md:pt-12 transition-opacity duration-300 ${isFetching ? 'opacity-30' : 'opacity-100'}`}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 md:gap-x-12 gap-y-12 md:gap-y-16">
          {news.map((item) => (
            <article key={item.id} className={`group cursor-pointer flex flex-col h-full border-b pb-8 ${darkMode ? 'border-zinc-800/80' : 'border-zinc-200'}`} onClick={() => onArticleClick(item)}>
              <div className="text-[9px] md:text-[10px] font-mono text-red-500 uppercase tracking-widest mb-3 md:mb-4">{item.category}</div>
              <h3 className={`text-xl md:text-2xl lg:text-3xl font-serif leading-snug mb-3 md:mb-4 transition-colors ${darkMode ? 'group-hover:text-zinc-300' : 'group-hover:text-zinc-600'}`}>{item.title}</h3>
              <p className={`text-sm leading-relaxed mb-4 line-clamp-3 ${darkMode ? 'text-zinc-500' : 'text-zinc-500'}`}>{item.excerpt}</p>
              <div className={`flex items-center gap-2 text-[9px] md:text-[10px] font-mono uppercase tracking-widest mt-auto pt-4 ${darkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>
                <Clock className="w-3 h-3" />
                {item.date}
                {item.author && <span className="ml-auto truncate">{item.author}</span>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

// --- ARTICLE VIEW ---
function ArticleView({ article, onBack, lang, darkMode }) {
  useEffect(() => {
    const container = document.querySelector('.custom-scrollbar');
    if (container) container.scrollTop = 0;
  }, []);

  return (
    <div className={`min-h-screen animate-in fade-in zoom-in-95 duration-700 ease-out fill-mode-both ${darkMode ? 'bg-zinc-950 text-zinc-100' : 'bg-zinc-50 text-zinc-950'}`}>
      <div className={`fixed top-0 inset-x-0 z-40 backdrop-blur-md border-b px-4 md:px-8 py-3 md:py-4 flex items-center justify-between ${darkMode ? 'bg-zinc-950/90 border-zinc-800' : 'bg-zinc-50/90 border-zinc-200'}`}>
        <button onClick={onBack} className={`group flex items-center gap-2 md:gap-3 text-[10px] md:text-sm font-mono tracking-widest uppercase transition-colors ${darkMode ? 'text-zinc-400 hover:text-white' : 'text-zinc-500 hover:text-zinc-950'}`}>
          <ArrowLeft className="w-3 h-3 md:w-4 md:h-4 transform group-hover:-translate-x-1 transition-transform" />
          {T[lang].return}
        </button>
        <button className={`w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full border transition-colors ${darkMode ? 'border-zinc-800 hover:bg-zinc-800' : 'border-zinc-200 hover:bg-zinc-100'}`}>
          <Share2 className="w-3 h-3 md:w-4 md:h-4" />
        </button>
      </div>

      <article className="pt-24 md:pt-32 pb-24 md:pb-32 max-w-4xl mx-auto px-4 md:px-8">
        <header className="mb-12 md:mb-16 text-center">
          <div className="text-[10px] md:text-xs font-mono text-red-600 uppercase tracking-[0.2em] mb-4 md:mb-6">{article.category}</div>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif leading-[1.1] tracking-tight mb-8 md:mb-10">{article.title}</h1>
          <div className={`flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 text-[10px] md:text-sm font-mono uppercase tracking-wider border-y py-4 md:py-6 mx-auto max-w-2xl ${darkMode ? 'border-zinc-800 text-zinc-500' : 'border-zinc-200 text-zinc-400'}`}>
            <div className="flex flex-col items-center">
              <span className={`font-bold mb-1 ${darkMode ? 'text-zinc-100' : 'text-zinc-900'}`}>{T[lang].by} {article.author}</span>
              <span>{T[lang].title}</span>
            </div>
            <div className={`hidden md:block w-px h-8 ${darkMode ? 'bg-zinc-800' : 'bg-zinc-200'}`}></div>
            <div className="flex flex-col items-center">
              <span className={`font-bold mb-1 ${darkMode ? 'text-zinc-100' : 'text-zinc-900'}`}>{T[lang].published}</span>
              <span>{article.date}</span>
            </div>
          </div>
        </header>

        {article.image && (
          <figure className="mb-12 md:mb-20">
            <div className={`aspect-[21/9] w-full overflow-hidden ${darkMode ? 'bg-zinc-900' : 'bg-zinc-200'}`}>
              <img src={article.image} alt="Article Hero" className="w-full h-full object-cover" />
            </div>
            <figcaption className={`text-[9px] md:text-xs font-mono mt-3 md:mt-4 text-center md:text-right uppercase ${darkMode ? 'text-zinc-600' : 'text-zinc-400'}`}>{T[lang].capturedVia}</figcaption>
          </figure>
        )}

        <div className={`max-w-2xl mx-auto text-lg md:text-xl font-serif leading-relaxed ${darkMode ? 'text-zinc-300' : 'text-zinc-800'}`} dangerouslySetInnerHTML={{ __html: article.content }} />

        {article.link && (
          <div className="max-w-2xl mx-auto mt-12 md:mt-16 text-center">
            <a href={article.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 md:px-8 md:py-4 bg-zinc-950 text-zinc-50 font-mono text-[10px] md:text-sm tracking-widest uppercase hover:bg-red-600 transition-colors">
              {T[lang].readOriginal} <ChevronRight className="w-3 h-3 md:w-4 md:h-4" />
            </a>
          </div>
        )}

        <div className={`max-w-2xl mx-auto mt-16 md:mt-20 pt-8 md:pt-10 border-t flex flex-col md:flex-row justify-between items-center gap-6 md:gap-0 ${darkMode ? 'border-zinc-800' : 'border-zinc-200'}`}>
          <div className="flex flex-wrap justify-center gap-2">
            {['Politics', 'Global', 'Economy'].map(tag => (
              <span key={tag} className={`px-3 py-1 text-[9px] md:text-xs font-mono uppercase tracking-wider rounded-full ${darkMode ? 'bg-zinc-900 text-zinc-500' : 'bg-zinc-100 text-zinc-600'}`}>{tag}</span>
            ))}
          </div>
          <button onClick={onBack} className="flex items-center gap-2 text-[10px] md:text-sm font-mono font-bold uppercase hover:text-red-600 transition-colors">
            {T[lang].nextStory} <ChevronRight className="w-3 h-3 md:w-4 md:h-4" />
          </button>
        </div>
      </article>
    </div>
  );
}

// --- LOADING ---
function LoadingScreen({ lang }) {
  return (
    <div className="absolute inset-0 z-50 bg-zinc-950 flex flex-col items-center justify-center animate-out fade-out duration-1000 delay-500 fill-mode-forwards">
      <div className="relative w-20 h-20 md:w-24 md:h-24 mb-6 md:mb-8 flex items-center justify-center">
        <Globe className="w-10 h-10 md:w-12 md:h-12 text-zinc-700 animate-pulse absolute" />
        <svg className="absolute inset-0 w-full h-full animate-[spin_4s_linear_infinite]">
          <circle cx="48" cy="48" r="46" fill="none" stroke="currentColor" strokeWidth="1" className="text-zinc-800" strokeDasharray="10 5" />
        </svg>
      </div>
      <h2 className="text-[10px] md:text-sm font-mono tracking-[0.3em] md:tracking-[0.4em] uppercase text-zinc-400 text-center px-4">
        {lang ? T[lang].initializing : T['en'].initializing}
      </h2>
    </div>
  );
}