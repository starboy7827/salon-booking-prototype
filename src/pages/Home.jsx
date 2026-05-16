import Hero from "../components/Hero";
import ServiceCard from "../components/ServiceCard";
import Footer from "../components/Footer";

function Home() {
    return (
        <div>
            <Hero />

            <section className="px-10 py-16">
                <h2 className="text-4xl font-bold text-yellow-500 mb-10 text-center">
                    Featured Services
                </h2>

                <div className="grid md:grid-cols-4 gap-6">
                    <ServiceCard title="Haircut" price="₹499" />
                    <ServiceCard title="Beard Trim" price="₹299" />
                    <ServiceCard title="Facial" price="₹799" />
                    <ServiceCard title="Hair Spa" price="₹999" />
                </div>
            </section>

            <section className="px-10 py-16 text-center">
                <h2 className="text-4xl font-bold text-yellow-500 mb-8">
                    Testimonials
                </h2>

                <p className="text-gray-300 italic max-w-3xl mx-auto">
                    “Amazing ambience, premium service and sharp styling.
                    Highly recommended for modern gentlemen.”
                </p>
            </section>

            <Footer />
        </div>
    );
}

export default Home;