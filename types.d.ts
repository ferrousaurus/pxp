import { getRouter } from "./src/router";

declare module "*.module.css" {
  const classes: { [key: string]: string };
  export default classes;
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter()>;
  }
}
