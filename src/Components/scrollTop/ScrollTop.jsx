//this component use in layout component where if navigate between component, the action will execute
import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollTop() {
  const { pathname } = useLocation(); // get path name from hook useLocation() when get into any page to use it in useEffect 'update' when changing path name, then what the browser will do, where i don't use window.location due to the browser will not feel about change and will not redering

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]); // useEffect when update 'pathname changed' if changed will execute the action in the scope

  return null;
}
