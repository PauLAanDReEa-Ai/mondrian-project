// Snapshots contain only frame, variation, colour and local clip settings. Serializing
// them keeps later edits isolated from the undo stack.
export function createHistory(initial) {
  const past = [];
  let current = JSON.stringify(initial);

  return {
    get canUndo() {
      return past.length > 0;
    },
    commit(next) {
      const serialized = JSON.stringify(next);
      if (current === serialized) return false;
      past.push(current);
      if (past.length > 15) past.shift();
      current = serialized;
      return true;
    },
    undo() {
      if (!past.length) return null;
      current = past.pop();
      return JSON.parse(current);
    },
  };
}
