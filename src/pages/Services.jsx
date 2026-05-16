import ServiceCard from "../components/ServiceCard";

function Services() {
    return (
        <div className="p-10">
            <h2 className="text-4xl font-bold text-yellow-500 mb-10 text-center">
                Our Services
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
                <ServiceCard title="Classic Haircut" price="₹499" />
                <ServiceCard title="Premium Beard Styling" price="₹299" />
                <ServiceCard title="Luxury Facial" price="₹799" />
                <ServiceCard title="Hair Spa Therapy" price="₹999" />
            </div>
        </div>
    );
}

export default Services;