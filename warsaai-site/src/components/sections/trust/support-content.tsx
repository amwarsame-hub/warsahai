/**
 * Body of the Support process page.
 * Rendered inside a `prose` article.
 */
const SupportContent = () => (
  <>
    <h3>1. Monitor: watching every run</h3>
    <p>
      Once an agent is live, every run is checked against what it should have produced. An exception raises an alert
      immediately, rather than being discovered when someone downstream notices the output is missing or wrong — the
      same standard we'd apply to a production trading system.
    </p>

    <h3>2. How issues get raised and resolved</h3>
    <p>
      Each client has a named point of contact and an agreed response time for issues, graded by impact — a stalled
      workflow is treated differently from a cosmetic formatting issue. Every issue and its resolution is logged
      against the workflow's audit trail.
    </p>

    <h3>3. Optimise: using the data</h3>
    <p>
      Audit logs and exception data are reviewed on a cadence agreed with you, and used to tighten rules, remove
      approvals that turned out to be unnecessary friction, and extend automation to the next process in line.
    </p>

    <h3>4. Changes after go-live</h3>
    <p>
      If your process changes — a new system, a new approval rule — the agent is updated through the same Govern
      step described on our <a href="/implementation">Implementation</a> page: nothing changes in production without
      being tested and signed off first.
    </p>

    <h3>5. What's included</h3>
    <p>
      Standard support covers monitoring, exception handling, and a scheduled review. Larger changes to scope — a
      new workflow, a new department — are scoped as a new engagement, starting again from <a href="/discovery">Discovery</a>.
    </p>
  </>
);

export default SupportContent;
