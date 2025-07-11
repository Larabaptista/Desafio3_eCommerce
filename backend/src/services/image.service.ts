import { createApi } from 'unsplash-js';
import nodeFetch from 'node-fetch';
import * as dotenv from 'dotenv';

// Carrega as variáveis de ambiente do arquivo .env
dotenv.config();

// @ts-ignore
global.fetch = nodeFetch;

// Verifica se a chave do Unsplash está configurada
if (!process.env.UNSPLASH_ACCESS_KEY) {
    console.error('\n[X] ERRO: UNSPLASH_ACCESS_KEY não está configurada!');
    console.error('[X] Certifique-se de:');
    console.error('    1. Ter um arquivo .env na pasta backend');
    console.error('    2. O arquivo .env deve conter: UNSPLASH_ACCESS_KEY=sua_chave_aqui');
    console.error('    3. A chave deve ser válida do Unsplash (https://unsplash.com/developers)\n');
} else {
    console.log('[✓] UNSPLASH_ACCESS_KEY encontrada:', process.env.UNSPLASH_ACCESS_KEY.substring(0, 5) + '...');
}

const api = createApi({
    accessKey: process.env.UNSPLASH_ACCESS_KEY || '',
});

const cache_promises: Record<string, Promise<any>> = {};
const cache_results: Record<string, any[]> = {};

export class ImageService {
    static async getUnsplashImage(query: string, width = 400, height = 400, index = 0): Promise<string> {
        try {
            if (!process.env.UNSPLASH_ACCESS_KEY) {
                throw new Error('UNSPLASH_ACCESS_KEY não configurada');
            }

            if (cache_results[query] && cache_results[query].length > index) {
                return cache_results[query][index].urls.regular || cache_results[query][index].urls.small || '';
            }

            if (!cache_promises[query]) {
                console.log(`[O] Buscando imagens para: ${query}`);
                cache_promises[query] = api.search
                    .getPhotos({ 
                        query: query,
                        perPage: 10 // Aumentando o número de resultados por busca
                    })
                    .then(result => {
                        if (result?.response?.results && result.response.results.length > 0) {
                            cache_results[query] = result.response.results;
                            return result.response.results;
                        }
                        throw new Error(`Nenhuma imagem encontrada para: ${query}`);
                    })
                    .catch(error => {
                        console.log(`[X] Erro ao buscar imagens para ${query}:`, error.message);
                        if (error.message.includes('Rate Limit')) {
                            console.log('[X] Limite de requisições atingido. Tente novamente mais tarde.');
                        }
                        delete cache_promises[query];
                        return [];
                    });
            }

            const results = await cache_promises[query];

            if (results && results.length > index) {
                return results[index].urls.regular || results[index].urls.small || '';
            }

            console.log("[X] Usando picsum como fallback (sem resultados suficientes do Unsplash)");
            return `https://picsum.photos/${width}/${height}?random=${query.replace(/\s+/g, '')}_${index}`;

        } catch (error) {
            console.log(`[X] Erro na função getUnsplashImage para ${query}:`, error.message);
            console.log("[X] Usando picsum como fallback (erro do Unsplash)");
            return `https://picsum.photos/${width}/${height}?random=${query.replace(/\s+/g, '')}_${index}`;
        }
    }
}