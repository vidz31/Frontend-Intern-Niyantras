import { useEffect, useState } from "react";
import type { Dispatch, SetStateAction } from "react";

const useLocalStorage = <T,> (key: string, initialValue: T) : [T, Dispatch<SetStateAction<T>>] => {
    const [value, setValue] = useState<T>(()=>{
        try {
            const storedValue = localStorage.getItem(key);
            return storedValue !== null ? JSON.parse(storedValue) as T : initialValue;
        }
        catch {
            return initialValue;
        }
    });

    useEffect(()=>{
        localStorage.setItem(key,JSON.stringify(value));
    }, [key, value]);

    return [value, setValue];
}

export default useLocalStorage;