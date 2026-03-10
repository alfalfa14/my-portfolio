export type Poet = {
    name: string;
    poemCount: number;
};

export type Poem = {
    title: string;
    lines: string[];
    lineCount: number;
    wordCount: number;
};

export type PoetDetail = {
    name: string;
    poems: Poem[];
};