<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-loop-x402-qr-growth — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-loop-x402-qr-growth-v1`
- **Display Name**: x402 QR Payment Growth Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `x402QrGrowthToRepositoryAnchor` -> `gov.RepositoryAnchor`, `x402QrGrowthToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `MerchantPilot` (PK: `entityId`) — A qualified merchant enrolled in the x402 QR payment pilot program, representing a physical or digital storefront accepting Base USDC payments via QR code.
- `ObservationCycle` (PK: `entityId`) — A bounded observation run against the x402.nexus QR capabilities endpoint, recording status, body digest, timestamp, and uncertainty.
- `IssuanceCommand` (PK: `entityId`) — A stablecoin issuance command claimed by an authenticated terminal after settlement confirmation, binding the command to a validation digest.
- `SettlementRecord` (PK: `entityId`) — An on-chain or off-chain settlement event recorded by the Nexus when a customer approves Base USDC payment via QR.
- `TerminalDevice` (PK: `entityId`) — An authenticated physical terminal device that claims issuance commands and acknowledges durable receipts for QR payment fulfillment.
- `PrinterAdapter` (PK: `entityId`) — A hardware adapter gate that controls physical receipt printing capability, serving as a separate acceptance gate for merchant qualification.
