"use client";

import { useTranslation } from "react-i18next";
import { DangerZone } from "@/features/account/components/DangerZone";
// import { UpdateEmailForm } from "@/features/account/components/forms/UpdateEmailForm";

export const Settings = () => {
  const { t } = useTranslation("account");

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-10">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">{t("title")}</h1>
        <p className="text-muted-foreground">
          {t("subtitle")}
        </p>
      </div>

      <div className="space-y-8">
        {/* Section: Account Profile */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight">
            {t("sections.profile", "Profil użytkownika")}
          </h2>
          {/* Placeholder na formularz zmiany maila i danych podstawowych */}
          <div className="p-12 border rounded-xl border-dashed bg-muted/30 text-center text-muted-foreground">
             {t("placeholders.email_form", "Formularz zmiany maila i preferencji (TODO)")}
          </div>
        </section>

        {/* Section: Danger Zone */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight text-destructive">
            {t("sections.danger_zone", "Strefa niebezpieczna")}
          </h2>
          <DangerZone />
        </section>
      </div>
    </div>
  );
};
