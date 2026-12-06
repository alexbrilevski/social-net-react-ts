import { Suspense, type ComponentType } from "react";
import Preloader from "../UI/Preloader/Preloader";

export function withSuspense<WCP>(Component: ComponentType<WCP>) {
  return (props: WCP) => {
    return (
      <Suspense fallback={<Preloader />}>
        <Component {...props} />
      </Suspense>
    );
  };
}
