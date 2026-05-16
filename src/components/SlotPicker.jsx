function SlotPicker({ slots, selectedSlot, setSelectedSlot }) {
  return (
    <div className="grid grid-cols-3 gap-4 mt-4">
      {slots.map((slot) => (
        <button
          key={slot.id}
          type="button"
          onClick={() => setSelectedSlot(slot)}
          className={`p-3 rounded-lg border ${
            selectedSlot?.id === slot.id
              ? "bg-yellow-500 text-black border-yellow-500"
              : "border-yellow-600 text-white"
          }`}
        >
          {slot.slot_time}
        </button>
      ))}
    </div>
  );
}

export default SlotPicker;