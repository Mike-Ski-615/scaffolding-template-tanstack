import { createAgent, registerTools } from "@ui-sdk/react/agent";

export const agent = createAgent({
  allow: (step) => !step.confirm || window.confirm(step.confirm),
});

Object.assign(window, { agent });

const unregister = registerTools(agent, {
  allow: () => true,
});

if (import.meta.hot) {
  import.meta.hot.dispose(unregister);
}
