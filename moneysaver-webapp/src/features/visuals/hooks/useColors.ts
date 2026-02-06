import { useGetColors } from "@/api/generated/metadata/metadata";

export const useColors = () => {
  const query = useGetColors({
    query: {
      staleTime: Infinity,
    },
  });

  return {
    ...query,
    colors: query.data ?? [],
  };
};