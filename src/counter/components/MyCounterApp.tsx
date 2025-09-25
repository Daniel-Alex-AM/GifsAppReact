import { useCounter } from '../hooks/useCounter'

export const MyCounterApp = () => {
    const { counter: contador, handleAdd, handleSubstract, handleReset } = useCounter(5);


    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h1>counter: {contador}</h1>

            <div style={{ display: 'flex', gap: 10 }}>
                <button onClick={handleAdd}>+1</button>
                <button onClick={handleSubstract}>-1</button>
                <button onClick={handleReset}>Reset</button>
            </div>
        </div>
    )
}
