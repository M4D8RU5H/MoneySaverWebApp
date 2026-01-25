/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Represents a single error item within an MoneySaver.Contracts.Errors.ErrorResponse.
 */
export type ErrorItem = {
    /**
     * The unique error code identifying the type of error.
     */
    code?: string | null;
    /**
     * Human-readable description of the error.
     */
    description?: string | null;
    /**
     * The type of error (e.g., Validation, Conflict, Unauthorized).
     */
    type?: string | null;
    /**
     * Optional property name associated with the error (for validation errors).
     */
    propertyName?: string | null;
};

