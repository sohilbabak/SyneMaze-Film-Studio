export type Role = "creator" | "reviewer" | "admin";
export type ProjectMember = { userId: string; role: "owner" | "reviewer" };
export type Actor = { id: string; role: Role };

export function canAccessProject(actor: Actor, ownerId: string, members: readonly ProjectMember[]): boolean {
  return actor.id === ownerId || members.some((member) => member.userId === actor.id);
}

export function canMutateProject(actor: Actor, ownerId: string): boolean {
  return actor.role === "creator" && actor.id === ownerId;
}

export function canReviewProject(actor: Actor, members: readonly ProjectMember[]): boolean {
  return actor.role === "reviewer" && members.some((member) => member.userId === actor.id && member.role === "reviewer");
}

export function assertProjectAccess(actor: Actor, ownerId: string, members: readonly ProjectMember[]): void {
  if (!canAccessProject(actor, ownerId, members)) throw new Error("PROJECT_ACCESS_DENIED");
}
