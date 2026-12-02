"use client";

import {
  ArrowLeft,
  Bike,
  BusFront,
  CalendarDays,
  CableCar,
  CarFront,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clock,
  CloudSun,
  Compass,
  Copy,
  Download,
  ExternalLink,
  Flame,
  Heart,
  Home,
  MapPin,
  MessageCircle,
  Navigation,
  NotebookTabs,
  PartyPopper,
  PhoneCall,
  Plus,
  ReceiptText,
  Route,
  Search,
  Send,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Ticket,
  Utensils,
  UsersRound,
  Video,
  X,
  ZoomIn,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  annualEvents,
  type DestinationItem,
  destinations,
  type EventItem,
  eventsAroundToday,
  foodCategories,
  foods,
  formatDateRange,
  getEventStatus,
  getMonthLabel,
  getTabFromPathname,
  type GuideArticle,
  guideArticles,
  guideCategories,
  type GuideCategory,
  guideFaqs,
  heroSlides,
  HOTLINE_DISPLAY,
  HOTLINE_TEL,
  type ServiceId,
  services,
  socialChannels,
  type Tab,
  TAB_ROUTES,
  TICKET_URL,
  ticketPriceGroups,
  type TicketPriceTabId,
  tourDays,
  ZALO_URL,
} from "@/lib/travel-data";
import { getVietnamTimeDetails, vietnamTodayISO } from "@/lib/vietnamese-lunar";

type InstallPrompt = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};
type InstallPlatform = "ios" | "android" | "in-app" | "desktop";
type VehicleType = "motorbike" | "vf3";
type RentalDraft = {
  id: string;
  vehicle: VehicleType;
  startDate: string;
  endDate: string;
  quantity: number;
};

const serviceIcons: Record<ServiceId, typeof NotebookTabs> = {
  guide: NotebookTabs,
  tour: BusFront,
  ticket: CableCar,
  rental: CarFront,
};

const socialIcons: Record<string, typeof Video> = {
  zalo: MessageCircle,
  tiktok: Video,
  facebook: MessageCircle,
  group: UsersRound,
};

const quickActions: Array<{
  label: string;
  icon: typeof NotebookTabs;
  href: string;
  tab: Tab;
}> = [
  { label: "Vé cáp treo", icon: Ticket, href: "/ve-cap-treo", tab: "tickets" },
  { label: "Cẩm nang", icon: NotebookTabs, href: "/cam-nang", tab: "guide" },
  { label: "Tour", icon: Route, href: "/tour", tab: "tour" },
  { label: "Thuê xe", icon: Bike, href: "/thue-xe", tab: "rental" },
  { label: "Ẩm thực", icon: Utensils, href: "/am-thuc", tab: "food" },
  { label: "Lễ hội", icon: PartyPopper, href: "/le-hoi", tab: "events" },
];

export default function TravelApp({
  initialTab = "home",
  detailDestinationId,
  detailGuideId,
}: {
  initialTab?: Tab;
  detailDestinationId?: string;
  detailGuideId?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const today = useMemo(() => vietnamTodayISO(), []);
  const allEvents = useMemo(() => eventsAroundToday(today), [today]);

  const activeTab: Tab = pathname ? getTabFromPathname(pathname) : initialTab;

  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<string[]>(["nui-ba-den", "toa-thanh"]);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [liveTime, setLiveTime] = useState(() => getVietnamTimeDetails());
  const [exploreCategory, setExploreCategory] = useState<string>("all");
  const [searchCategory, setSearchCategory] = useState<string>("all");
  const [installPrompt, setInstallPrompt] = useState<InstallPrompt | null>(null);
  const [installHint, setInstallHint] = useState(false);
  const [installPlatform, setInstallPlatform] = useState<InstallPlatform>("desktop");
  const [isInstalled, setIsInstalled] = useState(false);
  const [toast, setToast] = useState("");
  const [heroSlide, setHeroSlide] = useState(0);
  const [foodCategory, setFoodCategory] = useState("all");
  const [vehicle, setVehicle] = useState<VehicleType>("motorbike");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [rentalNote, setRentalNote] = useState("");
  const [quoteVisible, setQuoteVisible] = useState(false);
  const [rentalDrafts, setRentalDrafts] = useState<RentalDraft[]>([]);
  const [ticketPriceZoomOpen, setTicketPriceZoomOpen] = useState(false);

  const navigateTo = (path: string) => {
    router.push(path);
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLiveTime(getVietnamTimeDetails());
    }, 10000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        setTicketPriceZoomOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("tn-favorites");
    if (saved) setFavorites(JSON.parse(saved));
    const drafts = localStorage.getItem("tn-rental-drafts");
    if (drafts) setRentalDrafts(JSON.parse(drafts));
    const userAgent = navigator.userAgent;
    const inAppBrowser = /Zalo|FBAN|FBAV|FB_IAB|Instagram|Line\/|Messenger|TikTok/i.test(userAgent);
    const isiOS =
      /iPad|iPhone|iPod/i.test(userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const isAndroid = /Android/i.test(userAgent);
    setInstallPlatform(inAppBrowser ? "in-app" : isiOS ? "ios" : isAndroid ? "android" : "desktop");
    setIsInstalled(
      window.matchMedia("(display-mode: standalone)").matches ||
        ("standalone" in navigator && Boolean((navigator as Navigator & { standalone?: boolean }).standalone)),
    );

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then((registration) => registration.update())
        .catch(() => undefined);
    }
    const onInstall = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPrompt);
    };
    const onInstalled = () => {
      setInstallPrompt(null);
      setInstallHint(false);
      setIsInstalled(true);
      notify("Ứng dụng đã được cài đặt");
    };
    window.addEventListener("beforeinstallprompt", onInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem("tn-favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("tn-rental-drafts", JSON.stringify(rentalDrafts));
  }, [rentalDrafts]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroSlide((current) => (current + 1) % heroSlides.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const content = document.querySelector<HTMLElement>(".screen-content");
    content?.scrollTo({ top: 0, behavior: "smooth" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  const detailDestination = useMemo(
    () => (detailDestinationId ? destinations.find((d) => d.id === detailDestinationId) : undefined),
    [detailDestinationId],
  );

  const detailGuide = useMemo(
    () => (detailGuideId ? guideArticles.find((g) => g.id === detailGuideId) : undefined),
    [detailGuideId],
  );

  const exploreCategories = useMemo(
    () => [
      { id: "all", label: "Tất cả", count: destinations.length },
      {
        id: "tam-linh",
        label: "Tâm linh",
        count: destinations.filter((d) => d.type.includes("Tâm linh") || d.type.includes("Văn hóa")).length,
      },
      {
        id: "thien-nhien",
        label: "Thiên nhiên",
        count: destinations.filter(
          (d) =>
            d.type.includes("Thiên nhiên") ||
            d.type.includes("Cắm trại") ||
            d.type.includes("Sinh thái") ||
            d.type.includes("Trekking"),
        ).length,
      },
      {
        id: "di-tich",
        label: "Di tích",
        count: destinations.filter((d) => d.type.includes("Di tích") || d.type.includes("Kiến trúc")).length,
      },
      { id: "food", label: "Ẩm thực", count: foods.length },
      { id: "saved", label: "Đã lưu", count: favorites.length },
    ],
    [favorites.length],
  );

  const filteredDestinations = useMemo(() => {
    if (exploreCategory === "tam-linh") {
      return destinations.filter((d) => d.type.includes("Tâm linh") || d.type.includes("Văn hóa"));
    }
    if (exploreCategory === "thien-nhien") {
      return destinations.filter(
        (d) =>
          d.type.includes("Thiên nhiên") ||
          d.type.includes("Cắm trại") ||
          d.type.includes("Sinh thái") ||
          d.type.includes("Trekking"),
      );
    }
    if (exploreCategory === "di-tich") {
      return destinations.filter((d) => d.type.includes("Di tích") || d.type.includes("Kiến trúc"));
    }
    if (exploreCategory === "saved") {
      return destinations.filter((d) => favorites.includes(d.id));
    }
    return destinations;
  }, [exploreCategory, favorites]);

  const searchChips = [
    "Núi Bà Đen",
    "Vé cáp treo",
    "Show Nhạc Nước",
    "Lễ Dâng Đăng",
    "Bánh canh Trảng Bàng",
    "Bò tơ",
    "Buffet Vân Sơn",
    "Tòa Thánh",
    "Thuê xe máy",
  ];

  const allSearchableItems = useMemo(() => {
    const items: Array<{
      id: string;
      category: "destination" | "service" | "food" | "guide" | "event";
      categoryLabel: string;
      title: string;
      subtitle: string;
      image: string;
      action: () => void;
    }> = [];

    destinations.forEach((d) => {
      items.push({
        id: `dest-${d.id}`,
        category: "destination",
        categoryLabel: "Điểm đến",
        title: d.name,
        subtitle: `${d.type} · ${d.address}`,
        image: d.image,
        action: () => {
          navigateTo(`/kham-pha/${d.id}`);
          setSearchOpen(false);
        },
      });
    });

    services.forEach((s) => {
      items.push({
        id: `service-${s.id}`,
        category: "service",
        categoryLabel: "Dịch vụ",
        title: s.title,
        subtitle: s.note,
        image: s.image,
        action: () => {
          navigateTo(s.href);
          setSearchOpen(false);
        },
      });
    });

    foods.forEach((f) => {
      items.push({
        id: `food-${f.name}`,
        category: "food",
        categoryLabel: "Ẩm thực",
        title: f.name,
        subtitle: f.note,
        image: f.image,
        action: () => {
          navigateTo("/am-thuc");
          setSearchOpen(false);
        },
      });
    });

    guideArticles.forEach((g) => {
      items.push({
        id: `guide-${g.id}`,
        category: "guide",
        categoryLabel: "Cẩm nang",
        title: g.title,
        subtitle: g.summary,
        image: g.image,
        action: () => {
          navigateTo(`/cam-nang/${g.id}`);
          setSearchOpen(false);
        },
      });
    });

    annualEvents.forEach((e) => {
      items.push({
        id: `event-${e.name}`,
        category: "event",
        categoryLabel: "Lễ hội",
        title: e.name,
        subtitle: `${e.lunarDate} · ${e.location}`,
        image: e.image,
        action: () => {
          navigateTo("/le-hoi");
          setSearchOpen(false);
        },
      });
    });

    return items;
  }, [router]);

  const searchResults = useMemo(() => {
    let list = allSearchableItems;
    if (searchCategory !== "all") {
      list = list.filter((item) => item.category === searchCategory);
    }
    const q = query.trim().toLowerCase();
    if (!q) return list.slice(0, 8);
    return list.filter((item) => `${item.title} ${item.subtitle}`.toLowerCase().includes(q));
  }, [allSearchableItems, searchCategory, query]);

  const filteredFoods = useMemo(
    () => (foodCategory === "all" ? foods : foods.filter((item) => item.category === foodCategory)),
    [foodCategory],
  );

  const dateRangeValid = Boolean(startDate && endDate && startDate <= endDate);
  const vehicleLabel = vehicle === "motorbike" ? "Xe máy" : "VinFast VF3";
  const quoteText = [
    "YÊU CẦU KIỂM TRA & BÁO GIÁ THUÊ XE TÂY NINH",
    `Loại xe: ${vehicleLabel}`,
    `Ngày nhận: ${startDate || "Chưa chọn"}`,
    `Ngày trả: ${endDate || "Chưa chọn"}`,
    `Số lượng: ${quantity}`,
    `Khách hàng: ${customerName || "Chưa cung cấp"}`,
    `Số điện thoại: ${customerPhone || "Chưa cung cấp"}`,
    `Ghi chú: ${rentalNote || "Không có"}`,
    "Tôi muốn trao đổi thêm và nhận báo giá thuê xe qua Zalo.",
  ].join("\n");

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  };

  const toggleFavorite = (id: string) => {
    setFavorites((items) => (items.includes(id) ? items.filter((item) => item !== id) : [...items, id]));
  };

  const install = async () => {
    if (isInstalled) {
      notify("Ứng dụng đã có trên màn hình chính");
      return;
    }
    if (installPrompt) {
      await installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      setInstallPrompt(null);
      if (choice.outcome === "accepted") notify("Đang thêm ứng dụng vào thiết bị");
      else setInstallHint(true);
    } else {
      setInstallHint(true);
    }
  };

  const copyAppLink = async () => {
    await navigator.clipboard.writeText(window.location.href);
    notify("Đã sao chép đường dẫn ứng dụng");
  };

  const openMap = (name = "Tây Ninh") =>
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name)}`, "_blank");
  const openZalo = () => window.open(ZALO_URL, "_blank");
  const callHotline = () => window.open(HOTLINE_TEL);
  const openTicket = () => window.open(TICKET_URL, "_blank");

  const copyQuote = async () => {
    if (!dateRangeValid) {
      notify("Vui lòng chọn ngày nhận và ngày trả hợp lệ");
      return false;
    }
    await navigator.clipboard.writeText(quoteText);
    notify("Đã sao chép nội dung báo giá");
    return true;
  };
  const sendQuoteToZalo = async () => {
    const copied = await copyQuote();
    if (!copied) return;
    window.open(ZALO_URL, "_blank");
  };
  const saveRentalDraft = () => {
    if (!dateRangeValid) {
      notify("Vui lòng chọn ngày thuê hợp lệ");
      return;
    }
    setRentalDrafts((drafts) => [
      ...drafts,
      { id: crypto.randomUUID(), vehicle, startDate, endDate, quantity },
    ]);
    notify("Đã lưu lịch tạm trên thiết bị");
  };

  return (
    <main className="app-shell">
      <div className="app-frame">
        <header className="topbar">
          <Link href="/" className="brand" aria-label="Về trang chủ">
            <span className="brand-mark"><img src="/icon-192.png" alt="Logo Khám Phá Tây Ninh" /></span>
            <span><small>KHÁM PHÁ</small>TÂY NINH</span>
          </Link>
          {!isInstalled && (
            <button className="install-top" onClick={install} aria-label="Cài ứng dụng Khám Phá Tây Ninh">
              <Download size={17} />
              <span>Cài app</span>
            </button>
          )}
        </header>

        <div className="screen-content">
          {activeTab === "home" && (
            <>
              <section className="ticket-top-section" aria-label="Bảng giá vé cáp treo Sun World mới nhất">
                <CableCarTicketBoard
                  onTicket={openTicket}
                  onZalo={openZalo}
                  onHotline={callHotline}
                  onZoomImage={() => setTicketPriceZoomOpen(true)}
                />
              </section>

              <section className="hero-panel">
                <div className="hero-card">
                  <img src={heroSlides[heroSlide].image} alt={heroSlides[heroSlide].alt} />
                  <div className="hero-shade" />
                  <div className="hero-copy">
                    <span className="eyebrow"><Sparkles size={14} /> Hành trình của riêng bạn</span>
                    <h1>Chạm Tây Ninh trong từng khoảnh khắc</h1>
                    <p>Tour địa phương · Vé cáp treo · Thuê xe tiện lợi</p>
                    <Link href="/kham-pha" className="hero-cta-link">
                      Khám phá ngay <ChevronRight size={17} />
                    </Link>
                  </div>
                  <div className="hero-dots" aria-label="Chọn ảnh">
                    {heroSlides.map((slide, index) => (
                      <button
                        key={slide.image}
                        className={heroSlide === index ? "active" : ""}
                        onClick={() => setHeroSlide(index)}
                        aria-label={`Ảnh ${index + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </section>

              <section className="section quick-section">
                <div className="section-title">
                  <h2>Tiện ích nhanh</h2>
                  <Link href="/kham-pha">Xem tất cả</Link>
                </div>
                <div className="quick-grid">
                  {quickActions.map(({ label, icon: Icon, href }) => (
                    <Link key={label} href={href}>
                      <span><Icon size={23} strokeWidth={1.8} /></span>
                      <b>{label}</b>
                    </Link>
                  ))}
                </div>
              </section>

              <section className="section">
                <div className="section-title">
                  <div><span>GỢI Ý CHO BẠN</span><h2>Điểm đến nổi bật</h2></div>
                  <Link href="/kham-pha">Xem thêm</Link>
                </div>
                <div className="card-scroll">
                  {destinations.slice(0, 4).map((item) => (
                    <DestinationCard
                      key={item.id}
                      item={item}
                      favorite={favorites.includes(item.id)}
                      onFavorite={() => toggleFavorite(item.id)}
                      onMap={() => openMap(item.mapQuery)}
                    />
                  ))}
                </div>
              </section>

              <section className="section">
                <div className="section-title">
                  <div><span>DỄ DÀNG ĐẶT TRƯỚC</span><h2>Dịch vụ du lịch</h2></div>
                </div>
                <div className="service-list">
                  {services.map(({ id, title, note, image, color, href }) => {
                    const Icon = serviceIcons[id];
                    return (
                      <Link className="service-card" key={title} href={href}>
                        <img src={image} alt={title} />
                        <span className={`service-icon ${color}`}><Icon size={21} /></span>
                        <span className="service-copy"><b>{title}</b><small>{note}</small></span>
                        <ChevronRight size={20} />
                      </Link>
                    );
                  })}
                </div>
              </section>

              <HomeEventsSection events={allEvents} onMap={openMap} />

              <section className="section social-section">
                <div className="section-title">
                  <div><span>KẾT NỐI CỘNG ĐỒNG</span><h2>Theo dõi Tây Ninh Trips</h2></div>
                </div>
                <div className="social-list">
                  {socialChannels.map(({ label, note, url, tone }) => {
                    const Icon = socialIcons[tone] || MessageCircle;
                    return (
                      <a className={`social-card ${tone}`} href={url} target="_blank" rel="me noopener noreferrer" key={url}>
                        <span className="social-icon"><Icon size={21} /></span>
                        <span className="social-copy"><b>{label}</b><small>{note}</small></span>
                        <ExternalLink size={17} aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              </section>

              <section className="section directory-links-section" aria-label="Danh mục chuyên trang">
                <div className="section-title">
                  <div><span>DANH MỤC CHUYÊN TRANG</span><h2>Tất cả tiện ích</h2></div>
                </div>
                <div className="directory-chips">
                  <Link href="/ve-cap-treo">Vé cáp treo</Link>
                  <Link href="/kham-pha">Điểm đến</Link>
                  <Link href="/cam-nang">Cẩm nang Sun World</Link>
                  <Link href="/tour">Tour 2N1Đ</Link>
                  <Link href="/am-thuc">Ẩm thực đặc sản</Link>
                  <Link href="/le-hoi">Lễ hội Tây Ninh</Link>
                  <Link href="/thue-xe">Thuê xe VF3</Link>
                  <Link href="/lich-trinh">Lịch trình</Link>
                  <Link href="/da-luu">Đã lưu ({favorites.length})</Link>
                </div>
              </section>

              {!isInstalled && (
                <section className="install-card">
                  <div><Download size={24} /></div>
                  <span><b>Cài ứng dụng Khám Phá Tây Ninh</b><small>Mở nhanh, toàn màn hình, dùng tiện lợi như app.</small></span>
                  <button onClick={install}>Cài ngay</button>
                </section>
              )}
            </>
          )}

          {activeTab === "tickets" && (
            <section className="page-section">
              <span className="page-kicker">SUN WORLD BA DEN MOUNTAIN</span>
              <h1>Vé cáp treo Núi Bà Đen</h1>

              <CableCarTicketBoard
                onTicket={openTicket}
                onZalo={openZalo}
                onHotline={callHotline}
                onZoomImage={() => setTicketPriceZoomOpen(true)}
              />

              <div style={{ marginTop: 18 }}>
                <RealtimeLiveWidget
                  liveTime={liveTime}
                  onTicket={openTicket}
                  onZalo={openZalo}
                  onHotline={callHotline}
                />
              </div>

              <h2 className="subheading">Thông tin chi tiết từng tuyến cáp</h2>
              <div className="service-list">
                {guideArticles
                  .filter((a) => a.category === "cable")
                  .map((a) => (
                    <Link className="service-card" key={a.id} href={`/cam-nang/${a.id}`}>
                      <img src={a.image} alt={a.title} />
                      <span className="service-copy"><b>{a.title}</b><small>{a.summary}</small></span>
                      <ChevronRight size={20} />
                    </Link>
                  ))}
              </div>
            </section>
          )}

          {activeTab === "explore" && detailDestination && (
            <DestinationDetailView
              item={detailDestination}
              favorite={favorites.includes(detailDestination.id)}
              onFavorite={() => toggleFavorite(detailDestination.id)}
              onMap={() => openMap(detailDestination.mapQuery)}
              onZalo={openZalo}
              onTicket={openTicket}
            />
          )}

          {activeTab === "explore" && !detailDestination && (
            <section className="page-section">
              <span className="page-kicker">ĐI ĐÂU HÔM NAY?</span>
              <h1>Khám phá Tây Ninh</h1>

              <RealtimeLiveWidget
                liveTime={liveTime}
                onTicket={openTicket}
                onZalo={openZalo}
                onHotline={callHotline}
              />

              <button className="search-box" onClick={() => setSearchOpen(true)}>
                <Search size={19} /> Tìm điểm đến, dịch vụ, món ngon...<span>⌘K</span>
              </button>

              <div className="filter-row" aria-label="Bộ lọc danh mục">
                {exploreCategories.map((cat) => (
                  <button
                    key={cat.id}
                    className={exploreCategory === cat.id ? "active" : ""}
                    onClick={() => setExploreCategory(cat.id)}
                  >
                    <span>{cat.label}</span>
                    <span className="count-badge">{cat.count}</span>
                  </button>
                ))}
              </div>

              {exploreCategory === "food" ? (
                <div className="food-list" style={{ marginTop: 14 }}>
                  {foods.map((item) => {
                    const externalUrl = "url" in item ? item.url : undefined;
                    return (
                      <article className="food-card" key={item.name}>
                        <img src={item.image} alt={item.name} loading="lazy" />
                        <div>
                          <h3>{item.name}</h3>
                          <p>{item.note}</p>
                        </div>
                        <button
                          onClick={() =>
                            externalUrl ? window.open(externalUrl, "_blank") : openMap(`${item.name}, Tây Ninh`)
                          }
                          aria-label={externalUrl ? `Mở trang ${item.name}` : `Tìm ${item.name} trên bản đồ`}
                        >
                          {externalUrl ? <ChevronRight size={18} /> : <MapPin size={18} />}
                        </button>
                      </article>
                    );
                  })}
                  <Link className="primary-wide" href="/am-thuc" style={{ marginTop: 8, textDecoration: "none" }}>
                    <Utensils size={18} /> Xem toàn bộ cẩm nang ẩm thực Tây Ninh
                  </Link>
                </div>
              ) : filteredDestinations.length > 0 ? (
                <div className="destination-grid">
                  {filteredDestinations.map((item) => (
                    <DestinationCard
                      key={item.id}
                      item={item}
                      favorite={favorites.includes(item.id)}
                      onFavorite={() => toggleFavorite(item.id)}
                      onMap={() => openMap(item.mapQuery)}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <span><Heart size={28} /></span>
                  <h2>{exploreCategory === "saved" ? "Chưa có điểm đến đã lưu" : "Không tìm thấy điểm đến"}</h2>
                  <p>
                    {exploreCategory === "saved"
                      ? "Nhấn biểu tượng trái tim ở các điểm đến để lưu vào danh sách yêu thích của bạn."
                      : "Thử chọn danh mục khác để khám phá các địa điểm nổi tiếng."}
                  </p>
                  <button onClick={() => setExploreCategory("all")}>Xem tất cả điểm đến</button>
                </div>
              )}

              <h2 className="subheading">Dịch vụ nổi bật</h2>
              <div className="service-list">
                {services.map(({ id, title, note, image, color, href }) => {
                  const Icon = serviceIcons[id];
                  return (
                    <Link className="service-card" key={title} href={href}>
                      <img src={image} alt={title} />
                      <span className={`service-icon ${color}`}><Icon size={21} /></span>
                      <span className="service-copy"><b>{title}</b><small>{note}</small></span>
                      <ChevronRight size={20} />
                    </Link>
                  );
                })}
              </div>
            </section>
          )}

          {activeTab === "tour" && (
            <section className="page-section tour-page">
              <span className="page-kicker">GỢI Ý HÀNH TRÌNH</span>
              <h1>Tour Tây Ninh 2 ngày 1 đêm</h1>
              <div className="tour-cover">
                <img src="/tour.webp" alt="Tour khám phá Tây Ninh 2 ngày 1 đêm" />
              </div>
              <div className="tour-overview">
                <div><CalendarDays size={20} /><span><small>Thời lượng</small><b>2 ngày 1 đêm</b></span></div>
                <div><BusFront size={20} /><span><small>Khởi hành</small><b>Theo yêu cầu</b></span></div>
                <div><MapPin size={20} /><span><small>Điểm nổi bật</small><b>8+ điểm đến</b></span></div>
              </div>
              <p className="tour-lead">
                Hành trình kết hợp văn hóa, tâm linh và thiên nhiên: khám phá nội thành Tây Ninh trong ngày đầu, dành ngày hai cho Núi Bà Đen, núi Cậu và Hồ Dầu Tiếng.
              </p>

              <div className="tour-style-grid">
                <span>Tâm linh</span><span>Thiên nhiên</span><span>Ẩm thực</span><span>Check-in</span>
              </div>

              <div className="tour-itinerary">
                {tourDays.map((day) => (
                  <article className="tour-day" key={day.day}>
                    <div className="tour-day-head">
                      <img src={day.image} alt="" />
                      <div><span>{day.day}</span><h2>{day.title}</h2></div>
                    </div>
                    <div className="tour-stops">
                      {day.stops.map((stop) => (
                        <div key={`${day.day}-${stop.time}-${stop.name}`}>
                          <time>{stop.time}</time><i /><b>{stop.name}</b>
                        </div>
                      ))}
                    </div>
                  </article>
                ))}
              </div>

              <div className="tour-note">
                <Sparkles size={21} />
                <div>
                  <b>Lịch trình có thể tùy chỉnh</b>
                  <p>Thời gian, điểm đón, bữa ăn và điểm tham quan sẽ được tư vấn theo nhóm khách, gia đình hoặc đoàn riêng.</p>
                </div>
              </div>
              <button className="primary-wide tour-zalo" onClick={openZalo}>
                <MessageCircle size={19} /> Liên hệ Zalo {HOTLINE_DISPLAY} để tìm hiểu thêm
              </button>
            </section>
          )}

          {activeTab === "food" && (
            <section className="page-section food-page">
              <span className="page-kicker">HƯƠNG VỊ ĐẤT THÁNH</span>
              <h1>Ẩm thực &amp; đặc sản Tây Ninh</h1>
              <div className="food-hero">
                <img src="/foods/banh-canh-trang-bang.jpg" alt="Đặc sản ẩm thực Tây Ninh" />
                <div>
                  <span><Utensils size={16} /> Cẩm nang món ngon</span>
                  <h2>Ăn gì khi đến Tây Ninh?</h2>
                  <p>Từ bánh canh Trảng Bàng, bò tơ đến bánh tráng phơi sương và các món quà địa phương.</p>
                </div>
              </div>
              <button className="specialty-cta" onClick={() => window.open("https://zalo.me/2227000692046430780", "_blank")}>
                <span><ShoppingBag size={19} /><b>Đặt mua đặc sản</b></span>
                <small>Tư vấn nhanh qua Zalo OA</small>
                <ChevronRight size={19} />
              </button>
              <div className="food-filters" aria-label="Lọc món ăn">
                {foodCategories.map((category) => (
                  <button
                    key={category.id}
                    className={foodCategory === category.id ? "active" : ""}
                    onClick={() => setFoodCategory(category.id)}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
              <div className="food-list">
                {filteredFoods.map((item) => {
                  const externalUrl = "url" in item ? item.url : undefined;
                  return (
                    <article className="food-card" key={item.name}>
                      <img src={item.image} alt={item.name} loading="lazy" />
                      <div><h3>{item.name}</h3><p>{item.note}</p></div>
                      <button
                        onClick={() => (externalUrl ? window.open(externalUrl, "_blank") : openMap(`${item.name}, Tây Ninh`))}
                        aria-label={externalUrl ? `Mở trang ${item.name}` : `Tìm ${item.name} trên bản đồ`}
                      >
                        {externalUrl ? <ChevronRight size={18} /> : <MapPin size={18} />}
                      </button>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {activeTab === "events" && <EventsPage events={allEvents} onMap={openMap} />}

          {activeTab === "rental" && (
            <section className="page-section rental-page">
              <span className="page-kicker">CHỦ ĐỘNG KHÁM PHÁ</span>
              <h1>Đặt thuê xe</h1>
              <div className="rental-intro">
                <img src="/vehicle.png" alt="Thuê xe máy và VinFast VF3 tại Tây Ninh" />
                <div><b>Kiểm tra lịch nhanh</b><span>Chọn xe và thời gian để tạo yêu cầu báo giá.</span></div>
              </div>

              <div className="form-section">
                <label className="field-label">1. Chọn loại xe</label>
                <div className="vehicle-options">
                  <button
                    className={vehicle === "motorbike" ? "active" : ""}
                    onClick={() => {
                      setVehicle("motorbike");
                      setQuoteVisible(false);
                    }}
                  >
                    <span><Bike size={25} /></span><b>Xe máy</b><small>Linh hoạt · Tiết kiệm</small>
                    {vehicle === "motorbike" && <i><Check size={13} /></i>}
                  </button>
                  <button
                    className={vehicle === "vf3" ? "active" : ""}
                    onClick={() => {
                      setVehicle("vf3");
                      setQuoteVisible(false);
                    }}
                  >
                    <span><CarFront size={25} /></span><b>VinFast VF3</b><small>Nhỏ gọn · Có điều hòa</small>
                    {vehicle === "vf3" && <i><Check size={13} /></i>}
                  </button>
                </div>
              </div>

              <div className="form-section">
                <label className="field-label">2. Thời gian &amp; số lượng</label>
                <div className="date-grid">
                  <label>
                    <span>Ngày nhận</span>
                    <input
                      type="date"
                      value={startDate}
                      onChange={(event) => {
                        setStartDate(event.target.value);
                        setQuoteVisible(false);
                      }}
                    />
                  </label>
                  <label>
                    <span>Ngày trả</span>
                    <input
                      type="date"
                      value={endDate}
                      onChange={(event) => {
                        setEndDate(event.target.value);
                        setQuoteVisible(false);
                      }}
                    />
                  </label>
                </div>
                <div className="quantity-field">
                  <span><b>Số lượng xe</b><small>Tối thiểu 1 xe</small></span>
                  <div>
                    <button onClick={() => setQuantity((value) => Math.max(1, value - 1))}>−</button>
                    <b>{quantity}</b>
                    <button onClick={() => setQuantity((value) => Math.min(20, value + 1))}><Plus size={16} /></button>
                  </div>
                </div>
              </div>

              <div className="form-section">
                <label className="field-label">3. Thông tin liên hệ</label>
                <div className="date-grid">
                  <label>
                    <span>Họ và tên</span>
                    <input value={customerName} onChange={(event) => setCustomerName(event.target.value)} placeholder="Tên khách thuê" />
                  </label>
                  <label>
                    <span>Số điện thoại</span>
                    <input type="tel" inputMode="tel" value={customerPhone} onChange={(event) => setCustomerPhone(event.target.value)} placeholder="09xx xxx xxx" />
                  </label>
                </div>
                <label className="text-field">
                  <span>Ghi chú thêm</span>
                  <textarea value={rentalNote} onChange={(event) => setRentalNote(event.target.value)} placeholder="Giờ nhận xe, giao tận nơi, loại xe mong muốn..." rows={3} />
                </label>
              </div>

              <div className="rental-actions">
                <button className="secondary-action" onClick={saveRentalDraft}><NotebookTabs size={18} /> Lưu lịch tạm</button>
                <button
                  className="quote-action"
                  onClick={() => {
                    if (!dateRangeValid) return notify("Vui lòng chọn ngày thuê hợp lệ");
                    setQuoteVisible(true);
                  }}
                >
                  <ReceiptText size={19} /> Tạo báo giá
                </button>
              </div>

              {quoteVisible && (
                <div className="quote-card">
                  <div className="quote-head">
                    <span><ReceiptText size={20} /></span>
                    <div><b>Yêu cầu báo giá</b><small>Giá thuê được xác nhận sau khi kiểm tra xe.</small></div>
                  </div>
                  <dl>
                    <div><dt>Loại xe</dt><dd>{vehicleLabel}</dd></div>
                    <div><dt>Thời gian</dt><dd>{startDate} → {endDate}</dd></div>
                    <div><dt>Số lượng</dt><dd>{quantity} xe</dd></div>
                  </dl>
                  <button onClick={copyQuote}><Copy size={18} /> Sao chép nội dung</button>
                  <button className="zalo-action" onClick={sendQuoteToZalo}><Send size={18} /> Sao chép &amp; mở Zalo</button>
                </div>
              )}

              {rentalDrafts.length > 0 && (
                <div className="draft-list">
                  <div className="section-title"><div><span>TRÊN THIẾT BỊ NÀY</span><h2>Lịch đã lưu tạm</h2></div></div>
                  {rentalDrafts.map((draft) => (
                    <div className="draft-row" key={draft.id}>
                      <span>{draft.vehicle === "motorbike" ? <Bike size={19} /> : <CarFront size={19} />}</span>
                      <div>
                        <b>{draft.vehicle === "motorbike" ? "Xe máy" : "VinFast VF3"} · {draft.quantity} xe</b>
                        <small>{draft.startDate} → {draft.endDate}</small>
                      </div>
                      <button onClick={() => setRentalDrafts((items) => items.filter((item) => item.id !== draft.id))} aria-label="Xóa lịch tạm">
                        <X size={17} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {activeTab === "plan" && (
            <section className="page-section">
              <span className="page-kicker">LỊCH TRÌNH THÔNG MINH</span>
              <h1>Chuyến đi của bạn</h1>
              <div className="plan-summary">
                <div><CalendarDays size={24} /><span><small>Gợi ý lịch trình</small><b>Tây Ninh · 1 ngày</b></span></div>
                <button onClick={() => notify("Đã lưu lịch trình trên thiết bị")}><Check size={17} /> Lưu</button>
              </div>
              <div className="timeline">
                {destinations.slice(0, 5).map((item, index) => {
                  const selected = selectedPlan.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      className={selected ? "timeline-item selected" : "timeline-item"}
                      onClick={() =>
                        setSelectedPlan((list) =>
                          selected ? list.filter((id) => id !== item.id) : [...list, item.id],
                        )
                      }
                    >
                      <span className="time">{["07:30", "10:30", "13:30", "15:00", "17:00"][index]}</span>
                      <span className="timeline-dot">{selected && <Check size={12} />}</span>
                      <img src={item.image} alt="" />
                      <span><b>{item.name}</b><small>{item.time} · Chạm để {selected ? "bỏ" : "thêm"}</small></span>
                    </button>
                  );
                })}
              </div>
              <button className="primary-wide" onClick={openZalo}>
                <MessageCircle size={19} /> Nhờ tư vấn lịch trình qua Zalo
              </button>
            </section>
          )}

          {activeTab === "saved" && (
            <section className="page-section">
              <span className="page-kicker">BỘ SƯU TẬP CỦA BẠN</span>
              <h1>Đã lưu</h1>
              {favorites.length ? (
                <div className="destination-grid">
                  {destinations
                    .filter((item) => favorites.includes(item.id))
                    .map((item) => (
                      <DestinationCard
                        key={item.id}
                        item={item}
                        favorite
                        onFavorite={() => toggleFavorite(item.id)}
                        onMap={() => openMap(item.mapQuery)}
                      />
                    ))}
                </div>
              ) : (
                <div className="empty-state">
                  <span><Heart size={28} /></span>
                  <h2>Chưa có điểm đến đã lưu</h2>
                  <p>Nhấn biểu tượng trái tim để lưu nơi bạn muốn ghé thăm.</p>
                  <Link href="/kham-pha" className="empty-state-link">Bắt đầu khám phá</Link>
                </div>
              )}
              <div className="support-panel">
                <MessageCircle size={25} />
                <span><b>Cần hỗ trợ chuyến đi?</b><small>Liên hệ trực tiếp qua Zalo {HOTLINE_DISPLAY}</small></span>
                <button onClick={openZalo}>Nhắn ngay</button>
              </div>
            </section>
          )}

          {activeTab === "guide" && detailGuide && (
            <GuideDetailView
              article={detailGuide}
              onMap={openMap}
              onTicket={openTicket}
              onZalo={openZalo}
              onNavigate={navigateTo}
            />
          )}

          {activeTab === "guide" && !detailGuide && (
            <GuidePage
              onMap={openMap}
              onTicket={openTicket}
              onZalo={openZalo}
              onHotline={callHotline}
              onZoomTicketImage={() => setTicketPriceZoomOpen(true)}
              onNavigate={navigateTo}
            />
          )}
        </div>

        <nav className="bottom-nav" aria-label="Điều hướng chính">
          <NavLink active={activeTab === "home"} icon={Home} label="Trang chủ" href={TAB_ROUTES.home} />
          <NavLink active={activeTab === "guide" || activeTab === "tickets"} icon={NotebookTabs} label="Cẩm nang" href={TAB_ROUTES.guide} />
          <button className="nav-main" onClick={openZalo} aria-label="Liên hệ hỗ trợ du lịch qua Zalo">
            <MessageCircle size={22} />
          </button>
          <NavLink active={activeTab === "explore"} icon={Compass} label="Khám phá" href={TAB_ROUTES.explore} />
          <NavLink active={activeTab === "tour"} icon={Route} label="Tour" href={TAB_ROUTES.tour} />
        </nav>

        {searchOpen && (
          <div className="modal-backdrop" onClick={() => setSearchOpen(false)}>
            <section className="search-modal" onClick={(event) => event.stopPropagation()}>
              <div className="modal-handle" />
              <div className="modal-head">
                <h2>Tìm kiếm điểm đến &amp; dịch vụ</h2>
                <button onClick={() => setSearchOpen(false)} aria-label="Đóng"><X size={21} /></button>
              </div>

              <label>
                <Search size={20} />
                <input
                  autoFocus
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Nhập tên điểm đến, món ngon, cáp treo, cẩm nang..."
                />
                {query && (
                  <button
                    style={{ border: 0, background: "none", cursor: "pointer", padding: 4 }}
                    onClick={() => setQuery("")}
                    aria-label="Xóa từ khóa"
                  >
                    <X size={16} />
                  </button>
                )}
              </label>

              <div className="search-category-tabs">
                {[
                  { id: "all", label: "Tất cả" },
                  { id: "destination", label: "Điểm đến" },
                  { id: "service", label: "Dịch vụ" },
                  { id: "food", label: "Ẩm thực" },
                  { id: "guide", label: "Cẩm nang" },
                  { id: "event", label: "Lễ hội" },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    className={searchCategory === cat.id ? "active" : ""}
                    onClick={() => setSearchCategory(cat.id)}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="search-chips-label">
                <Sparkles size={13} /> Gợi ý tìm nhanh:
              </div>
              <div className="search-chips">
                {searchChips.map((chip) => (
                  <button key={chip} onClick={() => setQuery(chip)}>
                    {chip}
                  </button>
                ))}
              </div>

              <div className="search-results-list">
                {searchResults.length > 0 ? (
                  searchResults.map((item) => (
                    <button key={item.id} className="search-item-card" onClick={item.action}>
                      <img src={item.image} alt={item.title} />
                      <div className="search-item-content">
                        <div className="search-badge-row">
                          <span className={`search-tag ${item.category}`}>{item.categoryLabel}</span>
                        </div>
                        <b>{item.title}</b>
                        <small>{item.subtitle}</small>
                      </div>
                      <ChevronRight size={18} />
                    </button>
                  ))
                ) : (
                  <div className="empty-state" style={{ padding: "20px 0" }}>
                    <p>Không tìm thấy kết quả nào phù hợp với &quot;{query}&quot;.</p>
                  </div>
                )}
              </div>
            </section>
          </div>
        )}

        {installHint && (
          <div className="modal-backdrop" onClick={() => setInstallHint(false)}>
            <section
              className="install-modal"
              role="dialog"
              aria-modal="true"
              aria-label="Hướng dẫn cài ứng dụng"
              onClick={(event) => event.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setInstallHint(false)}><X size={21} /></button>
              <span className="install-visual"><Share2 size={29} /></span>
              <h2>Thêm vào màn hình chính</h2>
              {installPlatform === "in-app" && (
                <>
                  <span className="install-platform">Zalo · Facebook · TikTok</span>
                  <ol className="install-steps">
                    <li><b>1</b><span>Nhấn menu <strong>⋯</strong> của trình duyệt hiện tại.</span></li>
                    <li><b>2</b><span>Chọn <strong>Mở bằng Safari</strong> trên iPhone hoặc <strong>Mở bằng Chrome</strong> trên Android.</span></li>
                    <li><b>3</b><span>Quay lại nhấn <strong>Cài app</strong> và làm theo hướng dẫn.</span></li>
                  </ol>
                  <button className="primary-wide" onClick={copyAppLink}><Copy size={18} /> Sao chép đường dẫn</button>
                </>
              )}
              {installPlatform === "ios" && (
                <>
                  <span className="install-platform">iPhone · iPad</span>
                  <ol className="install-steps">
                    <li><b>1</b><span>Mở trang này bằng <strong>Safari</strong>.</span></li>
                    <li><b>2</b><span>Nhấn nút <strong>Chia sẻ</strong> ở thanh công cụ.</span></li>
                    <li><b>3</b><span>Chọn <strong>Thêm vào Màn hình chính</strong>, sau đó nhấn <strong>Thêm</strong>.</span></li>
                  </ol>
                  <button className="primary-wide" onClick={() => setInstallHint(false)}>Đã hiểu</button>
                </>
              )}
              {installPlatform === "android" && (
                <>
                  <span className="install-platform">Điện thoại Android</span>
                  <ol className="install-steps">
                    <li><b>1</b><span>Mở trang này bằng <strong>Chrome</strong>.</span></li>
                    <li><b>2</b><span>Nhấn menu <strong>⋮</strong> ở góc trên bên phải.</span></li>
                    <li><b>3</b><span>Chọn <strong>Cài đặt ứng dụng</strong> hoặc <strong>Thêm vào màn hình chính</strong>.</span></li>
                  </ol>
                  <button className="primary-wide" onClick={() => setInstallHint(false)}>Đã hiểu</button>
                </>
              )}
              {installPlatform === "desktop" && (
                <>
                  <span className="install-platform">Máy tính</span>
                  <p>
                    Trong Chrome hoặc Edge, nhấn biểu tượng cài đặt ở cuối thanh địa chỉ, hoặc mở menu trình duyệt và chọn <b>Cài đặt Khám Phá Tây Ninh</b>.
                  </p>
                  <button className="primary-wide" onClick={() => setInstallHint(false)}>Đã hiểu</button>
                </>
              )}
            </section>
          </div>
        )}

        {ticketPriceZoomOpen && (
          <div className="modal-backdrop ticket-zoom-backdrop" onClick={() => setTicketPriceZoomOpen(false)}>
            <section
              className="ticket-zoom-modal"
              role="dialog"
              aria-modal="true"
              aria-label="Phóng to bảng giá vé cáp treo Sun World Ba Den Mountain"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="ticket-zoom-head">
                <div>
                  <b>Bảng giá vé Sun World Ba Den Mountain</b>
                  <small>Áp dụng từ 30/11/2026 · Chạm để xem rõ từng mục</small>
                </div>
                <button onClick={() => setTicketPriceZoomOpen(false)} aria-label="Đóng ảnh"><X size={20} /></button>
              </div>
              <div className="ticket-zoom-body">
                <img
                  src="/bang-gia-ve-sun-world-2026.jpg"
                  alt="Bảng giá vé cáp treo Sun World Ba Den Mountain áp dụng từ 30/11/2026"
                />
              </div>
              <div className="ticket-zoom-footer">
                <button className="ticket-zalo-btn" onClick={() => { openZalo(); setTicketPriceZoomOpen(false); }}>
                  <MessageCircle size={16} /> Đặt vé Zalo {HOTLINE_DISPLAY}
                </button>
                <button className="ticket-qr-btn" onClick={() => { openTicket(); setTicketPriceZoomOpen(false); }}>
                  <Ticket size={16} /> Mua vé QR ngay
                </button>
              </div>
            </section>
          </div>
        )}

        {toast && <div className="toast"><Check size={16} /> {toast}</div>}
      </div>
    </main>
  );
}

function CableCarTicketBoard({
  onTicket,
  onZalo,
  onHotline,
  onZoomImage,
}: {
  onTicket: () => void;
  onZalo: () => void;
  onHotline: () => void;
  onZoomImage: () => void;
}) {
  const [priceTab, setPriceTab] = useState<TicketPriceTabId>("main");
  const currentGroup = ticketPriceGroups[priceTab];

  return (
    <div className="ticket-board-card">
      <div className="ticket-board-head">
        <div>
          <span className="ticket-effective-pill">Cập nhật mới · Từ 30/11/2026</span>
          <h2>Bảng giá vé cáp treo Sun World Ba Den</h2>
        </div>
        <button className="ticket-zoom-icon-btn" onClick={onZoomImage} aria-label="Phóng to bảng giá vé">
          <ZoomIn size={17} />
        </button>
      </div>

      <button
        type="button"
        className="ticket-image-wrap"
        onClick={onZoomImage}
        aria-label="Chạm để phóng to ảnh bảng giá vé cáp treo Sun World Ba Den"
      >
        <img
          src="/bang-gia-ve-sun-world-2026.jpg"
          alt="Bảng giá vé cáp treo Sun World Ba Den Mountain áp dụng từ 30/11/2026"
        />
        <span className="ticket-zoom-pill">
          <ZoomIn size={13} /> Chạm để xem rõ toàn màn hình
        </span>
      </button>

      <div className="ticket-tabs" role="tablist" aria-label="Chọn nhóm giá vé">
        {(Object.keys(ticketPriceGroups) as TicketPriceTabId[]).map((tabId) => (
          <button
            key={tabId}
            role="tab"
            aria-selected={priceTab === tabId}
            className={priceTab === tabId ? "active" : ""}
            onClick={() => setPriceTab(tabId)}
          >
            {ticketPriceGroups[tabId].label}
          </button>
        ))}
      </div>

      <p className="ticket-group-sub">{currentGroup.subtitle}</p>

      <div className="ticket-table-header">
        <span>Loại vé</span>
        <div>
          <span>Người lớn</span>
          <span>Trẻ em</span>
        </div>
      </div>

      <div className="ticket-rows">
        {currentGroup.items.map((item) => (
          <div className={`ticket-row ${item.badge ? "featured" : ""}`} key={item.name}>
            <div className="ticket-row-title">
              <b>
                {item.name}
                {item.badge && <span className="ticket-inline-badge">{item.badge}</span>}
              </b>
              {item.sub && <small>{item.sub}</small>}
            </div>
            <div className="ticket-row-prices">
              <b>{item.adult}</b>
              <span>{item.child}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="ticket-notes-box">
        <b>Lưu ý &amp; Miễn phí:</b>
        <ul>
          <li>Trẻ em dưới <b>1m miễn phí</b> · từ <b>1m – 1m4</b> giá trẻ em · trên <b>1m4</b> giá người lớn.</li>
          <li><b>Miễn phí</b> cho Tăng Ni (có chứng nhận GHPG/Chứng Điệp Thọ Giới) &amp; Khách từ <b>80 tuổi trở lên</b> (CCCD/Hộ chiếu).</li>
          <li>Giá vé đã bao gồm <b>bảo hiểm</b> khi sử dụng dịch vụ tại KDL Sun World.</li>
        </ul>
      </div>

      <div className="zalo-booking-trust">
        <div className="zalo-trust-top">
          <span className="zalo-trust-shield">
            <ShieldCheck size={20} />
          </span>
          <div>
            <b>Đặt vé cáp treo online uy tín qua Zalo</b>
            <small>Xuất vé QR chính hãng Sun World · Không xếp hàng · Hỗ trợ 24/7</small>
          </div>
        </div>
        <div className="zalo-trust-actions">
          <button className="zalo-primary-cta" onClick={onZalo}>
            <MessageCircle size={16} /> Đặt vé Zalo {HOTLINE_DISPLAY}
          </button>
          <button className="zalo-call-cta" onClick={onHotline} aria-label="Gọi hotline 0584 556 556">
            <PhoneCall size={15} /> Gọi
          </button>
          <button className="zalo-qr-cta" onClick={onTicket}>
            <Ticket size={15} /> Đặt QR
          </button>
        </div>
      </div>
    </div>
  );
}

function RealtimeLiveWidget({
  liveTime,
  onTicket,
  onZalo,
  onHotline,
}: {
  liveTime: ReturnType<typeof getVietnamTimeDetails>;
  onTicket: () => void;
  onZalo: () => void;
  onHotline: () => void;
}) {
  const currMin = liveTime.hours * 60 + liveTime.minutes;
  const openMin = liveTime.isWeekend ? 5 * 60 + 30 : 6 * 60;
  const closeMin = liveTime.isWeekend ? 21 * 60 : 20 * 60;
  const lastBoardingMin = liveTime.isWeekend ? 19 * 60 + 30 : 18 * 60 + 30;

  let cableStatus: "open" | "closing" | "closed" = "closed";
  let cableTitle = "";
  let cableNote = "";

  if (currMin >= openMin && currMin < lastBoardingMin) {
    cableStatus = "open";
    cableTitle = "Đang mở cửa vận hành cáp treo";
    cableNote = `Hoạt động đến ${liveTime.isWeekend ? "21h00" : "20h00"} (Ngưng nhận khách lên núi sau ${liveTime.isWeekend ? "19h30" : "18h30"}).`;
  } else if (currMin >= lastBoardingMin && currMin < closeMin) {
    cableStatus = "closing";
    cableTitle = "Sắp ngưng nhận khách lên đỉnh";
    cableNote = `Cáp treo đóng cửa lúc ${liveTime.isWeekend ? "21h00" : "20h00"}. Chiều xuống núi vẫn hoạt động bình thường.`;
  } else {
    cableStatus = "closed";
    cableTitle = "Đã đóng cửa hôm nay";
    cableNote = `Giờ mở cửa tiếp theo: ${liveTime.isWeekend ? "05h30" : "06h00"} sáng mai.`;
  }

  let waterShowText = "";
  if (currMin < 17 * 60) {
    waterShowText = "Show Nhạc Nước Di Lặc: Bắt đầu lúc 17h00 hôm nay (mỗi 15 phút 1 suất diễn)";
  } else if (currMin <= 20 * 60) {
    waterShowText = "✨ Đang trong khung giờ Show Nhạc Nước Di Lặc (17:00 - 20:00) bên thác nước 35m!";
  } else {
    waterShowText = "Show Nhạc Nước hôm nay đã kết thúc · Hẹn quý khách 17h00 ngày mai";
  }

  const isFullMoon = liveTime.lunarDay === 14 || liveTime.lunarDay === 15 || liveTime.lunarDay === 1;

  return (
    <div className="realtime-live-widget">
      <div className="realtime-head">
        <div className="realtime-clock-pill">
          <Clock size={14} />
          <span>{liveTime.timeString}</span>
          <small>· {liveTime.dayOfWeek === 0 ? "Chủ Nhật" : `Thứ ${liveTime.dayOfWeek + 1}`}</small>
        </div>
        <div className="realtime-date-meta">
          <span>{liveTime.dateString}</span>
          <b>Ngày {liveTime.lunarDay}/{liveTime.lunarMonth} Âm lịch ({liveTime.canChiYear})</b>
        </div>
      </div>

      <div className="realtime-cable-status">
        <span className={`realtime-dot ${cableStatus}`} />
        <div className="realtime-cable-info">
          <b>
            <span>{cableTitle}</span>
            <small style={{ color: "#ffd580", fontWeight: 700 }}>
              {liveTime.isWeekend ? "Cuối tuần (05:30 - 21:00)" : "Ngày thường (06:00 - 20:00)"}
            </small>
          </b>
          <small>{cableNote}</small>
          <div className="cable-lines-pill">
            <span>Tuyến Vân Sơn (Đỉnh 986m · 8p)</span>
            <span>Tuyến Chùa Hang (Chùa Bà · 5p)</span>
            <span>Tuyến Tâm An (Nối đỉnh)</span>
          </div>
        </div>
      </div>

      <div className="realtime-chips-grid">
        <div className="realtime-chip">
          <CloudSun size={18} />
          <div>
            <small>Đỉnh 986m vs Chân núi</small>
            <b>22°C (Đỉnh) · 31°C (Chân)</b>
          </div>
        </div>
        <div className="realtime-chip">
          <Sparkles size={18} />
          <div>
            <small>Chỉ số săn mây hôm nay</small>
            <b>{currMin >= 5 * 60 + 30 && currMin <= 8 * 60 + 30 ? "Đang giờ săn mây đẹp ☁️" : "Lý tưởng: 06h00 – 08h30"}</b>
          </div>
        </div>
      </div>

      <div className="realtime-show-banner">
        <Flame size={16} />
        <div>
          <b>{waterShowText}</b>
          {liveTime.dayOfWeek === 6 && (
            <div style={{ marginTop: 2, color: "#ffe6b0" }}>
              🕯️ <b>Tối nay Thứ 7 lúc 18h30:</b> Lễ Dâng Đăng hoa đăng lung linh dưới chân tượng Phật Bà Tây Bổ Đà Sơn!
            </div>
          )}
          {isFullMoon && (
            <div style={{ marginTop: 2, color: "#ffdf94" }}>
              🌕 <b>Hôm nay ngày Rằm/Mùng 1:</b> Rất đông phật tử hành hương chiêm bái viếng Bà cầu an lành!
            </div>
          )}
        </div>
      </div>

      <div className="realtime-actions">
        <button className="realtime-btn-primary" onClick={onTicket}>
          <Ticket size={14} /> Mua vé cáp QR
        </button>
        <button className="realtime-btn-secondary" onClick={onZalo}>
          <MessageCircle size={14} /> Zalo {HOTLINE_DISPLAY}
        </button>
        <button className="realtime-btn-call" onClick={onHotline}>
          <PhoneCall size={14} /> Gọi Hotline
        </button>
      </div>
    </div>
  );
}

function DestinationCard({
  item,
  favorite,
  onFavorite,
  onMap,
}: {
  item: DestinationItem;
  favorite: boolean;
  onFavorite: () => void;
  onMap: () => void;
}) {
  return (
    <article className="destination-card">
      <div className="destination-image">
        <Link href={`/kham-pha/${item.id}`} aria-label={`Xem chi tiết ${item.name}`}>
          <img src={item.image} alt={item.name} />
        </Link>
        <button
          className={favorite ? "heart active" : "heart"}
          onClick={onFavorite}
          aria-label={favorite ? `Bỏ lưu ${item.name}` : `Lưu ${item.name}`}
        >
          <Heart size={17} fill={favorite ? "currentColor" : "none"} />
        </button>
        <span><Star size={13} fill="currentColor" /> {item.rating}</span>
      </div>
      <div className="destination-info">
        <Link href={`/kham-pha/${item.id}`} className="destination-title-link">
          <b>{item.name}</b>
        </Link>
        <small>{item.type}</small>
        <small className="destination-address"><MapPin size={12} /> {item.address}</small>
        <div className="destination-card-actions">
          <button onClick={onMap}><MapPin size={14} /> Chỉ đường</button>
          <Link href={`/kham-pha/${item.id}`}>Chi tiết <ChevronRight size={13} /></Link>
        </div>
      </div>
    </article>
  );
}

function DestinationDetailView({
  item,
  favorite,
  onFavorite,
  onMap,
  onZalo,
  onTicket,
}: {
  item: DestinationItem;
  favorite: boolean;
  onFavorite: () => void;
  onMap: () => void;
  onZalo: () => void;
  onTicket: () => void;
}) {
  const related = destinations.filter((d) => d.id !== item.id).slice(0, 3);
  return (
    <section className="page-section detail-page">
      <nav className="breadcrumb-nav" aria-label="Breadcrumb">
        <Link href="/">Trang chủ</Link>
        <ChevronRight size={13} />
        <Link href="/kham-pha">Khám phá</Link>
        <ChevronRight size={13} />
        <span>{item.name}</span>
      </nav>

      <Link href="/kham-pha" className="detail-back-link">
        <ArrowLeft size={16} /> Quay lại danh sách điểm đến
      </Link>

      <div className="detail-hero">
        <img src={item.image} alt={item.name} />
        <div className="detail-hero-overlay" />
        <button
          className={favorite ? "heart detail-heart active" : "heart detail-heart"}
          onClick={onFavorite}
          aria-label={favorite ? `Bỏ lưu ${item.name}` : `Lưu ${item.name}`}
        >
          <Heart size={18} fill={favorite ? "currentColor" : "none"} />
        </button>
        <div className="detail-hero-meta">
          <span><Star size={13} fill="currentColor" /> {item.rating} · {item.type}</span>
          <h1>{item.name}</h1>
          <small><MapPin size={13} /> {item.address} · Thời gian tham quan: {item.time}</small>
        </div>
      </div>

      <p className="detail-summary">{item.summary}</p>

      <div className="detail-highlights-card">
        <h2>Điểm nhấn nổi bật</h2>
        <ul className="highlights-list">
          {item.highlights.map((h) => (
            <li key={h}>
              <CheckCircle2 size={16} />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="detail-actions-row">
        <button className="primary-wide" style={{ marginTop: 0 }} onClick={onMap}>
          <Navigation size={17} /> Chỉ đường Google Maps
        </button>
        {item.id === "nui-ba-den" ? (
          <Link href="/ve-cap-treo" className="detail-secondary-cta">
            <Ticket size={17} /> Bảng giá vé cáp treo mới
          </Link>
        ) : (
          <button className="detail-secondary-cta" onClick={onTicket}>
            <Ticket size={17} /> Vé cáp treo Sun World
          </button>
        )}
        <button className="detail-zalo-cta" onClick={onZalo}>
          <MessageCircle size={17} /> Tư vấn &amp; Đặt vé Zalo {HOTLINE_DISPLAY}
        </button>
      </div>

      <div className="detail-related">
        <h2 className="subheading">Điểm đến khác tại Tây Ninh</h2>
        <div className="service-list">
          {related.map((r) => (
            <Link key={r.id} href={`/kham-pha/${r.id}`} className="service-card">
              <img src={r.image} alt={r.name} />
              <span className="service-copy"><b>{r.name}</b><small>{r.type} · {r.address}</small></span>
              <ChevronRight size={18} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function GuideDetailView({
  article,
  onMap,
  onTicket,
  onZalo,
  onNavigate,
}: {
  article: GuideArticle;
  onMap: (q: string) => void;
  onTicket: () => void;
  onZalo: () => void;
  onNavigate: (path: string) => void;
}) {
  const related = guideArticles.filter((a) => a.id !== article.id).slice(0, 3);

  const handleAction = () => {
    if (article.actionType === "ticket") onTicket();
    else if (article.actionType === "rental") onNavigate("/thue-xe");
    else if (article.actionType === "tour") onNavigate("/tour");
    else if (article.actionType === "zalo") onZalo();
    else if (article.mapQuery) onMap(article.mapQuery);
    else onMap("Núi Bà Đen, Tây Ninh");
  };

  return (
    <section className="page-section detail-page">
      <nav className="breadcrumb-nav" aria-label="Breadcrumb">
        <Link href="/">Trang chủ</Link>
        <ChevronRight size={13} />
        <Link href="/cam-nang">Cẩm nang</Link>
        <ChevronRight size={13} />
        <span>{article.badge}</span>
      </nav>

      <Link href="/cam-nang" className="detail-back-link">
        <ArrowLeft size={16} /> Quay lại Cẩm nang Tây Ninh
      </Link>

      <div className="detail-hero">
        <img src={article.image} alt={article.title} />
        <div className="detail-hero-overlay" />
        <div className="detail-hero-meta">
          <span><NotebookTabs size={13} /> {article.badge}</span>
          <h1>{article.title}</h1>
        </div>
      </div>

      <p className="detail-summary">{article.summary}</p>

      <div className="detail-highlights-card">
        <h2>Điểm nổi bật</h2>
        <ul className="highlights-list">
          {article.highlights.map((h) => (
            <li key={h}>
              <CheckCircle2 size={16} />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="detail-paragraphs-card">
        {article.content.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      {article.images && article.images.length > 0 && (
        <div className="guide-gallery">
          <h4>Hình ảnh thực tế công trình &amp; di tích:</h4>
          <div className="guide-gallery-grid">
            {article.images.map((imgItem, i) => (
              <div key={i} className="guide-gallery-item">
                <img src={imgItem.url} alt={imgItem.caption} loading="lazy" />
                <div className="guide-gallery-caption">{imgItem.caption}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {article.tips && <div className="guide-tip-box">{article.tips}</div>}

      <div className="detail-actions-row">
        <button className="primary-wide" style={{ marginTop: 0 }} onClick={handleAction}>
          <Navigation size={17} /> {article.actionText || "Xem trên bản đồ"}
        </button>
        <button className="detail-zalo-cta" onClick={onZalo}>
          <MessageCircle size={17} /> Tư vấn &amp; Đặt vé Zalo {HOTLINE_DISPLAY}
        </button>
      </div>

      <div className="detail-related">
        <h2 className="subheading">Bài viết cẩm nang liên quan</h2>
        <div className="service-list">
          {related.map((r) => (
            <Link key={r.id} href={`/cam-nang/${r.id}`} className="service-card">
              <img src={r.image} alt={r.title} />
              <span className="service-copy"><b>{r.title}</b><small>{r.badge}</small></span>
              <ChevronRight size={18} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function NavLink({
  active,
  icon: Icon,
  label,
  href,
}: {
  active: boolean;
  icon: typeof Home;
  label: string;
  href: string;
}) {
  return (
    <Link href={href} className={active ? "active" : ""} aria-current={active ? "page" : undefined}>
      <Icon size={21} strokeWidth={active ? 2.4 : 1.8} />
      <span>{label}</span>
    </Link>
  );
}

function HomeEventsSection({ events, onMap }: { events: EventItem[]; onMap: (q: string) => void }) {
  const today = vietnamTodayISO();

  const happeningEvents = events.filter((e) => getEventStatus(e, today) === "happening");
  const upcomingEvents = events
    .filter((e) => getEventStatus(e, today) === "upcoming")
    .sort((a, b) => a.startDate.localeCompare(b.startDate))
    .slice(0, 5);

  const featuredEvent = happeningEvents[0] || upcomingEvents[0];
  const scrollEvents = [...happeningEvents, ...upcomingEvents].filter((e) => e !== featuredEvent).slice(0, 6);

  if (!featuredEvent) return null;

  const featuredStatus = getEventStatus(featuredEvent, today);
  const monthLabel = getMonthLabel(Number(featuredEvent.startDate.slice(5, 7)) - 1);

  return (
    <section className="section home-events">
      <div className="section-title">
        <div>
          <span>{featuredStatus === "happening" ? "ĐANG DIỄN RA" : "LỊCH ÂM VIỆT NAM"} · {monthLabel.toUpperCase()}</span>
          <h2>Lễ hội văn hóa Tây Ninh</h2>
        </div>
        <Link href="/le-hoi">Tất cả lễ hội</Link>
      </div>
      <article className="month-event-card">
        <img src={featuredEvent.image} alt={featuredEvent.name} />
        <div className="month-event-copy">
          <span><PartyPopper size={14} /> {featuredStatus === "happening" ? "Đang diễn ra" : "Lễ hội tiêu biểu"}</span>
          <h3>{featuredEvent.name}</h3>
          <p>{featuredEvent.note}</p>
          <small><MapPin size={13} /> {featuredEvent.location}</small>
          <small><CalendarDays size={13} /> {featuredEvent.lunarDate} · DL: {formatDateRange(featuredEvent.startDate, featuredEvent.endDate)}</small>
          <div>
            {featuredEvent.url ? (
              <button onClick={() => window.open(featuredEvent.url, "_blank")}>Xem chi tiết <ChevronRight size={14} /></button>
            ) : (
              <button onClick={() => onMap(featuredEvent.mapQuery)}>Chỉ đường <ChevronRight size={14} /></button>
            )}
            <button onClick={() => onMap(featuredEvent.mapQuery)} aria-label="Mở địa điểm trên Google Maps"><Navigation size={15} /></button>
          </div>
        </div>
      </article>

      {scrollEvents.length > 0 && (
        <div className="events-scroll">
          {scrollEvents.map((event) => {
            const status = getEventStatus(event, today);
            return (
              <article className="event-scroll-card" key={event.name}>
                <img src={event.image} alt={event.name} loading="lazy" />
                <div>
                  <span className={`event-status ${status}`}>{status === "happening" ? "Đang diễn ra" : "Sắp diễn ra"}</span>
                  <h4>{event.name}</h4>
                  <small><CalendarDays size={11} /> {event.lunarDate} · DL: {formatDateRange(event.startDate, event.endDate)}</small>
                  <small><MapPin size={11} /> {event.location}</small>
                </div>
                <button onClick={() => onMap(event.mapQuery)} aria-label={`Chỉ đường đến ${event.name}`}><Navigation size={14} /></button>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

function EventsPage({ events, onMap }: { events: EventItem[]; onMap: (q: string) => void }) {
  const today = vietnamTodayISO();
  const currentYear = today.slice(0, 4);
  const happening = events.filter((e) => getEventStatus(e, today) === "happening");
  const upcoming = events.filter((e) => getEventStatus(e, today) === "upcoming").sort((a, b) => a.startDate.localeCompare(b.startDate));
  const past = events.filter((e) => getEventStatus(e, today) === "past" && e.startDate.startsWith(currentYear)).sort((a, b) => b.startDate.localeCompare(a.startDate));
  const featured = happening[0] || upcoming[0];
  const monthLabel = featured ? getMonthLabel(Number(featured.startDate.slice(5, 7)) - 1) : "";

  return (
    <section className="page-section events-page">
      <span className="page-kicker">TỰ ĐỘNG CẬP NHẬT THEO LỊCH ÂM VIỆT NAM</span>
      <h1>Lễ hội văn hóa Tây Ninh</h1>

      {featured && (
        <article className="event-featured">
          <img src={featured.image} alt={featured.name} />
          <div>
            <span><PartyPopper size={15} /> {getEventStatus(featured, today) === "happening" ? "Đang diễn ra" : "Sắp tới"} · {monthLabel}</span>
            <h2>{featured.name}</h2>
            <p>{featured.note}</p>
            {featured.url ? (
              <button onClick={() => window.open(featured.url, "_blank")}><ChevronRight size={15} /> Xem chi tiết</button>
            ) : (
              <button onClick={() => onMap(featured.mapQuery)}><Navigation size={15} /> Chỉ đường</button>
            )}
          </div>
        </article>
      )}

      {happening.length > 0 && (
        <>
          <h2 className="events-group-title"><span className="status-dot happening" /> Đang diễn ra</h2>
          <div className="event-list">
            {happening.map((event) => (
              <EventCard key={event.name} event={event} onMap={onMap} status="happening" />
            ))}
          </div>
        </>
      )}

      {upcoming.length > 0 && (
        <>
          <h2 className="events-group-title"><span className="status-dot upcoming" /> Sắp tới</h2>
          <div className="event-list">
            {upcoming.map((event) => (
              <EventCard key={event.name} event={event} onMap={onMap} status="upcoming" />
            ))}
          </div>
        </>
      )}

      {past.length > 0 && (
        <>
          <h2 className="events-group-title"><span className="status-dot past" /> Đã qua</h2>
          <div className="event-list">
            {past.map((event) => (
              <EventCard key={event.name} event={event} onMap={onMap} status="past" />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

function EventCard({ event, onMap, status }: { event: EventItem; onMap: (q: string) => void; status: "happening" | "upcoming" | "past" }) {
  return (
    <article className={`event-card ${status === "past" ? "event-past" : ""}`}>
      <img src={event.image} alt={event.name} loading="lazy" />
      <div>
        <span className="event-date"><CalendarDays size={13} /> {event.lunarDate} · DL: {formatDateRange(event.startDate, event.endDate)}</span>
        <h2>{event.name}</h2>
        <small><MapPin size={12} /> {event.location}</small>
        <p>{event.note}</p>
        <div className="event-actions">
          <button onClick={() => onMap(event.mapQuery)}>Chỉ đường <Navigation size={14} /></button>
          {event.url && <button onClick={() => window.open(event.url, "_blank")}>Chi tiết <ChevronRight size={14} /></button>}
        </div>
      </div>
    </article>
  );
}

function GuidePage({
  onMap,
  onTicket,
  onZalo,
  onHotline,
  onZoomTicketImage,
  onNavigate,
}: {
  onMap: (q: string) => void;
  onTicket: () => void;
  onZalo: () => void;
  onHotline: () => void;
  onZoomTicketImage: () => void;
  onNavigate: (path: string) => void;
}) {
  const [selectedCategory, setSelectedCategory] = useState<GuideCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [openArticleId, setOpenArticleId] = useState<string | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>("faq-ve-online");

  const filteredArticles = useMemo(() => {
    return guideArticles.filter((article) => {
      const matchCat = selectedCategory === "all" || article.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      if (!q) return matchCat;
      const text = `${article.title} ${article.summary} ${article.badge} ${article.highlights.join(" ")}`.toLowerCase();
      return matchCat && text.includes(q);
    });
  }, [selectedCategory, searchQuery]);

  const filteredFaqs = useMemo(() => {
    return guideFaqs.filter((faq) => {
      const matchCat = selectedCategory === "all" || faq.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      if (!q) return matchCat;
      const text = `${faq.question} ${faq.answer}`.toLowerCase();
      return matchCat && text.includes(q);
    });
  }, [selectedCategory, searchQuery]);

  const handleAction = (article: GuideArticle) => {
    if (article.actionType === "ticket") onTicket();
    else if (article.actionType === "rental") onNavigate("/thue-xe");
    else if (article.actionType === "tour") onNavigate("/tour");
    else if (article.actionType === "zalo") onZalo();
    else if (article.mapQuery) onMap(article.mapQuery);
    else onMap("Núi Bà Đen, Tây Ninh");
  };

  return (
    <section className="page-section guide-page">
      <span className="page-kicker">CẨM NANG TRA CỨU DU KHÁCH</span>
      <h1>Cẩm nang du lịch Tây Ninh</h1>

      <div className="guide-hero-card">
        <img src="/cable-car.jpg" alt="Cẩm nang du lịch Sun World Ba Den Mountain" />
        <div className="guide-hero-overlay" />
        <div className="guide-hero-content">
          <span className="eyebrow"><Sparkles size={14} /> Sun World Ba Den Mountain</span>
          <h2>Trọn bộ bí kíp khám phá Nóc nhà Nam Bộ</h2>
          <p>Tra cứu giá vé cáp treo, thời điểm săn mây, địa điểm chiêm bái &amp; mẹo du lịch Tây Ninh từ A-Z</p>
          <div className="guide-hero-buttons">
            <button className="primary-btn" onClick={onTicket}>
              <Ticket size={16} /> Mua vé cáp treo QR
            </button>
            <button className="secondary-btn" onClick={onZalo}>
              <MessageCircle size={16} /> Hỏi hỗ trợ Zalo
            </button>
          </div>
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <CableCarTicketBoard
          onTicket={onTicket}
          onZalo={onZalo}
          onHotline={onHotline}
          onZoomImage={onZoomTicketImage}
        />
      </div>

      <div className="guide-search-wrapper">
        <Search size={18} className="search-icon" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Tra cứu từ khóa: cáp treo, vé combo, buffet, trang phục, săn mây..."
          className="guide-search-input"
        />
        {searchQuery && (
          <button className="clear-btn" onClick={() => setSearchQuery("")} aria-label="Xóa từ khóa">
            <X size={16} />
          </button>
        )}
      </div>

      <div className="filter-row">
        {guideCategories.map((cat) => (
          <button
            key={cat.id}
            className={selectedCategory === cat.id ? "active" : ""}
            onClick={() => setSelectedCategory(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="guide-articles-list">
        {filteredArticles.length > 0 ? (
          filteredArticles.map((article) => {
            const isOpen = openArticleId === article.id;
            return (
              <article key={article.id} className={`guide-card ${isOpen ? "expanded" : ""}`}>
                <div className="guide-card-header" onClick={() => setOpenArticleId(isOpen ? null : article.id)}>
                  <img src={article.image} alt={article.title} />
                  <div className="guide-card-main">
                    <span className="guide-card-badge">{article.badge}</span>
                    <h3>{article.title}</h3>
                    <p className="guide-card-summary">{article.summary}</p>
                  </div>
                  <button className="toggle-btn" aria-label="Đóng/Mở chi tiết bài viết">
                    <ChevronDown size={20} className={isOpen ? "rotate-180" : ""} />
                  </button>
                </div>

                {isOpen && (
                  <div className="guide-card-body">
                    <h4>Điểm nổi bật:</h4>
                    <ul className="highlights-list">
                      {article.highlights.map((h, i) => (
                        <li key={i}>
                          <CheckCircle2 size={15} /> <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="guide-paragraphs">
                      {article.content.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>

                    {article.images && article.images.length > 0 && (
                      <div className="guide-gallery">
                        <h4>Hình ảnh thực tế công trình &amp; di tích:</h4>
                        <div className="guide-gallery-grid">
                          {article.images.map((imgItem, i) => (
                            <div key={i} className="guide-gallery-item">
                              <img src={imgItem.url} alt={imgItem.caption} loading="lazy" />
                              <div className="guide-gallery-caption">{imgItem.caption}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {article.tips && <div className="guide-tip-box">{article.tips}</div>}

                    <div className="guide-card-footer">
                      <button className="action-btn" onClick={() => handleAction(article)}>
                        <Navigation size={15} /> {article.actionText || "Xem trên bản đồ"}
                      </button>
                      <Link className="share-btn" href={`/cam-nang/${article.id}`} style={{ textDecoration: "none" }}>
                        <ExternalLink size={14} /> Mở trang chi tiết
                      </Link>
                      <button className="share-btn" onClick={onZalo}>
                        <MessageCircle size={15} /> Tư vấn qua Zalo
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })
        ) : (
          <div className="empty-state">
            <span><NotebookTabs size={28} /></span>
            <h2>Không tìm thấy thông tin</h2>
            <p>Thử tìm kiếm với từ khóa khác như &quot;cáp treo&quot;, &quot;buffet&quot;, &quot;vé&quot; hoặc &quot;săn mây&quot;.</p>
            <button onClick={() => { setSearchQuery(""); setSelectedCategory("all"); }}>Xem tất cả cẩm nang</button>
          </div>
        )}
      </div>

      <div className="guide-faq-section">
        <div className="section-title">
          <div>
            <span>GIẢI ĐÁP THẮC MẮC</span>
            <h2>Câu hỏi thường gặp (FAQ)</h2>
          </div>
        </div>

        <div className="faq-list">
          {filteredFaqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div key={faq.id} className={`faq-item ${isOpen ? "open" : ""}`}>
                <button
                  className="faq-question"
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                >
                  <CircleHelp size={18} />
                  <span>{faq.question}</span>
                  <ChevronDown size={18} className={isOpen ? "rotate-180" : ""} />
                </button>
                {isOpen && <div className="faq-answer">{faq.answer}</div>}
              </div>
            );
          })}
        </div>
      </div>

      <div className="guide-footer-support">
        <Sparkles size={24} />
        <div>
          <b>Bạn muốn lên lịch trình riêng cho gia đình?</b>
          <small>Liên hệ trực tiếp để được tư vấn hỗ trợ từ A-Z</small>
        </div>
        <button onClick={onZalo}>Nhắn hỗ trợ ngay</button>
      </div>
    </section>
  );
}
