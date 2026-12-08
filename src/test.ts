import { fetchMotorcycles } from "./fetchData.ts";
import { renderMotorcycleCard} from "./renderMotorcycle.ts";



async function testFetch(): Promise<void> {
    try {
        const motorcycles = await fetchMotorcycles();
        console.log("Total Motorcycles:", motorcycles.length);
        console.log("First motorcycle:", motorcycles[0]);
        console.log("Data type:", motorcycles[0].created_at instanceof Date);

    } catch (error) {
        console.log("Failed to fetch motorcycles:", error);
    }
}

testFetch();
// Total motorcycles: 25
// First motorcycle: { ... }
// Date type: true


async function testRendering(): Promise<void> {
    try {
        const motorcycles = await fetchMotorcycles();

        const firstMotorcycle = motorcycles[0];

        const cardHtml = renderMotorcycleCard(firstMotorcycle);

        console.log("Generated HTML:");
        console.log(cardHtml);
        console.log("Contain motorcycle-card:", cardHtml.includes('class="motorcycle-card"'));

        console.log("Contains motorcycle image:", cardHtml.includes('class="motorcycle-card-image"'));

    } catch (error) {
        console.log("Rendering test failsd:", error);
    }
}

testRendering();
// Generated HTML:
// <article class="motorcycle-card">
//   ...
// </article>

// Contains motorcycle-card: true
// Contains motorcycle image: true

