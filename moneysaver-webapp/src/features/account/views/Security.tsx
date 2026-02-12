"use client";

import { useTranslation } from "react-i18next";
import { ChangePasswordForm } from "@/features/account/components/forms/ChangePasswordForm";

export const Security = () => {
  const { t } = useTranslation("account");

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-10">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">{t("tabs.security")}</h1>
        <p className="text-muted-foreground">
          {t("password_change.description")}
        </p>
      </div>

      <div className="space-y-8">
        {/* Section: Security Settings */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight">
            {t("sections.security", "Security Settings")}
          </h2>
          
          <div className="grid gap-6">
            <ChangePasswordForm />
          </div>
        </section>
      </div>
    </div>
  );
};