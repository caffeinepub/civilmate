import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Formula {
    id: bigint;
    name: string;
    description: string;
    variablesJson: string;
    category: string;
    equation: string;
}
export interface Bookmark {
    toolId: bigint;
    toolName: string;
    toolType: string;
}
export interface backendInterface {
    addBookmark(bookmark: Bookmark): Promise<void>;
    getAllFormulas(): Promise<Array<Formula>>;
    getBookmarks(): Promise<Array<Bookmark>>;
    getFormulasByCategory(category: string): Promise<Array<Formula>>;
    removeBookmark(toolId: bigint): Promise<void>;
    searchFormulasByKeyword(keyword: string): Promise<Array<Formula>>;
}
