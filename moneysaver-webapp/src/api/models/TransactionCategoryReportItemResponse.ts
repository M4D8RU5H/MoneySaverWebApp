/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Represents a single aggregated report item for transactions grouped by category.
 */
export type TransactionCategoryReportItemResponse = {
    /**
     * The unique identifier of the transaction category.
     */
    categoryId?: string | null;
    /**
     * The display name of the transaction category.
     */
    categoryName?: string | null;
    /**
     * The total monetary amount of all transactions assigned to this category
     * within the report scope.
     */
    amount?: number;
    /**
     * The percentage share of this category relative to the total amount
     * of all categories in the report.
     */
    percentage?: number;
    /**
     * The URL or identifier of the icon associated with this category,
     * intended for UI representation.
     */
    iconUrl?: string | null;
    /**
     * The hexadecimal color code used to visually represent the category in charts and reports.
     */
    colorHex?: string | null;
};

