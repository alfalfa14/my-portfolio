// src/routes/+page.ts
import type { Poet } from '$lib/index';

// Asked AI: "How to handle API that returns data in { data: [...] } structure?"
// AI showed me to check if data.data exists and map from there
export async function load() {
    const url = 'https://ochre.uchicago.edu/digs30005-poetry-database';
    
    try {
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.data && Array.isArray(data.data)) {
            const poets: Poet[] = data.data.map((item: any) => ({
                name: item.name,
                poemCount: item.poemCount
            }));
            return { poets };
        }
        
        return { poets: [] };
        
    } catch (error) {
        console.error('Failed:', error);
        return { poets: [] };
    }
}