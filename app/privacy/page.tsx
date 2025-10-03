import { NextPage } from 'next';

const PrivacyPage: NextPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold">Privacy Policy</h1>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Information We Collect</h2>
          <p>
            We may collect personal information that you provide to us, such as your name, email
            address, and phone number, when you register for an account, subscribe to our
            newsletter, or contact us for support.
          </p>
        </section>
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">How We Use Your Information</h2>
          <p>
            We use the information we collect to provide, maintain, and improve our services, to
            communicate with you, and to protect our company and our users. We may also use your
            information to send you promotional communications.
          </p>
        </section>
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Sharing Your Information</h2>
          <p>
            We do not share your personal information with third parties except as necessary to
            provide our services, comply with the law, or protect our rights.
          </p>
        </section>
      </main>
    </div>
  );
};

export default PrivacyPage;
