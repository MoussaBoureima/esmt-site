import { useAtom, useAtomValue } from "jotai";
import { tablePageSize, userAtom } from "~/lib/atoms";

export const useGetTablePageSize = () => {
  const pageSize = useAtomValue(tablePageSize);

  return pageSize;
};

export const useTablePageSize = () => {
  const [pageSize, setPageSize] = useAtom(tablePageSize);

  return { pageSize, setPageSize };
};

export const useUser = () => {
  const user = useAtomValue(userAtom);

  return user;
};

export const useIsInvestigator = () => {
  const user = useUser();

  return user?.roleName === "ROLE_INVESTIGATOR";
};
