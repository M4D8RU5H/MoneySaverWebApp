"use client";

import { useState } from "react";
import { AlertTriangle, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { DeleteAccountForm } from "./forms/DeleteAccountForm";

export const DangerZone = () => {
  const { t } = useTranslation("account");
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Card className="border-destructive/30 bg-destructive/5 shadow-sm">
        <CardHeader>
          <CardTitle className="text-destructive flex items-center gap-2 text-lg">
            <AlertTriangle className="size-5" />
            {t("danger_zone.title")}
          </CardTitle>
          <CardDescription className="text-destructive/80">
            {t("danger_zone.description")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border border-destructive/20 rounded-lg bg-background">
            <div className="space-y-1">
              <h4 className="font-medium text-foreground">
                {t("danger_zone.action_title")}
              </h4>
              <p className="text-sm text-muted-foreground max-w-md">
                {t("danger_zone.action_description")}
              </p>
            </div>
            <Button 
              variant="destructive" 
              onClick={() => setIsOpen(true)}
              className="shrink-0 gap-2"
            >
              <Trash2 className="size-4" />
              {t("danger_zone.button")}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-106.25">
          <DialogHeader>
            <DialogTitle className="text-destructive flex items-center gap-2">
              <AlertTriangle className="size-5" />
              {t("danger_zone.dialog_title")}
            </DialogTitle>
            <DialogDescription>
              {t("danger_zone.dialog_description")}
            </DialogDescription>
          </DialogHeader>
          
          <DeleteAccountForm onCancel={() => setIsOpen(false)} />
        </DialogContent>
      </Dialog>
    </>
  );
};