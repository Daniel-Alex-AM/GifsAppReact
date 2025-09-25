import React, { useState, useEffect } from 'react'
import { mockGifs } from './mock-data/gifs.mock'
import { CustomHeader } from './shared/components/CustomHeader'
import { CustomSearchBar } from './shared/components/CustomSearchBar'
import { PreviousSearches } from './gifs/components/PreviousSearches'
import { GifList } from './gifs/components/GifList'
import { getGifsByQuery } from './gifs/actions/get-gifs-by-query.action'
import type { Gif } from './gifs/interfaces/gif.interface'



export const GifsApp = () => {
    // [lo que se muestra en pantalla, funcion par actualizar esa var] = estado inicial
    // const [prevTerms, setPrevTerms] = useState(['']);
    const [prevTerms, setPrevTerms] = useState<string[]>([]);
    const [searchedGifs, setSearchedGifs] = useState<Gif[]>(mockGifs);

    const handleTermClicked = (term: string) => {
        console.log({ term })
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
    }

    return (
        <>
            <CustomHeader title='Buscador de Gifs' description='Descubre y comparte el Gif perfecto' />

            <CustomSearchBar placeholderText='Buscar gifs' onQuery={handleSearch} />

            {/* <PreviousSearches searches={prevTerms} onLabelClicked={handleTermClicked} /> */}
            <PreviousSearches searches={prevTerms} onLabelClicked={(term: string) => handleTermClicked(term)} />

            {/* Gifs */}
            {/* <GifList gifs={mockGifs} /> */}

            <GifList gifs={searchedGifs} />

        </>
    )
}
