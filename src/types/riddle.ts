import type { TreasureHunt } from "./hunt";

export type RiddleType = "TEXT_FIELD" | "MULTIPLE_CHOICES" | "QR_CODE";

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

export interface MultipleChoicesRiddle extends Riddle {
    type: "MULTIPLE_CHOICES";
    choices: Choice[];
}

export interface QrCodeRiddle extends Riddle {
    type: "QR_CODE";
    qrCodeValue: string;
}

export interface TextFieldRiddle extends Riddle {
    type: "TEXT_FIELD";
    answer: string;
}


export type AnyRiddle = MultipleChoicesRiddle | QrCodeRiddle | TextFieldRiddle;

export interface RiddleAttempt {
    id: number;
    solvingTime?: number;
    isValid: boolean;
    answer: string;
    startedAt: Date;
    finishedAt?: Date;
    riddle: Riddle;
}