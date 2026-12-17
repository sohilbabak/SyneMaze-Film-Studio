# ADR 0004: Separate the fixture demo from production persistence

Status: accepted

## Context

The product must be reviewable without paid provider keys or locally running infrastructure, while the engineering design must not imply that in-memory state is production persistence.

## Decision

The default web experience uses deterministic, resettable fixtures and signed local sessions. PostgreSQL, Redis/BullMQ, MinIO, and FFmpeg remain explicit production-shaped boundaries with schema, migration, configuration, and adapter contracts. UI labels and documentation identify fixture generation and simulated export states. No successful fixture state is presented as an external-provider result or encoded media file.

## Consequences

The complete UX can be demonstrated offline and tested reproducibly. Durable mutations, queue consumers, object storage, and real encoding must be integrated before production deployment. Tests at each boundary must prevent fixture implementations from being selected accidentally in production configuration.
