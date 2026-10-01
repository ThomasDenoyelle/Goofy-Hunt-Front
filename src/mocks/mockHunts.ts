import type { TreasureHunt, TreasureHuntAttempt } from "../types/hunt";
import type { MultipleChoicesRiddle, QrCodeRiddle, RiddleAttempt, TextFieldRiddle } from "../types/riddle";
import type { Review } from "../types/review";
import type { Team } from "../types/team";
import type { User } from "../types/user";


const mockUser: User = {
    id: 1,
    firstname: "Anthony",
    lastname: "Lor",
    email: "anthony@example.com",
};


const mockTeam: Team = {
    id: 1,
    name: "Team GOOFY",
} as Team;


const mockReviews: Review[] = [
    {
        id: 1,
        rating: 5,
        comment: "Une chasse vraiment amusante ! Les énigmes sont bien pensées.",
        reviewer: mockUser,
    },
    {
        id: 2,
        rating: 4,
        comment: "Très sympa, surtout les énigmes avec les QR codes.",
        reviewer: mockUser,
    },
];



const riddle1: TextFieldRiddle = {
    id: 1,
    question: "Quel est le nom de la place située devant la cathédrale ?",
    penaltyValue: 30,
    address: "Place du Parvis",
    city: "Reims",
    postalCode: "51100",
    placeDescription:
        "Rendez-vous devant la cathédrale Notre-Dame de Reims.",
    treasureHunt: undefined as unknown as TreasureHunt,
    type: "TEXT_FIELD",
    answer: "Place du Parvis",
};

const riddle2: MultipleChoicesRiddle = {
    id: 2,
    question: "Quelle année correspond au début de la construction de la cathédrale ?",
    penaltyValue: 20,
    address: "Place du Cardinal Luçon",
    city: "Reims",
    postalCode: "51100",
    placeDescription:
        "Observez la façade de la cathédrale et trouvez l'information demandée.",
    treasureHunt: undefined as unknown as TreasureHunt,
    type: "MULTIPLE_CHOICES",
    choices: [
        {
            id: 1,
            label: "1211",
            isTrue: true,
        },
        {
            id: 2,
            label: "1350",
            isTrue: false,
        },
        {
            id: 3,
            label: "1450",
            isTrue: false,
        },
        {
            id: 4,
            label: "1100",
            isTrue: false,
        },
    ],
};

const riddle3: QrCodeRiddle = {
    id: 3,
    question: "Scannez le QR code présent sur le monument.",
    penaltyValue: 45,
    address: "Rue Rockefeller",
    city: "Reims",
    postalCode: "51100",
    placeDescription:
        "Cherchez le QR code installé à proximité du monument.",
    treasureHunt: undefined as unknown as TreasureHunt,
    type: "QR_CODE",
    qrCodeValue: "REIMS-HUNT-003",
};

const riddleAttempt1: RiddleAttempt = {
    id: 1,
    answer: "Place du Parvis",
    isValid: false,
    riddle: riddle1,
    startedAt: new Date("2026-09-28T14:08:00"),
};

// Tentative pour l'énigme 2
const riddleAttempt2: RiddleAttempt = {
    id: 2,
    answer: "1211",
    isValid: true,
    riddle: riddle2,
    startedAt: new Date("2026-09-28T14:14:00"),
    finishedAt: new Date("2026-09-28T14:15:00")
};



export const mockHunt: TreasureHunt = {
    id: 1,
    title: "À la découverte de Reims",
    description:
        "Parcourez le centre-ville de Reims et résolvez différentes énigmes pour terminer cette chasse au trésor.",
    createdBy: mockTeam,
    reviews: mockReviews,
    treasureHuntAttempts: [],
    riddles: [
        riddle1,
        riddle2,
        riddle3,
    ],
};


export const mockAttempts: TreasureHuntAttempt[] = [
    {
        id: 1,
        totalTime: 1240,
        startedAt: new Date("2026-09-28T14:00:00"),
        completedAt: new Date("2026-09-28T14:20:40"),
        status: "COMPLETED",
        treasureHunt: mockHunt,
    },
    {
        id: 2,
        totalTime: 430,
        startedAt: new Date("2026-09-30T16:00:00"),
        status: "IN_PROGRESS",
        treasureHunt: mockHunt,
        riddleAttempts: [riddleAttempt1, riddleAttempt2]

    },
];



mockHunt.treasureHuntAttempts = mockAttempts;

riddle1.treasureHunt = mockHunt;
riddle2.treasureHunt = mockHunt;
riddle3.treasureHunt = mockHunt;


export const mockTreasureHunts: TreasureHunt[] = [
    mockHunt,

    {
        id: 2,
        title: "Les secrets du centre-ville",
        description:
            "Découvrez les lieux emblématiques du centre-ville grâce à une série d'énigmes.",
        createdBy: mockTeam,
        reviews: [
            {
                id: 3,
                rating: 4,
                comment: "Une chasse agréable et accessible.",
                reviewer: mockUser,
            },
        ],
        treasureHuntAttempts: [],
        riddles: [
            riddle1,
            riddle2,
        ],
    },

    {
        id: 3,
        title: "Mystères autour de l'IUT",
        description:
            "Une chasse au trésor destinée aux étudiants, avec des énigmes autour du campus.",
        createdBy: mockTeam,
        reviews: [],
        treasureHuntAttempts: [],
        riddles: [riddle1],
    },
];