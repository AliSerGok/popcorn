import { useEffect } from "react";

export function useKey(key, action) {
  useEffect(
    function () {
      function callBack(e) {
        //if (document.activeElement === inputEl.current) return;
        if (e.code === key) {
          action();
        }
      }
      document.addEventListener("keydown", callBack);
      return () => document.addEventListener("keydown", callBack);
    },
    [key, action]
  );
}
