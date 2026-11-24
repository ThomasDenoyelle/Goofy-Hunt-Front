import {useMemo, useState} from "react";

interface useSearchQueryProps<Type> {
    objectList: Type[];
    getQuerySubject: (object: Type) => string;
}

export default function useSearchQuery<Type>({objectList, getQuerySubject}: useSearchQueryProps<Type>) {
    const [searchQuery, setSearchQuery] = useState("");

    const filteredListFromQuery = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        return objectList.filter((item: Type) => {
            return getQuerySubject(item).toLowerCase().includes(query);
        })
    },[getQuerySubject, objectList, searchQuery]);

    return {searchQuery, setSearchQuery, filteredListFromQuery}
}