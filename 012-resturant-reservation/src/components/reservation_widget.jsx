import React, { useState } from "react";
import PeoplePicker from "./PeoplePicker";
import DatePickerPopover from "./DatePickerPopover";
import TimePicker from "./Timepicker";

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [peopleOpen, setpeopleOpen] = useState(false);
  const [people, setPeople] = useState(2);
  const [dateOpen, setDateOpen] = useState(false);
  const [date, setDate] = useState(new Date());
  const [timeopen, settimeopen] = useState(false);
  const [time, settime] = useState("12:00 AM");
  const [step, setStep] = useState("details");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  return (
    <div className="flex items-center justify-center min-h-screen">
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        book a table
      </button>

      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/30">
          <div className="relative w-[26rem] rounded-xl shadow-lg p-6 bg-white">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>

            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Book a table
            </h2>

            <div className="space-y-3">
              <div className="mb-3">
                <div className="relative inline-block w-full">
                  <button
                    type="button"
                    onClick={() => setpeopleOpen(true)}
                    className="w-full rounded-lg bg-blue-100 px-3 py-2 flex items-center justify-between"
                  >
                    <span className="text-sm italic text-gray-600">People</span>
                    <span className="font-medium text-gray-900">
                      {people} {people === 1 ? "person" : "persons"}
                    </span>
                  </button>

                  <PeoplePicker
                    open={peopleOpen}
                    onSelect={setPeople}
                    onClose={() => setpeopleOpen(false)}
                  />
                </div>
              </div>

              <div className="mb-3">
                <div className="relative inline-block w-full">
                  <button
                    type="button"
                    onClick={() => setDateOpen(true)}
                    className="w-full rounded-lg bg-blue-100 px-3 py-2 flex items-center justify-between"
                  >
                    <span className="text-sm italic text-gray-600">Date</span>
                    <span className="font-medium text-gray-900">
                      {date.toLocaleDateString("en-US")}
                    </span>
                  </button>

                  <DatePickerPopover
                    open={dateOpen}
                    selected={date}
                    onSelect={setDate}
                    onClose={() => setDateOpen(false)}
                  />
                </div>
              </div>

              <div className="mb-3">
                <div className="relative inline-block w-full">
                  <button
                    type="button"
                    onClick={() => settimeopen((v) => !v)}
                    className="w-full rounded-lg bg-blue-100 px-3 py-2 flex items-center justify-between"
                  >
                    <span className="text-sm italic text-gray-600">Time</span>
                    <span className="font-medium text-gray-900">{time}</span>
                  </button>

                  <TimePicker
                    open={timeopen}
                    value={time}
                    onSelect={settime}
                    onClose={() => settimeopen(false)}
                  />
                </div>
              </div>
            </div>

            <button
              onClick={() => setStep("contact")}
              className="mt-6 w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Book now
            </button>

            {step === "contact" && (
              <div className="absolute inset-0 flex items-center justify-center bg-white/80">
                <div className="w-[26rem] rounded-xl shadow-lg p-6 bg-white relative">
                  <h2 className="text-xl font-semibold mb-4 text-gray-800">
                    Contact details
                  </h2>

                  <div className="mb-3 p-3 bg-blue-100 rounded">
                    You are making a reservation for{" "}
                    <strong>
                      {people} {people === 1 ? "person" : "persons"}
                    </strong>
                    , on <strong>{date.toLocaleDateString("en-US")}</strong> at{" "}
                    <strong>{time}</strong>
                  </div>

                  <div className="mb-3">
                    <input
                      type="text"
                      placeholder="Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full border rounded px-3 py-2"
                    />
                  </div>
                  <div className="mb-4">
                    <input
                      type="tel"
                      placeholder="Phone number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full border rounded px-3 py-2"
                    />
                  </div>

                  <button
                    onClick={() => {
                      const [hoursMinutes, amPm] = time.split(" ");
                      let [h, m] = hoursMinutes.split(":").map(Number);
                      if (amPm === "PM" && h !== 12) h += 12;
                      if (amPm === "AM" && h === 12) h = 0;

                      const reservationDate = new Date(
                        date.getFullYear(),
                        date.getMonth(),
                        date.getDate()
                      );

                      const reservationTime = new Date(
                        date.getFullYear(),
                        date.getMonth(),
                        date.getDate(),
                        h,
                        m
                      );

                      console.log("Reservation successful!", {
                        name,
                        phone,
                        personCount: people,
                        reservationDate,
                        reservationTime,
                      });

                      setIsOpen(false);
                    }}
                    className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Confirm reservation
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
