import { useGetIcons } from "@/api/generated/metadata/metadata";

export const useIcons = () => {
  const query = useGetIcons({
    query: {
      staleTime: Infinity, 
    },
  });

  return {
    ...query,
    icons: query.data ?? [],
  };
};