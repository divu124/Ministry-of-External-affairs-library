import React, { useState } from "react";
const userOptions = [
    "Rahul Kumar",
    "Suresh Yadav",
    "Priya Singh",
    "Anjali Sharma",
    "Rohit Verma",
    "Amit Kumar",
];
const AddSchedule = () => {
    const [formData, setFormData] = useState({
        trade: "",
        date: "",
        startTime: "",
        endTime: "",
        venue: "",
    });
    const [selectedUsers, setSelectedUsers] = useState([
    "Rahul Kumar",
    "Suresh Yadav",
    "Priya Singh",
]);

const [selectedUser, setSelectedUser] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };
const addUser = () => {
    if (
        selectedUser &&
        !selectedUsers.includes(selectedUser)
    ) {
        setSelectedUsers([...selectedUsers, selectedUser]);
    }

    setSelectedUser("");
};

const removeUser = (name) => {
    setSelectedUsers(
        selectedUsers.filter((user) => user !== name)
    );
};
    return (
        <div className="p-4">

            <div className="max-w-4xl mx-auto bg-white shadow rounded-xl">

                {/* Header */}

                <div className="px-5 py-4 border-b">

                    <h2 className="text-3xl font-bold text-gray-800">
                        Schedule Training
                    </h2>

                </div>

                {/* Form */}

                <div className="p-5 space-y-6">

                    {/* Trade */}

                    <div>

                        <label className="block mb-2 font-medium text-gray-700">

                            Select Trade <span className="text-red-500">*</span>

                        </label>

                        <select
                            name="trade"
                            value={formData.trade}
                            onChange={handleChange}
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none"
                        >

                            <option value="">
                                Select Trade
                            </option>

                            <option>
                                1 Day EDP Training
                            </option>

                            <option>
                                6 Days Entrepreneurship Skill Development Program
                            </option>

                            <option>
                                15 Days Advanced Entrepreneurship Program
                            </option>

                        </select>

                    </div>

                    {/* Date */}

                    <div>

                        <label className="block mb-2 font-medium text-gray-700">

                            Select Date <span className="text-red-500">*</span>

                        </label>

                        <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
                        />

                    </div>

                    {/* Time */}

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                        <div>

                            <label className="block mb-2 font-medium text-gray-700">

                                Start Time <span className="text-red-500">*</span>

                            </label>

                            <input
                                type="time"
                                name="startTime"
                                value={formData.startTime}
                                onChange={handleChange}
                                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
                            />

                        </div>

                        <div>

                            <label className="block mb-2 font-medium text-gray-700">

                                End Time <span className="text-red-500">*</span>

                            </label>

                            <input
                                type="time"
                                name="endTime"
                                value={formData.endTime}
                                onChange={handleChange}
                                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
                            />

                        </div>

                    </div>

                    {/* Venue */}

                    <div>

                        <label className="block mb-2 font-medium text-gray-700">

                            Venue <span className="text-red-500">*</span>

                        </label>

                        <input
                            type="text"
                            name="venue"
                            value={formData.venue}
                            onChange={handleChange}
                            placeholder="Enter Venue"
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
                        />

                    </div>

                    {/* Users */}

                    <div>

    <label className="block mb-3 font-medium text-gray-700">
        Select Users <span className="text-red-500">*</span>
    </label>

    <div className="flex gap-3">

        <select
            value={selectedUser}
            onChange={(e) => setSelectedUser(e.target.value)}
            className="flex-1 p-3 border rounded-lg"
        >
            <option value="">
                Select User
            </option>

            {userOptions.map((user) => (
                <option key={user} value={user}>
                    {user}
                </option>
            ))}

        </select>

        <button
            type="button"
            onClick={addUser}
            className="px-4 text-white bg-orange-500 rounded-lg"
        >
            Add
        </button>

    </div>

    <div className="flex flex-wrap gap-3 mt-3">

        {selectedUsers.map((user) => (

            <div
                key={user}
                className="flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-lg"
            >

                {user}

                <button
                    type="button"
                    onClick={() => removeUser(user)}
                    className="font-bold text-red-500"
                >
                    ×
                </button>

            </div>

        ))}

    </div>

</div>
                    {/* Button */}

                    <button
                        className="px-5 py-2 mt-3 text-white transition bg-orange-500 rounded-lg hover:bg-orange-600"
                    >

                        Schedule Training

                    </button>

                </div>

            </div>

        </div>
    );
};

export default AddSchedule;