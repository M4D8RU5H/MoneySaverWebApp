import { type WalletListItemResponse } from "@/api/generated/models"; // Zakładam, że model nazywa się Wallet
import { formatCurrency } from "@/utils";
import { getIconByKey } from "@/features/visuals/utils/icon-mapper";
import { cn } from "@/lib/utils";

interface WalletDisplayProps {
  wallet: WalletListItemResponse ;
  variant?: "default" | "compact";
  className?: string;
}

export const WalletDisplay = ({ wallet, variant = "default", className }: WalletDisplayProps) => {
  const WalletIcon = getIconByKey(wallet.iconKey ?? "");
  const themeColor = wallet.colorHex ?? "var(--primary)";

  if (variant === "compact") {
    return (
      <div className={cn("flex items-center gap-3", className)}>
        <div 
          className="flex items-center justify-center size-8 rounded-md bg-opacity-20"
          style={{ backgroundColor: `${themeColor}20`, color: themeColor }}
        >
          <WalletIcon className="size-5" />
        </div>
        <div className="flex flex-col items-start text-sm leading-tight">
          <span className="font-medium">{wallet.name}</span>
          <span className="text-xs text-muted-foreground">
            {formatCurrency(wallet.currentBalance ?? 0, wallet.currency)}
          </span>
        </div>
      </div>
    );
  }

  // Default variant (used in Cards)
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <div
        className="flex items-center justify-center size-16 rounded-2xl shadow-inner transition-transform duration-300"
        style={{ backgroundColor: `${themeColor}20`, color: themeColor }}
      >
        <WalletIcon className="size-10 stroke-[1.5]" />
      </div>

      <div className="space-y-1.5">
        <h3 className="text-[13px] font-black text-muted-foreground/60 tracking-[0.15em] uppercase">
          {wallet.name}
        </h3>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold tracking-tight text-foreground">
            {formatCurrency(wallet.currentBalance ?? 0, wallet.currency)}
          </span>
          <span className="text-[12px] font-black text-muted-foreground/30 uppercase">
            {wallet.currency?.code}
          </span>
        </div>
      </div>
    </div>
  );
};