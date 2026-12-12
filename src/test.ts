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


async function testRendering2(): Promise<void> {
    try {
        // Step 1: Fetch motorcycle data
        const motorcycles = await fetchMotorcycles();

        console.log("Total motorcycles:", motorcycles.length);

        // Step 2: Select one motorcycle
        const firstMotorcycle = motorcycles[0];

        // Step 3: Convert motorcycle object into HTML
        const cardHtml = renderMotorcycleCard(firstMotorcycle);

        // Step 4: Inspect the generated HTML
        console.log("\nGenerated HTML:");
        console.log(cardHtml);

        // Step 5: Check required HTML classes
        console.log("\nTest results:");

        console.log(
            "Outer card:",
            cardHtml.includes('class="motorcycle-card"')
        );

        console.log(
            "Motorcycle image:",
            cardHtml.includes('class="motorcycle-card-image"')
        );

        console.log(
            "Motorcycle title:",
            cardHtml.includes('class="motorcycle-card-title"')
        );

        console.log(
            "Motorcycle price:",
            cardHtml.includes('class="motorcycle-card-price"')
        );

    } catch (error) {
        console.error("Rendering test failed:", error);
    }
}

testRendering2();

// Open your terminal in the project root directory and run:
npx tsx src/test.ts

// If tsx isn't installed, install it as a development dependency:
npm install -D tsx

// Then run the command again:
npx tsx src/test.ts

// The execution flow is:

// fetchMotorcycles()

// Gets motorcycle data from the API

// motorcycles\(0\)

// Selects the first motorcycle object

// renderMotorcycleCard()

// Converts that object into an HTML string

// Generated HTML + checks

// Verifies that the required classes exist

// Important distinction: This test checks whether your function generates the expected HTML string. 
// It does not yet display the motorcycle card in the browser. We'll handle actual DOM rendering in the next phase.
