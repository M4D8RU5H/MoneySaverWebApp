"use client";

import { useTranslation } from "react-i18next";
import { DangerZone } from "@/features/account/components/DangerZone";
import { ChangeEmailForm } from "@/features/account/components/forms/ChangeEmailForm";
import { ChangeDefaultCurrencyForm } from "../components/forms/ChangeDefaultCurrency";


export const Profile = () => {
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
            {t("sections.profile", "User Profile")}
          </h2>
          
          <div className="grid gap-6">
            <ChangeEmailForm />
            <ChangeDefaultCurrencyForm />
          </div>
        </section>

        {/* Section: Danger Zone */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight text-destructive">
            {t("sections.danger_zone", "Danger Zone")}
          </h2>
          <DangerZone />
        </section>
      </div>
    </div>
  );
};