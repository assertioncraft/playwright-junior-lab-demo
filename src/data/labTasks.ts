export interface LabTask {
  file: string;
  filter: string;
  route: string;
}

// Demo edition: only the labs of the demo days.
export const LAB_TASKS: Record<string, LabTask> = {
  "challenge-jr-locators": {
    "file": "01-first-locator-refactor.spec.ts",
    "filter": "01-first-locator-refactor",
    "route": "/shop-jr"
  }
};
