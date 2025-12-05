export const TaskStatus = {
  TODO: "todo",
  IN_PROGRESS: "in-progress",
  DONE: "done",
};

export function createTask({ id, title, description, status, createdAt }) {
  return { id, title, description, status, createdAt };
}
