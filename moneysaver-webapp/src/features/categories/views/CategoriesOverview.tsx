"use client";

import { useTranslation } from "react-i18next";
import { Plus, TrendingDown, TrendingUp } from "lucide-react";

import { useCategoriesOverview } from "../hooks/useCategoriesOverview";
import { CategoryList } from "../components/list/CategoryList";
import { CreateCategoryForm } from "../components/forms/CreateCategoryForm";
import { UpdateCategoryForm } from "../components/forms/UpdateCategoryForm"; 
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { TransactionType } from "@/api/generated/models";

export const CategoriesOverview = () => {
  const { t } = useTranslation("categories");
  
  const {
    // Data
    categories, isLoading, isError,
    
    // Tabs
    activeTab, setActiveTab,
    
    // Create
    isCreateOpen, setIsCreateOpen, handleCreateSuccess,
    
    // Edit
    editingCategoryId, setEditingCategoryId, handleEditSuccess,
    
    // Actions
    handleDelete
  } = useCategoriesOverview();

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">
            {t("overview.title")}
          </h1>
          <p className="text-sm lg:text-base text-muted-foreground">
            {t("overview.subtitle")}
          </p>
        </div>

        {/* Add Category Dialog */}
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2 self-start sm:self-center shadow-lg shadow-primary/20 h-11 px-5">
              <Plus className="size-5 stroke-3" />
              {t("overview.actions.add")}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-h-[90vh] gap-6 overflow-y-auto sm:max-w-106.25">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">
                {t("form.title.add")}
              </DialogTitle>
            </DialogHeader>
            <CreateCategoryForm onSuccess={handleCreateSuccess} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Tabs Section */}
      <Tabs 
        value={activeTab} 
        onValueChange={(v) => setActiveTab(v as TransactionType)} 
        className="w-full space-y-6"
      >
        <div className="flex items-center justify-between border-b border-border pb-1">
          <TabsList className="bg-transparent h-auto p-0 gap-8">
            <TabsTrigger 
              value={TransactionType.Expense}
              className="relative rounded-none border-b-2 border-transparent px-0 py-2 text-sm font-bold text-muted-foreground transition-all data-[state=active]:border-primary data-[state=active]:text-foreground bg-transparent hover:text-foreground"
            >
              <div className="flex items-center gap-2">
                <TrendingDown className="size-4" />
                {t("overview.tabs.expenses")}
              </div>
            </TabsTrigger>
            <TabsTrigger 
              value={TransactionType.Income}
              className="relative rounded-none border-b-2 border-transparent px-0 py-2 text-sm font-bold text-muted-foreground transition-all data-[state=active]:border-primary data-[state=active]:text-foreground bg-transparent hover:text-foreground"
            >
              <div className="flex items-center gap-2">
                <TrendingUp className="size-4" />
                {t("overview.tabs.income")}
              </div>
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Content */}
        <TabsContent value={activeTab} className="mt-0 focus-visible:outline-none">
          <CategoryList 
            categories={categories}
            type={activeTab}
            isLoading={isLoading}
            isError={isError}
            onEdit={(id) => setEditingCategoryId(id)}
            onDelete={(id) => handleDelete(id)}
          />
        </TabsContent>
      </Tabs>

      {/* Edit Category Dialog */}
      <Dialog 
        open={!!editingCategoryId} 
        onOpenChange={(open) => !open && setEditingCategoryId(null)}
      >
        <DialogContent className="max-h-[90vh] gap-6 overflow-y-auto sm:max-w-106.25">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">
              {t("form.title.edit")}
            </DialogTitle>
          </DialogHeader>
          
          {editingCategoryId && (
            <UpdateCategoryForm 
              categoryId={editingCategoryId} 
              onSuccess={handleEditSuccess} 
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};