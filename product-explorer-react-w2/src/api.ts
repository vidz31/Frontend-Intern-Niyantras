// Generic fetch function to make API requests.

export const fetchAPI = async <T> ( url: string): Promise<T> => {
    const response = await fetch(url);
    if( !response.ok){
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: T = await response.json();

    return data;
}