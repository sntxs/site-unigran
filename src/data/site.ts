export type EventStatus = 'aberto' | 'encerrado' | 'em-breve'

export interface SiteEvent {
    id: number;
    title: string;
    date: string;
    category: string;
    summary: string;
    description: string;
    status: EventStatus;
}

export interface SiteInfo {
    institution: string;
    course: string;
    location: string;
    phone: string;
    email: string;
    address: string;
}

export interface SiteLinks {
    official: string;
    enrollment: string;
}

export interface NavItem {
    label: string;
    href: string;
}

export interface TrainingStep {
    id: number;
    title: string;
    description: string;
}

export interface CareeerArea {
    id: number;
    title: string;
    description: string;
}

export interface FaqItem {
    id: number;
    question: string;
    answer: string;
}

// Dados
export const siteInfo: SiteInfo = {
    institution: "Centro Universitario Unigran Capital",
    course: "Engenharia de Software",
    location: "Campo Grande, MS",
    phone: "",
    email: "",
    address: "Rua Abrão Júlio Rahe, 325 - Centro, Campo Grande - MS, 79010-010",
};

export const siteLinks: SiteLinks = {
    official: "https://www.unigran.br/campogrande",
    enrollment: "",
};

export const navItens: NavItem[] = [
    { label: "Início", href: "#inicio" },
    { label: "Início", href: "#inicio" },
    { label: "Início", href: "#inicio" },
    { label: "Início", href: "#inicio" },
    { label: "Início", href: "#inicio" },
    { label: "Início", href: "#inicio" },
];

export const trainingSteps: TrainingStep[] = [
    {
        id: 1,
        title: "",
        description: "",
    },
    { 
        id: 2,
        title: "",
        description: "",
    },
    {
        id: 3,
        title: "",
        description: "",
    },
];

export const events: SiteEvent[] = [];

export const careerAreas: CareeerArea[] = [
    { id: 1, title: "",
description: "",},
    { id: 2, title: "",
description: "",},
    { id: 3, title: "",
description: "",},
    { id: 4, title: "",
description: "",},
];

export const faqs: FaqItem[] = [
    {
        id: 1,
        question: "",
        answer: "",
    },
    {
        id: 2,
        question: "",
        answer: "",
    },
    {
        id: 3,
        question: "",
        answer: "",
    },
];
