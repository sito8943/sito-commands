import { useEffect } from "react";

import { useHotkeyContext } from "./HotkeyContext";

export const useHotkeyScope = <TScope extends string>(
  scope: TScope,
  active = true,
): void => {
  const { pushScope } = useHotkeyContext();

  useEffect(() => {
    if (!active) return;
    return pushScope(scope);
  }, [active, pushScope, scope]);
};
