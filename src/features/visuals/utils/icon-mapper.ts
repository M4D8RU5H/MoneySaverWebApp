import {
  Wallet, Banknote, CreditCard, PiggyBank, Landmark, Building2,
  Receipt, TrendingUp, TrendingDown, ShoppingCart, ShoppingBag, 
  Utensils, Coffee, Pizza, Apple, Car, Bus, Fuel, Plane, Bike,
  Home, Lightbulb, Wrench, Stethoscope, Pill, Baby, Dog, Gift, 
  Clapperboard, Gamepad2, Dumbbell, Briefcase, GraduationCap, 
  Coins, HandCoins, Heart, Vault, CircleDollarSign, 
  Calculator, Percent, PieChart, BarChart3, LineChart, 
  Presentation, Store, Package, Train, Map, Cat, Umbrella, 
  Music, Camera, Shirt, Glasses, HelpCircle,
} from "lucide-react";
import { type LucideIcon } from "lucide-react";

export const ICON_MAP: Record<string, LucideIcon> = {
  // Core Finance & Banking
  "wallet": Wallet,
  "bank": Landmark,
  "landmark": Landmark,
  "building_2": Building2,
  "banknote": Banknote,
  "coins": Coins,
  "credit_card": CreditCard,
  "cash": HandCoins,
  "piggy_bank": PiggyBank,
  "vault": Vault,
  "receipt": Receipt,
  "hand_coins": HandCoins,
  "circle_dollar_sign": CircleDollarSign,
  "calculator": Calculator,
  "percent": Percent,

  // Charts & Analysis
  "trending_up": TrendingUp,
  "trending_down": TrendingDown,
  "pie_chart": PieChart,
  "bar_chart_3": BarChart3,
  "line_chart": LineChart,
  "presentation": Presentation,

  // Shopping & Daily
  "shopping_cart": ShoppingCart,
  "shopping_bag": ShoppingBag,
  "utensils": Utensils,
  "coffee": Coffee,
  "pizza": Pizza,
  "apple": Apple,
  "store": Store,
  "package": Package,

  // ... Transport, Home, Lifestyle (analogicznie mapowane)
  "car": Car, "bus": Bus, "fuel": Fuel, "plane": Plane, "bike": Bike, "train": Train, "map": Map,
  "home": Home, "lightbulb": Lightbulb, "wrench": Wrench, "stethoscope": Stethoscope, "pill": Pill, "baby": Baby, "dog": Dog, "cat": Cat, "umbrella": Umbrella,
  "gift": Gift, "clapperboard": Clapperboard, "gamepad_2": Gamepad2, "dumbbell": Dumbbell, "briefcase": Briefcase, "graduation_cap": GraduationCap, "heart": Heart, "music": Music, "camera": Camera, "shirt": Shirt, "glasses": Glasses
};

export const getIconByKey = (key: string | null | undefined): LucideIcon => {
  if (!key) return HelpCircle;
  return ICON_MAP[key.toLowerCase()] || HelpCircle;
};