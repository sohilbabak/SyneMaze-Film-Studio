# ADR 0001: TypeScript modular monolith

Status: Accepted

Use a TypeScript workspace with one web application, one worker entry point, and domain packages. This keeps deployment and local development understandable while preserving seams for providers, persistence, and media processing. The proposal's early microservice diagram is research context, not the product deployment plan.
