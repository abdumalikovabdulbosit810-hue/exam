import { useQuery } from "@tanstack/react-query";
import { useAxios } from "../useAxios";
export const useQueryHandler = ({ url, pathname, param }) => {
    const axios = useAxios();
    return useQuery({
        queryKey: [pathname],
        queryFn: () => axios({ url, param }),
    });
};
