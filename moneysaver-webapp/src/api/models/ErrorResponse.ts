/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ErrorItem } from './ErrorItem';
/**
 * Standardized error response returned by the API for validation or business logic failures.
 */
export type ErrorResponse = {
    /**
     * The HTTP status code of the error response.
     */
    status?: number;
    /**
     * Short title describing the error.
     */
    title?: string | null;
    /**
     * Detailed description of the primary error.
     */
    detail?: string | null;
    /**
     * A collection of all individual errors included in this response.
     * Each item provides a code, description, type, and optional property name.
     */
    errors?: Array<ErrorItem> | null;
};

