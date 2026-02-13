import { Navigate, useParams } from "react-router-dom";
import { BudgetDetails } from "@/features/budgets/views/BudgetDetails";

export default function BudgetDetailsPage() {
    const { budgetId } = useParams<{ budgetId: string }>();

    if (!budgetId) {
        return <Navigate to="/budgets" replace />;
    }

    return <BudgetDetails budgetId={budgetId} />;
}