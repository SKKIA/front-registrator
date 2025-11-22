import {useCallback, useEffect, useState} from "react";
import {objectsStore} from "@/stores";
import {useAsyncMemo} from "@/helpers/hooks/useAsyncMemo";

type IUseObject = () => [boolean, boolean, string[]];

const useObjects: IUseObject = () => {
  const [toLoginPage, setToLoginPage] = useState(false);
  const [objectIds, setObjectIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const loadObjects = useCallback(async () => {
    const res = await objectsStore.loadObjects();
    if (res === "Not authenticated") {
      return {objectIds: [], toLoginPage: true};
    } else {
      const ids = objectsStore.objects.map((t) => t.id);
      return {objectIds: ids, toLoginPage: false};
    }
  }, []);

  const result = useAsyncMemo(loadObjects, []);

  useEffect(() => {
    if (result) {
      setToLoginPage(result.toLoginPage);
      setObjectIds(result.objectIds);
      setLoading(false);
    }
  }, [result]);

  return [loading, toLoginPage, objectIds];
};

export default useObjects;