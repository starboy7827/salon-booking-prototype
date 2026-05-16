import { useEffect, useState } from "react";
import SlotPicker from "../components/SlotPicker";
import { supabase } from "../lib/supabase";
import emailjs from "@emailjs/browser";

function Booking() {
    const [slots, setSlots] = useState([]);
    const [selectedSlot, setSelectedSlot] = useState(null);

    const [formData, setFormData] = useState({
        customer_name: "",
        email: "",
        phone: "",
        service: "",
        barber: "",
        booking_date: "",
    });

    useEffect(() => {
        fetchSlots();
    }, []);

    async function fetchSlots() {
        const { data, error } = await supabase
            .from("slots")
            .select("*")
            .eq("available", true);

        if (!error) {
            setSlots(data);
        }
    }

    async function handleSubmit(e) {
        e.preventDefault();

        if (!selectedSlot) {
            alert("Please select a slot");
            return;
        }

        const { error } = await supabase.from("appointments").insert([
            {
                ...formData,
                slot: selectedSlot.slot_time,
            },
        ]);

        if (!error) {
            // 1. mark slot unavailable
            await supabase
                .from("slots")
                .update({ available: false })
                .eq("id", selectedSlot.id);

            // 2. OWNER notification email
            await emailjs.send(
                "service_6a4rvzg",
                "template_fh8p59l",
                {
                    customer_name: formData.customer_name,
                    email: formData.email,
                    phone: formData.phone,
                    service: formData.service,
                    barber: formData.barber,
                    booking_date: formData.booking_date,
                    slot: selectedSlot.slot_time,
                },
                "zUmJDOCcx-TSVbDqO"
            );

            // 3. CUSTOMER confirmation email
            await emailjs.send(
                "service_6a4rvzg",
                "template_8hzplwj",
                {
                    customer_name: formData.customer_name,
                    email: formData.email,
                    service: formData.service,
                    barber: formData.barber,
                    booking_date: formData.booking_date,
                    slot: selectedSlot.slot_time,
                },
                "zUmJDOCcx-TSVbDqO"
            );

            alert("Booking successful! Confirmation sent to customer and owner.");

            fetchSlots();
        }
    }

    return (
        <div className="max-w-3xl mx-auto p-10">
            <h2 className="text-4xl font-bold text-yellow-500 mb-8 text-center">
                Book Appointment
            </h2>

            <form
                onSubmit={handleSubmit}
                className="space-y-6 bg-zinc-900 p-8 rounded-xl border border-yellow-600"
            >
                <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full p-3 rounded bg-black border border-gray-700"
                    onChange={(e) =>
                        setFormData({ ...formData, customer_name: e.target.value })
                    }
                />

                <input
                    type="email"
                    placeholder="Email"
                    className="w-full p-3 rounded bg-black border border-gray-700"
                    onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                    }
                />

                <input
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full p-3 rounded bg-black border border-gray-700"
                    onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                    }
                />

                <select
                    className="w-full p-3 rounded bg-black border border-gray-700"
                    onChange={(e) =>
                        setFormData({ ...formData, service: e.target.value })
                    }
                >
                    <option value="">Select Service</option>
                    <option>Haircut</option>
                    <option>Beard Trim</option>
                    <option>Facial</option>
                    <option>Hair Spa</option>
                </select>

                <select
                    className="w-full p-3 rounded bg-black border border-gray-700"
                    onChange={(e) =>
                        setFormData({ ...formData, barber: e.target.value })
                    }
                >
                    <option value="">Select Barber</option>
                    <option>Rahul</option>
                    <option>Aman</option>
                    <option>Vikram</option>
                </select>

                <input
                    type="date"
                    className="w-full p-3 rounded bg-black border border-gray-700"
                    onChange={(e) =>
                        setFormData({ ...formData, booking_date: e.target.value })
                    }
                />

                <div>
                    <h3 className="text-xl font-semibold text-yellow-500">
                        Available Slots
                    </h3>

                    <SlotPicker
                        slots={slots}
                        selectedSlot={selectedSlot}
                        setSelectedSlot={setSelectedSlot}
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-yellow-500 text-black py-3 rounded-lg font-bold hover:scale-105 transition"
                >
                    Confirm Booking
                </button>
            </form>
        </div>
    );
}

export default Booking;