import { useQuery } from "@tanstack/react-query";
import api from "../services/api";
import { useState } from "react";

const useProduct = () => {
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(5);
    
    const { data, isLoading } = useQuery({
        queryKey: ["products", page, limit],
        queryFn: async () => {
            const res = await api.get("/products",{params:{page, limit}});
            return res.data;
        }
    })
    return {
        data,
        isLoading,
        page,
        limit,
        setPage,
        setLimit,
    };
}

export default useProduct;