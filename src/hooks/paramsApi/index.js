import { useSearchParams } from "react-router-dom";
const useSearchParamsHandler = () => {
    const [params, setParams] = useSearchParams();
    const getParam = (path) => params.get(path);
    const setParam = (newParams) => {
        const currentParams = Object.fromEntries(params.entries());
        setParams({
            ...currentParams,
            ...newParams,
        });
    };
    return { getParam, setParam };
};
export { useSearchParamsHandler };
