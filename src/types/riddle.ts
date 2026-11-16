import type { TreasureHunt } from "./hunt";

export type RiddleType = "testField" | "multipleChoice" | "qrCode";

export interface Riddle {
    id: number;
    question: string;
    penaltyValue: number;
    address: string;
    city: string;
    postalCode: string;
    placeDescription: string;
    treasureHunt: TreasureHunt
    type: RiddleType;
}

export interface Choice {
    id: number;
    label: string;
    isTrue: boolean;
}

export interface QcmRiddle extends Riddle {
    type: "multipleChoice";
    choices: Choice[];
}

export interface QrCodeRiddle extends Riddle {
    type: "qrCode";
    qrCodeValue: string;
}

export interface TextFieldRiddle extends Riddle {
    type: "testField";
    answer: string;
}


export type AnyRiddle = QcmRiddle | QrCodeRiddle | TextFieldRiddle;

export interface RiddleAttempt {
    id: number;
    solvingTime?: number;
    isValid: boolean;
    answer: string;
    startedAt: Date;
    finishedAt?: Date;
    riddle: Riddle;
}