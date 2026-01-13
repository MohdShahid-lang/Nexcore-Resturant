// import { useState } from "react";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";

// function Form() {
//   const emptyForm = {
//     name: "",
//     email: "",
//     dob: "",
//     gender: "",
//     phone: "",
//     address: "",
//     salary: "",
//   };

//   const [staffList, setStaffList] = useState([]);
//   const [formData, setFormData] = useState(emptyForm);
//   const [editIndex, setEditIndex] = useState(null);

//   fetch("http://localhost:3000/api/staff")
//     .then((response) => response.json())
//     .then((data) => setStaffList(data.data))
//     .catch((error) => console.error("Error:", error));

//   const handleChange = (e) =>
//     setFormData({ ...formData, [e.target.name]: e.target.value });

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     // put request to update existing staff //
//     if (editIndex !== null) {
//       fetch("http://localhost:3000/api/staff/" + staffList[editIndex]._id, {
//         method: "put",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(formData),
//       })
//         .then((response) => response.json())
//         .then((data) => setStaffList([]))
//         .catch ((error) => console.error("Error:", error));
//       setEditIndex(null);
//     } else {
//       // setStaffList([...staffList, formData]);
//       // POST request to add new staff //
//       fetch("http://localhost:3000/api/staff", {
//         method: "post",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(formData),
//       })
//         .then((Response) => Response.json())
//         .then((data) => setStaffList([]))
//         .catch((error) => console.error("Error:", error));
//     }

//     setFormData(emptyForm);
//   };

//   const handleEdit = (index) => {
//     staffList[index].dob = staffList[index].dob.split("T")[0]; // Format date for input
//     setFormData(staffList[index]);
//     setEditIndex(index);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const handleDelete = (index) => {
//     if (confirm("Delete this staff member?")) {
//       fetch("http://localhost:3000/api/staff/" + staffList[index]._id, {
//         method: "delete",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       })
//         .then((response) => response.json())
//         .then((data) => setStaffList([]));
//       }
//   };

//   return (
//     <>
//       <Navbar />

//       <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-8">
//       <h1 className="text-4xl font-bold mb-8 text-gray-800 text-center">
//         Vacancy Form
//       </h1>

//       {/* FORM */}
//       <div className="bg-white/80 backdrop-blur rounded-3xl shadow-xl p-8 mb-12">
//         <h2 className="text-2xl font-semibold mb-6">
//           {editIndex !== null ? "Edit Staff" : "Apply now for a job"}
//         </h2>

//         <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
//           <input
//             name="name"
//             value={formData.name}
//             onChange={handleChange}
//             placeholder="Full Name"
//             required
//             className="input"
//           />
//           <input
//             type="email"
//             name="email"
//             value={formData.email}
//             onChange={handleChange}
//             placeholder="Email"
//             required
//             className="input"
//           />
//           <input
//             type="date"
//             name="dob"
//             value={formData.dob}
//             onChange={handleChange}
//             required
//             className="input"
//           />

//           <select
//             name="gender"
//             value={formData.gender}
//             onChange={handleChange}
//             required
//             className="input"
//           >
//             <option value="">Gender</option>
//             <option>Male</option>
//             <option>Female</option>
//             <option>Other</option>
//           </select>

//           <input
//             name="phone"
//             value={formData.phone}
//             onChange={handleChange}
//             placeholder="Phone"
//             required
//             className="input"
//           />
//           <input
//             type="number"
//             name="salary"
//             value={formData.salary}
//             onChange={handleChange}
//             placeholder="Salary"
//             required
//             className="input"
//           />

//           <textarea
//             name="address"
//             value={formData.address}
//             onChange={handleChange}
//             placeholder="Address"
//             required
//             className="input md:col-span-2"
//           />

//           <button className="md:col-span-2 bg-gray-900 text-white py-3 rounded-2xl hover:bg-black transition font-semibold">
//             {editIndex !== null ? "Update Staff" : "Add Staff"}
//           </button>
//         </form>
//       </div>

//       {/* TABLE */}
//       <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
//         <table className="min-w-full text-sm">
//           <thead className="bg-gray-900 text-white">
//             <tr>
//               {[
//                 "Name",
//                 "Email",
//                 "DOB",
//                 "Gender",
//                 "Phone",
//                 "Address",
//                 "Salary",
//                 "Actions",
//               ].map((h) => (
//                 <th key={h} className="p-4 text-left">
//                   {h}
//                 </th>
//               ))}
//             </tr>
//           </thead>

//           <tbody>
//             {staffList.length === 0 ? (
//               <tr>
//                 <td colSpan="8" className="p-6 text-center text-gray-500">
//                   No Application records found
//                 </td>
//               </tr>
//             ) : (
//               staffList.map((s, i) => (
//                 <tr key={i} className="border-b hover:bg-gray-50 transition">
//                   <td className="p-4 font-semibold">{s.name}</td>
//                   <td className="p-4">{s.email}</td>
//                   <td className="p-4">{s.dob}</td>
//                   <td className="p-4">{s.gender}</td>
//                   <td className="p-4">{s.phone}</td>
//                   <td className="p-4 max-w-xs truncate">{s.address}</td>
//                   <td className="p-4 font-bold">₹{s.salary}</td>
//                   <td className="p-4 flex gap-2">
//                     <button
//                       onClick={() => handleEdit(i)}
//                       className="px-3 py-1 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200"
//                     >
//                       Edit
//                     </button>
//                     <button
//                       onClick={() => handleDelete(i)}
//                       className="px-3 py-1 rounded-lg bg-red-100 text-red-700 hover:bg-red-200"
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//     <Footer />
//     </>
//   );
// }

// export default Form;

import React from "react";
function Form() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
      <h1 className="text-4xl font-bold text-gray-800">
        Form Page Coming Soon!
      </h1>
    </div>
  );
}
export default Form;
