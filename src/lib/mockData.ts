export type Category = {
  id: string;
  name: string;
  emoji: string;
};

export type Product = {
  id: string;
  title: string;
  thumbnail: string;
  price: number;
  originalPrice?: number;
  badges: string[];
  pickupDate: string;
  section: "today" | "pickup" | "travel";
};

export type GroupbuyOption = {
  label: string;
  price: number;
};

export type ActiveGroupbuy = {
  id: string;
  title: string;
  thumbnail: string;
  images: string[];
  recentOrder: {
    maskedName: string;
    minutesAgo: number;
    qty: number;
  };
  participantsCount: number;
  endsInHours: number;
  pickupStart: string;
  pickupEnd: string;
  warning: string;
  options: GroupbuyOption[];
};

export type Review = {
  id: string;
  author: string;
  product: string;
  text: string;
  rating: number;
  image?: string;
};

/* ---------- Categories ---------- */
export const categories: Category[] = [
  { id: "internet", name: "인터넷", emoji: "🌐" },
  { id: "water", name: "정수기", emoji: "💧" },
  { id: "bidet", name: "비데", emoji: "🚿" },
  { id: "mattress", name: "매트리스", emoji: "🛏️" },
  { id: "rental", name: "가전렌탈", emoji: "🔌" }
];

/* ---------- Promotion banners ---------- */
export const banners = [
  {
    id: "banner-1",
    title: "삼성제약 정품 침향환",
    subtitle: "60환 한정특가",
    discount: "60% OFF",
    priceFrom: 150000,
    priceTo: 59000,
    bgFrom: "#FFE4B5",
    bgTo: "#FFB347"
  },
  {
    id: "banner-2",
    title: "에코백스 로봇청소기",
    subtitle: "올림픽파크포레온 단독",
    discount: "42% OFF",
    priceFrom: 890000,
    priceTo: 519000,
    bgFrom: "#D4E8FF",
    bgTo: "#678AFF"
  }
];

/* ---------- Notices ---------- */
export const notices = [
  "🔔 필독: 호랑마켓 추천서비스 '클릭 리워드 이벤트'",
  "🎁 신규회원 가입시 5,000원 쿠폰 즉시 지급",
  "📦 오늘의 공구는 매일 오전 10시 업데이트"
];

/* ---------- Products ---------- */
export const products: Product[] = [
  {
    id: "193399",
    title: "[4/22] 청주맛집 동방생고기 간장삼겹살 & 파절이세트",
    thumbnail: "🥩",
    price: 16900,
    originalPrice: 22000,
    badges: ["✅ 오늘의 공구!", "4/29부터", "한정수량"],
    pickupDate: "04/29(수)",
    section: "today"
  },
  {
    id: "193400",
    title: "[4/23] 수제 프렌치토스트 3종 세트",
    thumbnail: "🥐",
    price: 12900,
    originalPrice: 18000,
    badges: ["✅ 오늘의 공구!", "한정수량"],
    pickupDate: "04/30(목)",
    section: "today"
  },
  {
    id: "193401",
    title: "[4/24] 프리미엄 한우 등심 200g x 2팩",
    thumbnail: "🥩",
    price: 29900,
    originalPrice: 45000,
    badges: ["✅ 오늘의 공구!", "소비기한: 7일"],
    pickupDate: "05/01(금)",
    section: "today"
  },
  {
    id: "193402",
    title: "에어프라이어 찰떡 120g x 10개",
    thumbnail: "🍡",
    price: 9900,
    originalPrice: 15000,
    badges: ["🚛 빠른 픽업", "내일도착"],
    pickupDate: "04/23(수)",
    section: "pickup"
  },
  {
    id: "193403",
    title: "제주산 흑돼지 오겹살 500g",
    thumbnail: "🥓",
    price: 19900,
    originalPrice: 28000,
    badges: ["🚛 빠른 픽업"],
    pickupDate: "04/24(목)",
    section: "pickup"
  },
  {
    id: "193404",
    title: "강원도 청정 더덕 무침 1kg",
    thumbnail: "🌿",
    price: 14900,
    originalPrice: 19000,
    badges: ["🚛 빠른 픽업", "산지직송"],
    pickupDate: "04/25(금)",
    section: "pickup"
  }
];

/* ---------- Active groupbuys ---------- */
export const activeGroupbuys: ActiveGroupbuy[] = [
  {
    id: "193399",
    title: "[동방생고기] 간장삼겹살 & 파절이세트",
    thumbnail: "🥩",
    images: ["🥩", "🍖", "🥗", "🍱", "🍽️"],
    recentOrder: { maskedName: "디**트***", minutesAgo: 17, qty: 1 },
    participantsCount: 24,
    endsInHours: 18,
    pickupStart: "04/28(화)",
    pickupEnd: "04/29(수)",
    warning: "🚨 전점 한정! 조기 마감될 수 있습니다.",
    options: [
      { label: "[동방생고기] 간장삼겹살 & 파절이세트", price: 16900 },
      { label: "[동방생고기] 양념갈비살 & 쌈채소세트", price: 19900 }
    ]
  },
  {
    id: "193400",
    title: "수제 프렌치토스트 3종 골라담기",
    thumbnail: "🥐",
    images: ["🥐", "🥞", "🍓", "🍯", "☕"],
    recentOrder: { maskedName: "라*****1", minutesAgo: 7, qty: 2 },
    participantsCount: 38,
    endsInHours: 12,
    pickupStart: "04/30(목)",
    pickupEnd: "05/01(금)",
    warning: "🚨 전점 한정! 조기 마감될 수 있습니다.",
    options: [
      { label: "오리지널 프렌치토스트 3입", price: 12900 },
      { label: "딸기 크림 프렌치토스트 3입", price: 13900 },
      { label: "초코 누텔라 프렌치토스트 3입", price: 14900 }
    ]
  },
  {
    id: "193401",
    title: "프리미엄 한우 등심 200g x 2팩",
    thumbnail: "🥩",
    images: ["🥩", "🔥", "🍷", "🥢", "🍽️"],
    recentOrder: { maskedName: "최**지**", minutesAgo: 3, qty: 1 },
    participantsCount: 52,
    endsInHours: 6,
    pickupStart: "05/01(금)",
    pickupEnd: "05/02(토)",
    warning: "🚨 전점 한정! 조기 마감될 수 있습니다.",
    options: [
      { label: "한우 등심 200g x 2팩", price: 29900 },
      { label: "한우 등심 200g x 4팩", price: 58000 }
    ]
  }
];

/* ---------- Reviews ---------- */
export const reviews: Review[] = [
  {
    id: "r1",
    author: "홍**님",
    product: "동방생고기 간장삼겹살",
    text: "고기 퀄리티가 정말 좋네요! 파절이랑 같이 먹으니까 환상이에요. 다음에도 공구할게요 👍",
    rating: 5,
    image: "🥩"
  },
  {
    id: "r2",
    author: "김*슬님",
    product: "프렌치토스트 3종",
    text: "아이들이 너무 좋아해요. 가성비 최고! 3종 골고루 시켜서 매일 아침 든든하게 먹고 있어요.",
    rating: 5,
    image: "🥐"
  },
  {
    id: "r3",
    author: "이**정님",
    product: "제주산 흑돼지 오겹살",
    text: "포장도 깔끔하고 두께감이 좋아요. 구워먹으니 고소한 풍미가 진짜 맛있어요.",
    rating: 5,
    image: "🥓"
  },
  {
    id: "r4",
    author: "박**환님",
    product: "에어프라이어 찰떡",
    text: "에어프라이어로 8분만 돌리면 겉바속쫀! 간식으로 딱이에요. 또 살래요.",
    rating: 4,
    image: "🍡"
  }
];

/* ---------- Recommended services ---------- */
export const recommended = [
  {
    id: "rec-1",
    title: "에코백스 프리미엄 로봇청소기",
    subtitle: "호랑마켓 단독 할인",
    emoji: "🤖"
  },
  {
    id: "rec-2",
    title: "삼성제약 정품 침향환 60환",
    subtitle: "신년맞이 특가 이벤트",
    emoji: "💊"
  }
];

export function getProductById(id: string): ActiveGroupbuy | undefined {
  return activeGroupbuys.find((p) => p.id === id) ?? activeGroupbuys[0];
}
