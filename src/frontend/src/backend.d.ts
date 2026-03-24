import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Plant {
    floweringDays: bigint;
    vegetativeDays: bigint;
    fertilizerVeg: bigint;
    lightHoursFlower: bigint;
    tempMax: bigint;
    tempMin: bigint;
    difficulty: string;
    name: string;
    tips: Array<string>;
    description: string;
    fertilizerFlower: bigint;
    lightHoursVeg: bigint;
    humidityMax: bigint;
    humidityMin: bigint;
}
export interface Project {
    id: bigint;
    currentPhase: string;
    plantName: string;
    owner: Principal;
    name: string;
    notes: string;
    startDate: bigint;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createProject(projectInput: Project): Promise<bigint>;
    deleteProject(id: bigint): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getOwnProjects(): Promise<Array<Project>>;
    getProject(id: bigint): Promise<Project | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    searchPlants(searchTerm: string): Promise<Array<Plant>>;
    updateProject(project: Project): Promise<void>;
}
