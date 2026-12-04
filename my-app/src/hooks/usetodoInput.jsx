import { useState, useEffect } from "react";

export function usetodoInput(chaveLocal = "todoInput", valorInicial = ""){

    const [valor, setValor] = useState(() => {;
        const salvo = localStorage.getItem(chaveLocal);
        return salvo ? salvo : valorInicial; 

    });

    useEffect(() => {
        localStorage.setItem(chaveLocal, valor)
    }, [valor, chaveLocal]);

    const onChange = (e) => {
        setValor(e.target.value);
    }

    const limpar = () => setValor("")
    return {
        valor,onChange,limpar
    }
}