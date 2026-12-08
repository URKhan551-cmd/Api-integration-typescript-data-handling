import type { Category, Motorcycle } from "./types/handle.ts";

type MotorcycleApiRecord = Omit<Motorcycle, "created_at"> & {
    created_at: string;
}; 

export async function fetchMotorcycles(): Promise<Motorcycle[]> {
     const url = "example.com";

     const response = await fetch(url);

     if(!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
     }

     const data : unknown = await response.json();

     if(!Array.isArray(data)){
        throw new Error("Inavlid API response : expected an array");
     }

     const records = data as MotorcycleApiRecord[];

     const motorcycles: Motorcycle[] = records.map(record => {
        const createdAt = new Date(record.created_at);

        if(Number.isNaN(createdAt.getTime())){
            throw new Error(`Invalid creation date for motorcycle: ${record.id}`);
        }

        return {
            ...record,
            created_at: createdAt
        };
     });

     return motorcycles;
}