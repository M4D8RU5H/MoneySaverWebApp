import { useParams, Navigate } from "react-router-dom";
import { WalletDetails } from "@/features/wallets/views/WalletDetails";

export default function WalletDetailsPage() {
  const { walletId } = useParams<{ walletId: string }>();

  if (!walletId) {
    return <Navigate to="/wallets" replace />;
  }

  return <WalletDetails walletId={walletId} />;
}