import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-6">
            <p className="text-muted-foreground text-lg">Last updated: {new Date().toLocaleDateString()}</p>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold">1. Acceptance of Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                By accessing and using Pick Tech&apos;s website and services, you accept and agree to be bound by these
                Terms of Service. If you do not agree to these terms, please do not use our services.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold">2. Services Description</h2>
              <p className="text-muted-foreground leading-relaxed">
                Pick Tech provides software development services including web development, mobile application
                development, desktop software development, and related consulting services. The specific scope of work
                for each project will be defined in individual service agreements.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold">3. Client Responsibilities</h2>
              <p className="text-muted-foreground leading-relaxed">As a client, you agree to:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Provide accurate and complete information required for the project</li>
                <li>Respond to communications and requests in a timely manner</li>
                <li>Pay for services as agreed in the service agreement</li>
                <li>Obtain necessary permissions for any content or materials provided</li>
                <li>Comply with all applicable laws and regulations</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold">4. Intellectual Property</h2>
              <p className="text-muted-foreground leading-relaxed">
                Upon full payment, clients receive ownership of the custom code developed specifically for their
                project. Pick Tech retains the right to use general techniques, tools, and reusable components in future
                projects. Pre-existing intellectual property remains with its original owner.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold">5. Payment Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                Payment terms will be specified in individual service agreements. Generally, projects require an initial
                deposit before work begins, with remaining payments due at specified milestones or upon completion. Late
                payments may result in project suspension.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold">6. Confidentiality</h2>
              <p className="text-muted-foreground leading-relaxed">
                Both parties agree to keep confidential any proprietary or sensitive information shared during the
                course of the project. This obligation survives the termination of the business relationship.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold">7. Limitation of Liability</h2>
              <p className="text-muted-foreground leading-relaxed">
                Pick Tech shall not be liable for any indirect, incidental, special, consequential, or punitive damages
                resulting from your use of our services. Our total liability shall not exceed the amount paid for the
                specific service giving rise to the claim.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold">8. Warranty</h2>
              <p className="text-muted-foreground leading-relaxed">
                Pick Tech warrants that services will be performed in a professional manner consistent with industry
                standards. We provide a warranty period (as specified in individual agreements) during which we will fix
                bugs at no additional cost. This warranty does not cover issues arising from client modifications or
                third-party integrations.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold">9. Termination</h2>
              <p className="text-muted-foreground leading-relaxed">
                Either party may terminate the service agreement with written notice. Upon termination, the client is
                responsible for payment for all work completed up to the termination date. Pick Tech will provide all
                deliverables completed to that point.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold">10. Changes to Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                We reserve the right to modify these Terms of Service at any time. Changes will be effective immediately
                upon posting to the website. Your continued use of our services constitutes acceptance of the modified
                terms.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold">11. Contact Information</h2>
              <p className="text-muted-foreground leading-relaxed">
                For questions about these Terms of Service, please contact us at:
              </p>
              <p className="text-muted-foreground">
                Email: legal@picktech.com
                <br />
                Address: 123 Tech Street, Silicon Valley, CA 94025
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
