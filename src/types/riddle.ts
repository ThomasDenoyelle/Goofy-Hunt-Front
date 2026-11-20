
import type { TreasureHunt } from "./hunt";

export type RiddleType = "textField" | "multipleChoice" | "qrCode";

export interface Riddle {
    id: number;
    question: string;
    penalityValue: number;
    address: string;
    city: string;
    postalCode: string;
    placeDescription: string;
    treasureHunt: TreasureHunt;
    type: RiddleType;
    placePhotoName: string | null;
}

export interface Choice {
    id: number;
    label: string;
}

export interface QcmRiddle extends Riddle {
    type: "multipleChoice";
    choices: Choice[];
}

export interface QrCodeRiddle extends Riddle {
    type: "qrCode";
}

export interface TextFieldRiddle extends Riddle {
    type: "textField";
}

export type AnyRiddle = QcmRiddle | QrCodeRiddle | TextFieldRiddle;

export interface RiddleAttempt {
    id: number;
    solvingTime?: number;
    isValid: boolean;
    answer: string;
    startedAt: string;
    finishedAt?: string;
    riddle: Riddle;
}

export interface RiddleAttemptResult {
    id: number;
    answer: string;
    isValid: boolean;
    solvingTime: number | null;
    startedAt: string;
    finishedAt: string | null;
}

export interface SubmitRiddleAttemptData {
    treasureHuntAttemptId: number;
    riddleId: number;
    answer: string;
    solvingTime: number;
}