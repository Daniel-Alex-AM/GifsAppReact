import { useRef, useState } from 'react'
import type { Gif } from '../interfaces/gif.interface';
import { mockGifs } from '../../mock-data/gifs.mock';
import { getGifsByQuery } from '../actions/get-gifs-by-query.action';

//const gifsCache: Record<string, Gif[]> = {}

export const useGifs = () => {
    // [lo que se muestra en pantalla, funcion par actualizar esa var] = estado inicial
    // const [prevTerms, setPrevTerms] = useState(['']);
    const [prevTerms, setPrevTerms] = useState<string[]>([]); //Estas piezas de State si se mantienen entre re-renderizaciones
    const [searchedGifs, setSearchedGifs] = useState<Gif[]>(mockGifs);

    const gifsCache = useRef<Record<string, Gif[]>>({});

    //cuando se renderiza un componente, cuando cambia de estado con funcion dispatcher como useState,
    // se ejecuta su codigo desde arriba a abajo (se reinician las variables)
    // const gifsCache: Record<string, Gif[]> = {}


    const handleTermClicked = async (term: string) => {
        
        if (gifsCache.current[term]) {
            setSearchedGifs(gifsCache.current[term])
            return; //Ya existe
        }

        console.log({ term });
        const gifs = await getGifsByQuery(term);
        setSearchedGifs(gifs);
    }

    const handleSearch = async (query: string) => {
        const _query = query.trim()
        // if (prevTerms.length < 8 && _query !== '') {
        //     const queryLower = _query.toLowerCase();
        //     if (!prevTerms.includes(queryLower)) {
        //         setPrevTerms([queryLower, ...prevTerms])
        //     }
        // }
        if (query.length === 0) return
        if (prevTerms.includes(_query)) return
        const currentTerms = prevTerms.slice(0, 6);
        currentTerms.unshift(_query);
        setPrevTerms(currentTerms);
        const gifs = await getGifsByQuery(query);

        setSearchedGifs(gifs);

        gifsCache.current[query] = gifs;

    }
    return {
        // valores
        prevTerms,
        searchedGifs,

        // metodos
        handleSearch,
        handleTermClicked,


    }
}
