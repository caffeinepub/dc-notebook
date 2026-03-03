import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Note {
    id: bigint;
    title: string;
    body: string;
    createdAt: bigint;
}
export interface backendInterface {
    addNote(title: string, body: string): Promise<void>;
    deleteNote(id: bigint): Promise<void>;
    getAllNotes(): Promise<Array<Note>>;
    updateNote(id: bigint, newTitle: string, newBody: string): Promise<void>;
}
