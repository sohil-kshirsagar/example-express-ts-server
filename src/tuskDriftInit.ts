import { TuskDrift } from "@use-tusk/drift-node-sdk";

TuskDrift.initialize({
  env: process.env.NODE_ENV,
  logLevel: "debug",
});

export { TuskDrift };
