// Workspace activity messages: project history, the review thread and the reviewer's decision.
export const activity = {
  eyebrow: "Audit and review",
  title: "Activity",
  body: "Edits, generation outcomes, review decisions and exports, kept in order.",

  historyTitle: "Project history",
  filter: "Show",
  filters: {
    all: "All events",
    review: "Review",
    generation: "Generation",
    edit: "Edits",
  },
  empty: "No events of this kind yet.",
  // The history's events, keyed in lib/demo-data.ts; names and shot codes are passed in.
  events: {
    timelineSaved: {
      label: (revision: number) => `Timeline revision ${revision} saved`,
      detail: (name: string, moved: string, before: string) =>
        `${name} reordered ${moved} before ${before}`,
    },
    variantApproved: {
      label: (letter: string) => `Variant ${letter} approved`,
      detail: (code: string) => `Shot ${code} · local motion fixture`,
    },
    generationFailed: {
      label: "Generation failed",
      detail: (code: string) =>
        `Shot ${code} · retry available · no external cost`,
    },
    changesRequested: {
      label: "Review changes requested",
      detail: (name: string, code: string) =>
        `${name} commented on Shot ${code}`,
    },
  },

  threadTitle: "Review thread",
  open: (count: number) => `${count} open`,
  openTarget: (code: string) => `Open Shot ${code} in Production`,
  you: "You",
  justNow: "Just now",
  commentMeta: (role: string, time: string) => `${role} · ${time}`,
  commentLabel: "Add a comment",
  commentPlaceholder: "Describe a specific, actionable production change…",
  post: "Post comment",
  posted: "Comment added to the thread on this page.",
  // Sections unmount on a tab change, so nothing added here outlives the page.
  pageOnly: "In the offline demo this stays only while this page is open.",

  decisionEyebrow: "REVIEW DECISION",
  decisionTitle: (code: string, title: string) => `Shot ${code} · ${title}`,
  decisionBody:
    "Choose a state only after reviewing the selected variant and its provenance.",
  approve: "Approve",
  requestChanges: "Request changes",
  reject: "Reject",
  decided: {
    approved: "Approved",
    changes: "Changes requested",
    rejected: "Rejected",
  },
  decisionResult: (decision: string) => `Your decision: ${decision}`,
  decisionSet: (decision: string) => `Decision set to ${decision}.`,
  changeDecision: "Change decision",
};
