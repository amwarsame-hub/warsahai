/**
 * Body of the Data Handling page.
 * Rendered inside a `prose` article.
 */
const DataHandlingContent = () => (
  <>
    <h3>1. What data an agent touches</h3>
    <p>
      Each agent is scoped to the specific systems and data it needs for its workflow — a shared inbox, a finance
      system, a document store — and nothing beyond that. The scope is agreed with you before go-live and reflected
      in the permissions described on our <a href="/governance">Governance</a> page.
    </p>

    <h3>2. Encryption and storage</h3>
    <p>
      Data in transit is protected with TLS 1.3 or later; data at rest is encrypted with AES-256. Where a workflow
      requires a managed database or storage layer, we use established providers with their own independent security
      certifications rather than building bespoke infrastructure.
    </p>

    <h3>3. Third parties involved in a workflow</h3>
    <p>
      Depending on the agent, a workflow may call Microsoft 365, an AI model provider (such as Anthropic or OpenAI),
      or a managed database (such as Supabase). These are disclosed to you by name during scoping — nothing processes
      your data without you knowing which systems are involved.
    </p>

    <h3>4. Your data does not train shared models</h3>
    <p>
      Content processed on your behalf is not used to train third-party or shared models. It is used only to run the
      workflow it was provided for.
    </p>

    <h3>5. Retention and deletion</h3>
    <p>
      Data is retained only as long as the workflow needs it to function, plus the audit period agreed with you.
      On request, or at the end of an engagement, data within our control is deleted on an agreed schedule.
    </p>

    <h3>6. Your rights over your data</h3>
    <p>
      You can ask at any time what data a workflow has touched, request a copy of the audit trail for a given
      process, or ask for a workflow's access to be revoked. These requests are handled as part of standard{" "}
      <a href="/support">Support</a>.
    </p>
  </>
);

export default DataHandlingContent;
