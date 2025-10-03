import { NextPage } from 'next';

const TermsPage: NextPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold">Terms and Conditions</h1>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Introduction</h2>
          <p>
            Welcome to our website. By accessing and using this website, you agree to comply with
            and be bound by the following terms and conditions of use, which together with our
            privacy policy govern our relationship with you in relation to this website.
          </p>
        </section>
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Intellectual Property Rights</h2>
          <p>
            All content on this website, including but not limited to text, graphics, logos, and
            images, is the property of our company and is protected by applicable copyright and
            trademark laws.
          </p>
        </section>
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Limitation of Liability</h2>
          <p>
            We shall not be liable for any direct, indirect, incidental, special, or consequential
            damages that result from the use of, or the inability to use, this website or the
            performance of the products purchased through the website.
          </p>
        </section>
      </main>
    </div>
  );
};

export default TermsPage;
