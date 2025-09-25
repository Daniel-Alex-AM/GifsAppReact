import React, { useEffect, useState, type KeyboardEvent } from 'react'

interface Props {
    placeholderText?: string;
    onQuery : (query: string) => void;

}

export const CustomSearchBar = ({ placeholderText='Buscar', onQuery }: Props) => {
    
    const [query, setQuary] = useState('');
    // se dispara cuando este componente es montado, cuando se renderiza
    useEffect(() => {
        //console.log('Hola desde el efecto');


        const timeoutId = setTimeout(() => {
            onQuery(query)
        },700);

        return () => {
            console.log('FUNCION DE LIMPIEZA') //se detona cuando el componente se va a volver a disparar, o desmontar
            clearTimeout(timeoutId);
        }
    }, [query,onQuery]) //dependencias que detonan el contenido del efecto

    const handleSearch = () => {
        onQuery(query); //onQuery es la funcion del padre que esta aqui para comunicarse con el

        setQuary('');
    }

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement> ) => {
        if (event.key === 'Enter') {
            console.log(event)
            handleSearch()
        }
    }

    return (
        <div className='search-container'>
            {/* <h3>{query}</h3> */}
            <input 
                value={query}
                onChange={(event) => setQuary(event.target.value)}
                type="text"
                placeholder={placeholderText}
                onKeyDown={handleKeyDown}
                />
            <button onClick={handleSearch}>Buscar</button>
        </div>
    )
}
