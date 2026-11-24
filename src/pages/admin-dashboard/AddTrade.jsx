
import React, { useState } from "react";
import { Pencil, Trash2, Plus, X } from "lucide-react";

const trades = [
    {
        id: 1,
        image: "https://picsum.photos/60?1",
        name: "1 Day EDP Training",
        duration: "1 Day",
        description: "One day Entrepreneurship Development Program",
        status: "Active",
    },
    {
        id: 2,
        image: "https://picsum.photos/60?2",
        name: "6 Days Entrepreneurship Skill Development Program",
        duration: "6 Days",
        description: "Six days skill development program for entrepreneurs",
        status: "Active",
    },
    {
        id: 3,
        image: "https://picsum.photos/60?3",
        name: "15 Days Advanced Entrepreneurship Program",
        duration: "15 Days",
        description: "Advanced level entrepreneurship training program",
        status: "Inactive",
    },
    {
        id: 4,
        image: "https://picsum.photos/60?4",
        name: "Financial Management Workshop",
        duration: "2 Days",
        description: "Workshop on financial management for business",
        status: "Active",
    },
];

const AddTrade = () => {
    const [showModal, setShowModal] = useState(false);

const [formData, setFormData] = useState({
    tradeName: "",
    duration: "",
    description: "",
    status: "Active",
    image: null,
});
    return (
        <div className="p-4">

            {/* Header */}

            <div className="flex items-center justify-between mb-4">

                <h2 className="text-2xl font-bold text-gray-800">
                    Add / Manage Trade
                </h2>

               <button
    onClick={() => setShowModal(true)}
    className="flex items-center gap-2 px-4 py-2 text-white bg-orange-500 rounded-lg hover:bg-orange-600"
>
    <Plus size={18} />
    Add New Trade
</button>
            </div>

            {/* Table */}

            <div className="overflow-hidden bg-white shadow rounded-xl">

                <div className="overflow-x-auto">

                    <table className="w-full">

                        <thead className="bg-gray-50">

                            <tr className="text-sm font-semibold text-gray-700">

                                <th className="px-4 py-2.5 text-left">
                                    Trade Name
                                </th>

                                <th className="px-4 py-2.5 text-left">
                                    Duration
                                </th>

                                <th className="px-4 py-2.5 text-left">
                                    Description
                                </th>

                                <th className="px-4 py-2.5 text-center">
                                    Status
                                </th>

                                <th className="px-4 py-2.5 text-center">
                                    Action
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {trades.map((trade) => (

                                <tr
                                    key={trade.id}
                                    className="border-b hover:bg-orange-50"
                                >

                                    {/* Trade */}

                                    <td className="px-4 py-3">

                                        <div className="flex items-center gap-3">

                                            <img
                                                src={trade.image}
                                                alt=""
                                                className="object-cover rounded-lg w-14 h-14"
                                            />

                                            <span className="font-medium text-gray-700">
                                                {trade.name}
                                            </span>

                                        </div>

                                    </td>

                                    {/* Duration */}

                                    <td className="px-4">

                                        {trade.duration}

                                    </td>

                                    {/* Description */}

                                    <td className="max-w-xs px-4 text-gray-600">

                                        {trade.description}

                                    </td>

                                    {/* Status */}

                                    <td className="text-center">

                                        <span
                                            className={`px-4 py-1 rounded-full text-sm font-medium
                                            ${
                                                trade.status === "Active"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-red-100 text-red-600"
                                            }`}
                                        >
                                            {trade.status}
                                        </span>

                                    </td>

                                    {/* Actions */}

                                    <td className="text-center">

                                        <div className="flex justify-center gap-3">

                                      
<button
    onClick={() => {
        setFormData({
            tradeName: trade.name,
            duration: trade.duration,
            description: trade.description,
            status: trade.status,
            image: null,
        });

        setShowModal(true);
    }}
    className="flex items-center justify-center bg-white border border-gray-200 rounded-lg w-9 h-9 hover:bg-orange-50 hover:border-orange-400"
>
    <Pencil size={16} className="text-gray-700" />
</button>

                                           <button className="flex items-center justify-center border border-red-200 rounded-lg w-9 h-9 bg-red-50 hover:bg-red-100">
    <Trash2 size={16} className="text-red-600" />
</button>
                                        </div>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

                <div className="px-4 py-2.5 text-sm text-gray-500">

                    Showing 1 to 4 of 4 entries

                </div>

            </div>
{showModal && (

<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">

<div className="w-full max-w-xl p-4 bg-white rounded-xl">

<div className="flex items-center justify-between mb-4">

<h2 className="text-xl font-bold">

Trade Details

</h2>

<button onClick={() => setShowModal(false)}>

<X />

</button>

</div>

<div className="grid gap-3">

<input
type="text"
placeholder="Trade Name"
value={formData.tradeName}
onChange={(e)=>setFormData({...formData,tradeName:e.target.value})}
className="p-3 border rounded-lg"
/>

<input
type="text"
placeholder="Duration"
value={formData.duration}
onChange={(e)=>setFormData({...formData,duration:e.target.value})}
className="p-3 border rounded-lg"
/>

<textarea
rows="4"
placeholder="Description"
value={formData.description}
onChange={(e)=>setFormData({...formData,description:e.target.value})}
className="p-3 border rounded-lg"
/>

<select
value={formData.status}
onChange={(e)=>setFormData({...formData,status:e.target.value})}
className="p-3 border rounded-lg"
>

<option>Active</option>

<option>Inactive</option>

</select>

<input
type="file"
className="p-2 border rounded-lg"
/>

<div className="flex justify-end gap-3 mt-3">

<button
onClick={()=>setShowModal(false)}
className="px-4 py-2 border rounded-lg"
>

Cancel

</button>

<button
className="px-4 py-2 text-white bg-orange-500 rounded-lg hover:bg-orange-600"
>

Save Trade

</button>

</div>

</div>

</div>

</div>

)}
        </div>
    );
};

export default AddTrade;