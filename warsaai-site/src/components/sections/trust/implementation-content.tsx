/**
 * Body of the Implementation process page.
 * Rendered inside a `prose` article.
 */
const ImplementationContent = () => (
  <>
    <h3>1. Automate: building against the real workflow</h3>
    <p>
      The agent is built against the process map produced during <a href="/discovery">Discovery</a>, connecting the
      actual tools your team uses — Outlook, your CRM, ServiceNow, SharePoint, or whatever the workflow runs on —
      rather than asking you to change how you work to fit the agent.
    </p>

    <h3>2. Govern: permissions before go-live</h3>
    <p>
      Access scope, approval thresholds, and audit logging are set up and tested before the agent ever touches a
      real case. This is the point where the <a href="/governance">Governance</a> framework stops being a document
      and becomes the actual limits the agent runs inside.
    </p>

    <h3>3. Testing against real cases</h3>
    <p>
      Before go-live, the agent runs against a set of real (or recent, anonymised) cases so you can see exactly what
      it would have done, side by side with what actually happened. Anything surprising gets fixed before the agent
      touches a live case, not after.
    </p>

    <h3>4. Phased rollout</h3>
    <p>
      Most workflows go live in a limited scope first — one team, one category of request — before being extended.
      This keeps the first exceptions small and reviewable, rather than discovering an edge case at full volume.
    </p>

    <h3>5. Sign-off</h3>
    <p>
      Go-live happens once your named process owner has reviewed the test results and signed off on the scope and
      thresholds. From that point, the workflow moves into ongoing <a href="/support">Support</a>.
    </p>
  </>
);

export default ImplementationContent;
