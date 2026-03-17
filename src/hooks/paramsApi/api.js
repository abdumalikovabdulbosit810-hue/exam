import { useSearchParams } from "react-router-dom";
const useSearchParamsHandler = () => {
    const [params, setParams] = useSearchParams();
    const getParam = (path) => params.get(path);
    const setParam = (param) => {
        setParams({
            ...param,
        });
    };
    return { getParam, setParam };
};
export { useSearchParamsHandler };
