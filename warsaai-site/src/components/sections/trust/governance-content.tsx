/**
 * Body of the Governance page.
 * Rendered inside a `prose` article.
 */
const GovernanceContent = () => (
  <>
    <h3>1. Why governance comes before automation</h3>
    <p>
      An agent that can act on your systems without clear limits is a liability, not an upgrade. Before any workflow
      is automated, we define who owns it, what the agent is allowed to decide on its own, and what has to wait for
      a person. Governance isn't a document produced after the build — it's the structure the build runs inside.
    </p>

    <h3>2. The WarsaAi Governed AI Lifecycle™</h3>
    <p>
      Every automated action moves through the same six stages: a <strong>request</strong> is triggered, the agent
      reaches a <strong>decision</strong> within limits set in advance, anything above an agreed threshold waits for
      a human <strong>approval</strong>, the approved action runs as <strong>execution</strong> against your real
      systems, the full sequence is written to an <strong>audit</strong> trail, and the logs feed back into
      <strong> improvement</strong> — tightening rules and removing approvals that turned out to be unnecessary.
    </p>

    <h3>3. Permissions and approval thresholds</h3>
    <p>
      Each agent is scoped to the systems and actions it needs, nothing more. For anything with financial, legal, or
      client-facing consequences, we set an approval threshold with you up front — below it, the agent proceeds;
      above it, a named person signs off before anything executes.
    </p>

    <h3>4. Ownership and accountability</h3>
    <p>
      Every workflow has a named owner on your side, not just on ours. If an agent's behaviour needs to change — a
      rule tightened, a threshold moved — that owner can request it and see exactly why the original rule was set.
    </p>

    <h3>5. Review cadence</h3>
    <p>
      Governance isn't set once and forgotten. Audit logs are reviewed on a schedule agreed with each client, and
      findings are used to adjust permissions as the workflow matures — see our <a href="/implementation">Implementation</a>{" "}
      and <a href="/support">Support</a> pages for how that plays out after go-live.
    </p>
  </>
);

export default GovernanceContent;
