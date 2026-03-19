// import { useState, useEffect } from "react";
// import axios, { AxiosError } from "axios";
// import { toast } from "react-toastify";
// import Modal from "@/components/components/modal/Modal";
// import { Button } from "@/components/ui/button";

// interface ErrorResponseData {
//   message?: string;
// }

// const AdminProfile: React.FC = () => {
//   const [email, setEmail] = useState("");
//   const [modalOpen, setModalOpen] = useState(false);
//   const [inputEmail, setInputEmail] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");

//   useEffect(() => {
//     const storedEmail = localStorage.getItem("userEmail");
//     if (storedEmail) {
//       setEmail(storedEmail);
//     }
//   }, []);

//   const toggleModal = () => setModalOpen(!modalOpen);

//   const getToken = (): string | null => {
//     return localStorage.getItem("userToken");
//   };


//   const handleGenerateOTP = async () => {
//     const token = getToken();
//     if (!token) {
//       toast.error("User token is missing. Please log in.");
//       return;
//     }
    
//     setLoading(true);
//     setMessage("");

//     try {
//       const response = await axios.post(
//         `${window.APP_CONFIG.API_URL}/admin/otp/regenerate",
//         { email: inputEmail },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             Accept: "application/json",
//           },
//         }
//       );

//       if (response.status === 200) {
//         setMessage("OTP sent successfully. Check your email.");
//         toast.success("OTP sent successfully!");
//       } else {
//         setMessage("Failed to send OTP. Try again.");
//         toast.error("Failed to send OTP.");
//       }
//     } catch (error) {
//       const err = error as AxiosError<ErrorResponseData>;
//       setMessage(err.response?.data?.message || "Error connecting to the server.");
//       toast.error(err.response?.data?.message || "Error connecting to the server.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="flex flex-col">
//       <div className="flex gap-4 mt-5">
//         <Button onClick={toggleModal} className="bg-blue-500 text-white w-52 rounded capitalize">
//           Change Password
//         </Button>
//         <Modal isOpen={modalOpen} onClose={toggleModal}>
//           <div className="flex flex-col lg:p-10 md:p-8 sm:p-6 p-4">
//             <h2 className="text-lg font-semibold mb-4">Generate OTP</h2>
//             <p className="mb-2">Enter your email address to receive an OTP.</p>
//             <input
//               type="email"
//               placeholder="Enter your email"
//               value={inputEmail}
//               onChange={(e) => setInputEmail(e.target.value)}
//               className="border border-gray-300 rounded px-2 py-1 mb-2 w-full"
//             />
//             <button
//               onClick={handleGenerateOTP}
//               className="bg-primaryRed text-white w-full rounded py-2"
//               disabled={loading}
//             >
//               {loading ? "Sending..." : "Send OTP"}
//             </button>
//             {message && <p className="mt-2 text-sm">{message}</p>}
//           </div>
//         </Modal>
//       </div>
//     </div>
//   );
// };

// export default AdminProfile;




// import React from 'react'

const AdminProfile = () => {
  return (
    <div>AdminProfile</div>
  )
}

export default AdminProfile