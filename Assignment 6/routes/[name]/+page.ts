// src/routes/[name]/+page.ts
import type { PoetDetail, Poem } from '$lib/index';

// Asked AI: "How to get the dynamic route parameter in SvelteKit load function?"
// AI told me to use { params } and type it as { params: { name: string } }
export async function load({ params }: { params: { name: string } }) {
    const poetName = params.name;
    const url = `https://ochre.uchicago.edu/digs30005-poetry-database/poet/${encodeURIComponent(poetName)}`;
    
    try {
        const response = await fetch(url);
        const data = await response.json();
        
        console.log('Poet detail:', data);
        
        // Asked AI: "The API returns poems array, how do I map it to my Poem type?"
        // AI showed me to use .map() and match the properties
        const poems: Poem[] = data.poems.map((poem: any) => ({
            title: poem.title,
            lines: poem.lines,
            lineCount: poem.lineCount,
            wordCount: poem.wordCount
        }));
        
        const poetDetail: PoetDetail = {
            name: data.name || poetName,
            poems: poems
        };
        
        return {
            poet: poetDetail
        };
        
    } catch (error) {
        console.error('Failed to load poet:', error);
        return {
            poet: { name: poetName, poems: [] }
        };
    }
}