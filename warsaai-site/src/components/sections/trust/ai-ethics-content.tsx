/**
 * Body of the AI Ethics page.
 * Rendered inside a `prose` article.
 */
const AiEthicsContent = () => (
  <>
    <h3>1. A person stays accountable</h3>
    <p>
      An agent recommends, drafts, and executes within agreed limits — it does not carry accountability. Decisions
      with financial, legal, or client-facing consequences are designed to require a human sign-off, not because the
      technology can't act, but because accountability has to sit with a person who can be asked why.
    </p>

    <h3>2. No silent autonomy</h3>
    <p>
      We don't ship agents that quietly expand what they're allowed to do. Every permission an agent has is explicit,
      documented, and visible to its owner. If a workflow needs to do more, that's a deliberate change someone signs
      off on — not a default the agent drifted into.
    </p>

    <h3>3. Transparency about what an agent is doing</h3>
    <p>
      Anyone affected by an automated workflow should be able to find out, in plain language, what the agent did and
      why. That's the purpose of the audit trail described on our <a href="/governance">Governance</a> page — it
      exists for your team and your clients, not just for us.
    </p>

    <h3>4. Respecting the data you trust us with</h3>
    <p>
      Client data is used to run the workflows it was provided for — nothing else. It is not used to train shared or
      third-party models, and it is not retained beyond what's needed to deliver and support the agent. See our{" "}
      <a href="/data-handling">Data Handling</a> page for the specifics.
    </p>

    <h3>5. Fair outcomes, checked in practice</h3>
    <p>
      Where an agent's output affects how a customer or employee is treated — a routing decision, a flagged
      exception — we review a sample of real outputs with the client during rollout, not just at design time, to
      catch patterns a spec review would miss.
    </p>
  </>
);

export default AiEthicsContent;
