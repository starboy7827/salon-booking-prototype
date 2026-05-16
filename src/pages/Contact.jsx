function Contact() {
    return (
        <div className="max-w-3xl mx-auto p-10">
            <h2 className="text-4xl font-bold text-yellow-500 mb-8 text-center">
                Contact Us
            </h2>

            <form
                action="https://formspree.io/f/xpqbvkrq"
                method="POST"
                className="space-y-6 bg-zinc-900 p-8 rounded-xl border border-yellow-600"
            >
                <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    className="w-full p-3 rounded bg-black border border-gray-700"
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    className="w-full p-3 rounded bg-black border border-gray-700"
                    required
                />

                <textarea
                    name="message"
                    placeholder="Write your message..."
                    rows="5"
                    className="w-full p-3 rounded bg-black border border-gray-700"
                    required
                />

                <button
                    type="submit"
                    className="w-full bg-yellow-500 text-black py-3 rounded-lg font-bold hover:scale-105 transition"
                >
                    Send Message
                </button>
            </form>
        </div>
    );
}

export default Contact;