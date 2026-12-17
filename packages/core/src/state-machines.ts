export const generationStates = ["draft", "queued", "submitted", "running", "succeeded", "failed", "canceled"] as const;
export type GenerationState = (typeof generationStates)[number];

export const projectStates = ["draft", "planning", "storyboard", "production", "editing", "review", "exported", "archived"] as const;
export type ProjectState = (typeof projectStates)[number];

export const approvalStates = ["pending", "approved", "changes_requested", "rejected"] as const;
export type ApprovalState = (typeof approvalStates)[number];

const generationTransitions: Record<GenerationState, readonly GenerationState[]> = {
  draft: ["queued", "canceled"], queued: ["submitted", "canceled"], submitted: ["running", "failed", "canceled"],
  running: ["succeeded", "failed", "canceled"], succeeded: [], failed: ["queued"], canceled: [],
};
const projectTransitions: Record<ProjectState, readonly ProjectState[]> = {
  draft: ["planning", "archived"], planning: ["storyboard", "archived"], storyboard: ["production", "archived"],
  production: ["editing", "archived"], editing: ["review", "archived"], review: ["editing", "exported", "archived"],
  exported: ["editing", "archived"], archived: [],
};
const approvalTransitions: Record<ApprovalState, readonly ApprovalState[]> = {
  pending: ["approved", "changes_requested", "rejected"], approved: ["changes_requested"],
  changes_requested: ["pending", "approved", "rejected"], rejected: ["pending"],
};

export class IllegalTransitionError extends Error {}

export function transitionGeneration(from: GenerationState, to: GenerationState): GenerationState {
  if (!generationTransitions[from].includes(to)) throw new IllegalTransitionError(`Illegal generation transition: ${from} → ${to}`);
  return to;
}
export function transitionProject(from: ProjectState, to: ProjectState): ProjectState {
  if (!projectTransitions[from].includes(to)) throw new IllegalTransitionError(`Illegal project transition: ${from} → ${to}`);
  return to;
}
export function transitionApproval(from: ApprovalState, to: ApprovalState): ApprovalState {
  if (!approvalTransitions[from].includes(to)) throw new IllegalTransitionError(`Illegal approval transition: ${from} → ${to}`);
  return to;
}
