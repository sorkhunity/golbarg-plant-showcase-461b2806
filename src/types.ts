export interface PlantData {
  title: string;
  scientificName: string;
  description: string;
  imageUrl: string;
  initialLikes: number;
  family: string;
  origin: string;
  care: {
    water: string;
    light: string;
    soil: string;
  };
}

export const BRAND_TOKENS = {
  dominant: "#2E5A44", // 60% - رنگ اصلی برند، هدرها، دکمه‌های اصلی و نوار جستجو
  complementary: "#8FA99B", // 30% - پس‌زمینه کارت‌های گیاهان، بخش‌های تاکیدی و حاشیه‌ها
  neutral: "#F4F7F5", // 10% - پس‌زمینه اصلی صفحه و رنگ متن‌های روشن
};
