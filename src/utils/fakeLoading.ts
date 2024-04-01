import { useQuery } from "@tanstack/react-query";

export function useFakeLoading(id?: string) {
  const { isLoading } = useQuery({
    queryKey: ["fakeLoading", id],
    queryFn: () =>
      new Promise((resolve) => setTimeout(() => resolve(true), 2000)),
  });
  return isLoading;
}
