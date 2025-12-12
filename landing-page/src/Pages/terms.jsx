import Header from '../Layout/header';
import Footer from '../Layout/footer';

const Terms = () => {
  return (
    <div className="w-full min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow pt-16 md:pt-20">
        <div className="w-full max-w-4xl mx-auto px-4 md:px-8 lg:px-16 py-12">
          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-serif">
              Terms of Service
            </h1>
            <p className="text-gray-600 mb-8">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>

            <div className="prose prose-lg max-w-none">
              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Agreement to Terms</h2>
                <p className="text-gray-700 mb-4">
                  By accessing or using the H.H. Zariarts website and services, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Use License</h2>
                <p className="text-gray-700 mb-4">
                  Permission is granted to temporarily access the materials on H.H. Zariarts' website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 ml-4">
                  <li>Modify or copy the materials</li>
                  <li>Use the materials for any commercial purpose or for any public display</li>
                  <li>Attempt to reverse engineer any software contained on the website</li>
                  <li>Remove any copyright or other proprietary notations from the materials</li>
                  <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Services and Bookings</h2>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Consultation and Fitting</h3>
                <p className="text-gray-700 mb-4">
                  All consultations and fittings must be scheduled in advance. We reserve the right to reschedule appointments due to unforeseen circumstances. Cancellations must be made at least 48 hours in advance to avoid cancellation fees.
                </p>

                <h3 className="text-xl font-semibold text-gray-800 mb-3 mt-6">Custom Orders</h3>
                <p className="text-gray-700 mb-4">
                  Custom orders require a deposit to begin work. The deposit amount and payment terms will be discussed during consultation. Final payment is due upon completion and before delivery.
                </p>

                <h3 className="text-xl font-semibold text-gray-800 mb-3 mt-6">Delivery and Shipping</h3>
                <p className="text-gray-700 mb-4">
                  Delivery times are estimates and may vary. We are not responsible for delays caused by shipping carriers or customs. Customers are responsible for providing accurate shipping addresses.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Returns and Refunds</h2>
                <p className="text-gray-700 mb-4">
                  Due to the custom nature of our products, all sales are final unless otherwise specified. Returns or exchanges may be considered on a case-by-case basis for non-custom items within 7 days of delivery, provided items are in original condition with tags attached.
                </p>
                <p className="text-gray-700 mb-4">
                  For custom orders, refunds are only available if work has not yet begun. Once production has started, no refunds will be issued, but we will work with you to address any concerns.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Intellectual Property</h2>
                <p className="text-gray-700 mb-4">
                  All content on this website, including but not limited to text, graphics, logos, images, and software, is the property of H.H. Zariarts and is protected by copyright, trademark, and other intellectual property laws.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">User Accounts</h2>
                <p className="text-gray-700 mb-4">
                  When you create an account with us, you must provide accurate and complete information. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Prohibited Uses</h2>
                <p className="text-gray-700 mb-4">
                  You agree not to use the website or services:
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 ml-4">
                  <li>In any way that violates any applicable law or regulation</li>
                  <li>To transmit any malicious code or viruses</li>
                  <li>To impersonate or attempt to impersonate the company or any employee</li>
                  <li>To engage in any automated use of the system</li>
                  <li>To interfere with or disrupt the website or servers</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Disclaimer</h2>
                <p className="text-gray-700 mb-4">
                  The materials on H.H. Zariarts' website are provided on an 'as is' basis. We make no warranties, expressed or implied, and hereby disclaim and negate all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Limitations of Liability</h2>
                <p className="text-gray-700 mb-4">
                  In no event shall H.H. Zariarts or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on our website, even if we or an authorized representative has been notified orally or in writing of the possibility of such damage.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Revisions and Errata</h2>
                <p className="text-gray-700 mb-4">
                  The materials appearing on our website could include technical, typographical, or photographic errors. We do not warrant that any of the materials on its website are accurate, complete, or current. We may make changes to the materials contained on its website at any time without notice.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Governing Law</h2>
                <p className="text-gray-700 mb-4">
                  These terms and conditions are governed by and construed in accordance with applicable laws. Any disputes relating to these terms shall be subject to the exclusive jurisdiction of the courts in the applicable jurisdiction.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Changes to Terms</h2>
                <p className="text-gray-700 mb-4">
                  We reserve the right to revise these Terms of Service at any time without notice. By using this website, you are agreeing to be bound by the then current version of these Terms of Service.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Information</h2>
                <p className="text-gray-700 mb-4">
                  If you have any questions about these Terms of Service, please contact us at:
                </p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-gray-700 mb-2"><strong>Email:</strong> mozzamalikhan29@gmail.com</p>
                  <p className="text-gray-700 mb-2"><strong>Phone:</strong> +91 8566830212, +91 6284 997 196</p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Terms;

