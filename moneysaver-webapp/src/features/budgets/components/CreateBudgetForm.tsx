interface Props {
  onSuccess?: () => void;
}

export const CreateBudgetForm = ({ onSuccess }: Props) => {
    return (
        <div className="p-4">
            {/* Tutaj będzie formularz tworzenia budżetu */}
            <p>Formularz tworzenia budżetu (do zaimplementowania)</p>
        </div>
    );
}