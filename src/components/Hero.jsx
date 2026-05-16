function Hero() {
    return (
        <section className="text-center py-24 px-6">
            <h1 className="text-6xl font-bold mb-6 text-yellow-500">
                Premium Grooming Experience
            </h1>

            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                Experience luxury barber services with precision cuts,
                beard styling, facials and premium care.
            </p>

            <button className="mt-8 px-8 py-3 bg-yellow-500 text-black rounded-lg font-semibold hover:scale-105 transition">
                Book Appointment
            </button>
        </section>
    );
}

export default Hero;