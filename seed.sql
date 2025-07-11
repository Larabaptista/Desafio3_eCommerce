import { createApi } from 'unsplash-js';
import nodeFetch from 'node-fetch';

// @ts-ignore
global.fetch = nodeFetch;

const api = createApi({
    accessKey: process.env.UNSPLASH_ACCESS_KEY as string,
});

const cache_promises: Record<string, Promise<any>> = {};
const cache_results: Record<string, any[]> = {};

export class ImageService {
    static async getUnsplashImage(query: string, width = 400, height = 400, index = 0): Promise<string> {
        try {
            if (cache_results[query] && cache_results[query].length > index) {
                return cache_results[query][index].urls.regular || cache_results[query][index].urls.small || '';
            }

            if (!cache_promises[query]) {
                console.log(`[O] Buscando imagens para: ${query}`);
                cache_promises[query] = api.search
                    .getPhotos({ 
                        query: query, 
                    })
                    .then(result => {
                        if (result?.response?.results) {
                            cache_results[query] = result.response.results;
                            return result.response.results;
                        }
                        throw new Error(`Nenhuma imagem encontrada para: ${query}`);
                    })
                    .catch(error => {
                        console.log(`[X] Erro ao buscar imagens para ${query}:`, error.message);
                        delete cache_promises[query];
                        return [];
                    });
            }

            const results = await cache_promises[query];

            if (results && results.length > index) {
                return results[index].urls.regular || results[index].urls.small || '';
            }

            console.log("Usando picsum por falta de index");
            return `https://picsum.photos/${width}/${height}?random=${query.replace(/\s+/g, '')}_${index}`;

        } catch (error) {
            console.log(`[X] Erro na função getUnsplashImage para ${query}:`, error);
            console.log("Usando picsum por erro do unsplash");
            return `https://picsum.photos/${width}/${height}?random=${query.replace(/\s+/g, '')}_${index}`;
        }
    }
}

-- Inserindo Categorias
INSERT INTO categories (name, "imageUrl") VALUES
('Living Room', 'https://images.unsplash.com/photo-1567016432779-094069958ea5'),
('Dining Room', 'https://images.unsplash.com/photo-1617806118233-18e1de247200'),
('Bedroom', 'https://images.unsplash.com/photo-1540518614846-7eded433c457');

-- Inserindo Produtos
INSERT INTO products (
    name, 
    description, 
    price, 
    "oldPrice", 
    "discountText", 
    "isNew", 
    images, 
    "categoryId"
) VALUES 
(
    'Modern Sofa', 
    'Comfortable modern sofa for your living room',
    1299.99,
    1499.99,
    '-15%',
    false,
    ARRAY['https://images.unsplash.com/photo-1555041469-a586c61ea9bc'],
    1
),
(
    'Dining Table Set',
    'Elegant dining table with 6 chairs',
    899.99,
    NULL,
    NULL,
    true,
    ARRAY['https://images.unsplash.com/photo-1617806118233-18e1de247200'],
    2
),
(
    'King Size Bed',
    'Luxurious king size bed with storage',
    1499.99,
    1999.99,
    '-25%',
    false,
    ARRAY['https://images.unsplash.com/photo-1505693416388-ac5ce068fe85'],
    3
),
(
    'Modern Armchair',
    'Comfortable armchair for your living room',
    499.99,
    NULL,
    NULL,
    true,
    ARRAY['https://images.unsplash.com/photo-1567538096630-e0c55bd6374c'],
    1
);