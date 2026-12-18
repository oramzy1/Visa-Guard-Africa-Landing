import { AmountTable, Body, Bullet, NumberedStep, Section } from "@/components/legal/PolicyContent";
import {
  ShieldCheck,
  FileText,
  MessageSquareWarning,
  AlertTriangle,
  Banknote,
  Users,
} from "lucide-react";

export const legalPolicies = [
  {
    slug: "terms",
    label: "Terms & Conditions",
    icon: FileText,
    content: (
      <>
        <Section title="1. What Visa Guard Africa Is">
          <Body>
            Visa Guard Africa is operated by Visa Guard Africa Technologies Limited ("VGA"). VGA is
            NOT a travel agency, immigration consultant, recruitment agency, or visa processing
            company. We connect travellers with independent visa professionals and provide
            verification, milestone-based payment administration, and dispute resolution for the
            travel and visa services market.
          </Body>
          <Body>
            VGA does not itself provide visa processing or visa issuance services. VGA does not
            guarantee visa approval, visa issuance, immigration decisions, or the outcome of any
            application.
          </Body>
        </Section>
        <Section title="2. Traveller Responsibilities">
          <ul className="space-y-2">
            <Bullet>Provide accurate personal and document information</Bullet>
            <Bullet>Fund milestones only through the Visa Guard platform</Bullet>
            <Bullet>Report suspicious activity or fraudulent agents</Bullet>
          </ul>
        </Section>
        <Section title="3. Agent Responsibilities">
          <ul className="space-y-2">
            <Bullet>Complete Visa Guard's verification process before onboarding</Bullet>
            <Bullet>Create accurate milestones and deliver agreed work</Bullet>
            <Bullet>
              Remain responsible, as independent professionals, for delivering the agreed services
            </Bullet>
            <Bullet>Communicate and receive payment only through the platform</Bullet>
          </ul>
        </Section>
        <Section title="4. Platform Rules">
          <ul className="space-y-2">
            <Bullet>
              No off-platform payments or communication intended to bypass the platform's payment
              process
            </Bullet>
            <Bullet>No fraudulent documents or misrepresentation</Bullet>
            <Bullet>No harassment, spam, or abuse of other users</Bullet>
          </ul>
        </Section>
        <Section title="5. Fees, Milestones and Payments">
          <ul className="space-y-2">
            <Bullet>
              The traveller and the independent professional agree on the service scope,
              professional service fee, and milestones before payment begins.
            </Bullet>
            <Bullet>
              VGA's 7.5% platform commission is calculated on top of the agreed professional service
              fee. It is never deducted from the professional's fee, and it is allocated
              proportionally where the fee is divided into milestones.
            </Bullet>
            <Bullet>
              The traveller pays the total applicable milestone amount, including the corresponding
              platform commission.
            </Bullet>
            <Bullet>
              The corresponding payment is processed in accordance with the applicable milestone
              completion, verification, and approval procedures.
            </Bullet>
            <Bullet>
              Payments use the platform's integrated payment arrangement, including applicable
              Paystack split-payment and subaccount procedures (Milestone-Based Split Payments).
            </Bullet>
            <Bullet>
              The commission is not charged on embassy fees, government charges, tuition fees, or
              other third-party expenses.
            </Bullet>
          </ul>
          <Body>
            Example: where the professional's agreed service fee is ₦100,000, VGA's commission is
            ₦7,500 and the total payable by the traveller is ₦107,500. The professional remains
            entitled to the full ₦100,000.
          </Body>
        </Section>
        <Section title="6. Disputes, Refunds and Visa Refusals">
          <Body>
            Where a dispute is reported, VGA can suspend payment of the disputed amount while it
            investigates the evidence from both parties. Approved refunds are processed through the
            original payment route, subject to the payment provider's procedures.
          </Body>
          <Body>
            A visa refusal does not automatically entitle the traveller to a refund. Our Payment
            Protection Policy sets out the full dispute, refund, and visa refusal terms.
          </Body>
        </Section>
        <Section title="7. Verification Process">
          <Body>
            Agents undergo identity, credential, and background verification before receiving a
            verification badge. Visa Guard reserves the right to revoke a badge if standards are no
            longer met.
          </Body>
        </Section>
        <Section title="8. Trust Score">
          <Body>
            Every user maintains a Trust Score reflecting platform behaviour, completed milestones,
            disputes, and policy violations.
          </Body>
        </Section>
        <Section title="9. Account Suspension">
          <Body>
            Accounts may be suspended or permanently removed for fraud, fake documents, off-platform
            solicitation, harassment, or repeated policy violations.
          </Body>
        </Section>
        <Section title="10. AI Moderation">
          <Body>
            Visa Guard uses AI-assisted monitoring to detect fraud indicators and off-platform
            solicitation.
          </Body>
        </Section>
        <Section title="11. Acceptance of Terms">
          <Body>
            By creating an account or using the platform, you confirm that you have read,
            understood, and agreed to these Terms & Conditions, our Privacy Policy, and all related
            policies.
          </Body>
        </Section>
      </>
    ),
  },
  {
    slug: "privacy",
    label: "Privacy Policy",
    icon: ShieldCheck,
    content: (
      <>
        <Section title="1. Introduction">
          <Body>
            Visa Guard Africa is committed to protecting your personal data and handling it securely
            and transparently, in compliance with the Nigeria Data Protection Act (NDPA) and the
            requirements of the Nigeria Data Protection Commission (NDPC).
          </Body>
        </Section>
        <Section title="2. Data We Collect">
          <Body>Full name</Body>
          <Body>Email address</Body>
          <Body>Phone number</Body>
          <Body>Visa and supporting documents</Body>
        </Section>
        <Section title="3. Purpose of Data Collection">
          <ul className="space-y-2">
            <Bullet>Visa application support</Bullet>
            <Bullet>Agent verification and onboarding</Bullet>
            <Bullet>Payment processing and milestone-based payment administration</Bullet>
            <Bullet>Communication and support services</Bullet>
          </ul>
          <Body>
            Payment-related information may be processed through our integrated payment service
            providers to facilitate transactions, applicable platform commissions and
            milestone-based payment arrangements.
          </Body>
        </Section>
        <Section title="4. Consent">
          <ul className="space-y-2">
            <Bullet>You agree to the collection and processing of your personal data</Bullet>
            <Bullet>You confirm the information you provide is accurate</Bullet>
            <Bullet>You may withdraw consent at any time</Bullet>
          </ul>
        </Section>
        <Section title="5. Data Security">
          <ul className="space-y-2">
            <Bullet>All sensitive data is encrypted</Bullet>
            <Bullet>Secure connections (HTTPS) are used at all times</Bullet>
            <Bullet>Access is restricted to authorized personnel only</Bullet>
            <Bullet>All data access is logged for accountability</Bullet>
          </ul>
        </Section>
        <Section title="6. Your Rights">
          <ul className="space-y-2">
            <Bullet>Access your personal data</Bullet>
            <Bullet>Request correction of inaccurate data</Bullet>
            <Bullet>Request deletion of your data, where applicable</Bullet>
          </ul>
        </Section>
        <Section title="7. Data Retention">
          <ul className="space-y-2">
            <Bullet>Complete visa processes</Bullet>
            <Bullet>Maintain transaction records</Bullet>
            <Bullet>Comply with legal obligations</Bullet>
          </ul>
        </Section>
        <Section title="8. Cross-Border Data Use">
          <Body>
            If services expand beyond Nigeria, Visa Guard Africa will ensure personal data
            transferred across borders remains protected under applicable data protection laws.
          </Body>
        </Section>
        <Section title="9. Updates to This Policy">
          <Body>
            We may update this policy from time to time. Users will be notified of significant
            changes.
          </Body>
        </Section>
        <Section title="10. Contact & Support">
          <Body>
            Questions or requests regarding your data can be directed to our support team through
            the platform.
          </Body>
        </Section>
      </>
    ),
  },
  {
    slug: "payment-protection",
    label: "Payment Protection Policy",
    icon: Banknote,
    content: (
      <>
        <Section title="1. Milestone-Based Payment Administration">
          <Body>
            Visa Guard Africa facilitates Milestone-Based Split Payments between travellers and
            independent visa professionals through an integrated payment arrangement with Paystack,
            including split payments and subaccounts. Payments are processed in line with the agreed
            service milestones and the applicable completion, verification and approval procedures.
          </Body>
        </Section>
        <Section title="2. How a Milestone Payment Works">
          <div className="space-y-3">
            <NumberedStep index={1}>
              The traveller and the professional agree on the service scope and the professional
              service fee.
            </NumberedStep>
            <NumberedStep index={2}>
              The professional proposes the number of milestones based on the nature, complexity and
              expected duration of the service. This may be two, three, four or more.
            </NumberedStep>
            <NumberedStep index={3}>
              The traveller reviews and agrees to the proposed milestones before proceeding.
            </NumberedStep>
            <NumberedStep index={4}>
              The traveller pays the applicable milestone amount, including the corresponding 7.5%
              platform commission.
            </NumberedStep>
            <NumberedStep index={5}>
              The professional completes the work and provides supporting evidence.
            </NumberedStep>
            <NumberedStep index={6}>
              Once the milestone has been completed, verified and approved, the professional becomes
              eligible for payment and the corresponding payment is processed.
            </NumberedStep>
            <NumberedStep index={7}>
              The same process applies to each subsequent milestone.
            </NumberedStep>
          </div>
        </Section>
        <Section title="3. Platform Commission">
          <Body>
            VGA charges a 7.5% platform commission on eligible agreed professional service fees. It
            is added on top of the professional's fee, never deducted from it, and is accounted for
            separately. It is not charged on embassy fees, government charges, tuition fees or other
            third-party expenses.
          </Body>
          <AmountTable
            head={["Description", "Example A", "Example B"]}
            rows={[
              ["Professional's agreed service fee", "₦100,000", "₦200,000"],
              ["VGA's 7.5% platform commission", "₦7,500", "₦15,000"],
              ["Total payable by traveller", "₦107,500", "₦215,000"],
              ["Professional's entitlement", "₦100,000", "₦200,000"],
            ]}
          />
          <Body>
            Where the fee is divided into milestones, the commission is allocated proportionally. It
            is not charged again on the whole contract at each milestone. For example, a ₦100,000
            fee split into two milestones:
          </Body>
          <AmountTable
            head={["Description", "Milestone 1", "Milestone 2", "Total"]}
            rows={[
              ["Professional's milestone fee", "₦30,000", "₦70,000", "₦100,000"],
              ["VGA's 7.5% commission", "₦2,250", "₦5,250", "₦7,500"],
              ["Traveller's milestone payment", "₦32,250", "₦75,250", "₦107,500"],
            ]}
          />
        </Section>
        <Section title="4. Clients Trust Account and VGA Business Account">
          <ul className="space-y-2">
            <Bullet>
              The Clients Trust Account is designated for processing and administering client
              payments under the platform's agreed milestone-based payment and refund arrangements.
            </Bullet>
            <Bullet>
              The VGA business account is designated for receiving the company's platform commission
              and other legitimate company revenue.
            </Bullet>
            <Bullet>
              Client service funds and refundable client balances are accounted for separately from
              VGA's company earnings.
            </Bullet>
          </ul>
        </Section>
        <Section title="5. Disputes and Payment Suspension">
          <Body>
            Where a disagreement, suspected fraudulent document, false representation, broken
            promise or failure to deliver an agreed service is reported, VGA can suspend payment of
            the disputed amount while an investigation is conducted. The investigation considers the
            evidence from both the traveller and the professional.
          </Body>
          <Body>
            Completed, properly delivered and approved milestones are not automatically cancelled
            because another milestone is disputed. Where an investigation establishes that an
            uncompleted or unearned service amount should be refunded, the eligible amount is
            processed back to the traveller. The purpose is to protect both legitimate professionals
            and travellers fairly.
          </Body>
        </Section>
        <Section title="6. Refunds">
          <Body>
            Refunds are handled through a documented process. Where a refund is justified and
            approved following an investigation, it is processed through the original payment route
            used by the traveller, subject to the payment provider's procedures.
          </Body>
          <Body>
            The refund amount depends on the circumstances, completed milestones, unearned service
            amounts, the applicable agreement and the investigation findings.
          </Body>
        </Section>
        <Section title="7. Visa Refusals">
          <Body>
            A visa refusal by an embassy or relevant authority does not automatically mean that a
            professional has failed to deliver the agreed service, and it does not create an
            automatic right to a full refund. The professional remains entitled to the fees earned
            for milestones that were properly completed, verified and approved.
          </Body>
          <Body>
            Where there is evidence of forged documents, misrepresentation, false promises,
            misconduct or failure to deliver the agreed service, VGA will investigate and apply the
            appropriate contractual remedies. An uncompleted or unearned service amount is assessed
            under the agreed refund conditions.
          </Body>
        </Section>
        <Section title="8. Professional Payment Accounts">
          <Body>
            Professionals receive eligible payments only through the bank account registered and
            verified during their onboarding. They cannot change it independently. A professional
            who needs to change their bank details must submit a formal request explaining the
            reason, which VGA reviews and investigates before approving any change.
          </Body>
        </Section>
        <Section title="9. Transparency & Audit Trail">
          <ul className="space-y-2">
            <Bullet>Transaction and milestone reference</Bullet>
            <Bullet>Payment status, date and time</Bullet>
            <Bullet>Verification history and administrative approvals</Bullet>
            <Bullet>Refund and dispute history, where applicable</Bullet>
          </ul>
        </Section>
      </>
    ),
  },
  {
    slug: "off-platform-payment",
    label: "Off-Platform Payment Policy",
    icon: AlertTriangle,
    content: (
      <>
        <Section title="1. Risk of Off-Platform Payments">
          <Body>
            If a traveller or agent makes or receives payment outside the Visa Guard platform, such
            transactions are entirely at their own risk.
          </Body>
        </Section>
        <Section title="2. What Visa Guard Cannot Do">
          <ul className="space-y-2">
            <Bullet>Cannot protect off-platform funds</Bullet>
            <Bullet>Cannot investigate off-platform transactions</Bullet>
            <Bullet>Cannot refund off-platform payments</Bullet>
          </ul>
        </Section>
        <Section title="3. Waiver of Protection">
          <Body>
            Users who bypass the Visa Guard payment process automatically waive the protections
            offered by our Trust Infrastructure for that transaction.
          </Body>
        </Section>
        <Section title="4. Consequences of Bypassing the Payment Process">
          <ul className="space-y-2">
            <Bullet>Suspension of the account</Bullet>
            <Bullet>Permanent removal from the platform</Bullet>
            <Bullet>Removal of verification badge</Bullet>
            <Bullet>Reduction of Trust Score</Bullet>
            <Bullet>Possible reporting to relevant authorities where necessary</Bullet>
          </ul>
        </Section>
      </>
    ),
  },
  {
    slug: "off-platform-communication",
    label: "Off-Platform Communication Policy",
    icon: MessageSquareWarning,
    content: (
      <>
        <Section title="1. Why Communication Stays On-Platform">
          <ul className="space-y-2">
            <Bullet>AI-assisted scam monitoring</Bullet>
            <Bullet>Evidence preservation for disputes</Bullet>
            <Bullet>Faster dispute resolution</Bullet>
            <Bullet>Stronger security for both travellers and agents</Bullet>
          </ul>
        </Section>
        <Section title="2. Prohibited Solicitation">
          <Body>
            Agents and travellers must not encourage, request, or pressure each other to move
            communication or payments outside the Visa Guard platform for the purpose of bypassing
            our security and payment processes.
          </Body>
        </Section>
        <Section title="3. Consequences">
          <ul className="space-y-2">
            <Bullet>
              Loss of milestone-payment and dispute support for the affected transaction
            </Bullet>
            <Bullet>Trust Score penalties</Bullet>
            <Bullet>Account suspension for repeated or severe attempts</Bullet>
          </ul>
        </Section>
      </>
    ),
  },
  {
    slug: "community-guidelines",
    label: "Community Guidelines",
    icon: Users,
    content: (
      <>
        <Section title="1. Platform Behaviour">
          <Body>
            All users are expected to engage honestly, respectfully, and in good faith with
            travellers and agents on the platform.
          </Body>
        </Section>
        <Section title="2. Fraud Policy">
          <Body>
            Any attempt to misrepresent services, credentials, or outcomes will result in immediate
            review and possible suspension.
          </Body>
        </Section>
        <Section title="3. Fake Document Policy">
          <Body>
            Submitting falsified identity, credential, or visa documents is strictly prohibited and
            may be reported to relevant authorities.
          </Body>
        </Section>
        <Section title="4. Harassment Policy">
          <Body>
            Abusive, threatening, or discriminatory conduct toward other users is not tolerated.
          </Body>
        </Section>
        <Section title="5. Spam Policy">
          <Body>
            Unsolicited promotional messages, repeated off-topic content, or manipulation of reviews
            are prohibited.
          </Body>
        </Section>
        <Section title="6. Trust Score Violations">
          <Body>
            Confirmed violations of these guidelines reduce a user's Trust Score and may restrict
            platform access.
          </Body>
        </Section>
        <Section title="7. Suspension Rules">
          <ul className="space-y-2">
            <Bullet>First violation: warning and Trust Score reduction</Bullet>
            <Bullet>Repeated or severe violations: account suspension</Bullet>
            <Bullet>Fraud or fake documents: permanent removal</Bullet>
          </ul>
        </Section>
      </>
    ),
  },
];
