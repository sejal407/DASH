// import React, { useState } from 'react';
// import { UserPlus, User, ArrowLeft } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';
// import { useLocalStorage } from '../hooks/useLocalStorage';

// const AddVolunteer = () => {
//   const navigate = useNavigate();
//   const [volunteers, setVolunteers] = useLocalStorage('volunteers', []);
//   const [formData, setFormData] = useState({
//     firstName: '',
//     lastName: '',
//     email: '',
//     section: '',
//     skills: '',
//     availability: '',
//     experience: ''
//   });

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const newVolunteer = {
//       id: Date.now().toString(),
//       ...formData,
//       status: 'Active',
//       joinDate: new Date().toISOString().split('T')[0],
//       hoursContributed: 0
//     };

//     setVolunteers([...volunteers, newVolunteer]);

//     setFormData({
//       firstName: '',
//       lastName: '',
//       email: '',
//       section: '',
//       skills: '',
//       availability: '',
//       experience: ''
//     });

//     navigate('/volunteers');
//   };

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   return (
//     <div className="space-y-6">
//       <div className="flex items-center justify-between">
//         <div className="flex items-center space-x-4">
//           <button
//             onClick={() => navigate('/volunteers')}
//             className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
//           >
//             <ArrowLeft size={20} />
//           </button>
//           <h1 className="text-3xl font-bold text-gray-900">Add New Volunteer</h1>
//         </div>
//       </div>

//       <div className="max-w-4xl">
//         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//           <form onSubmit={handleSubmit} className="space-y-6">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
//                 <input
//                   type="text"
//                   name="firstName"
//                   value={formData.firstName}
//                   onChange={handleChange}
//                   required
//                   className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   placeholder="Enter first name..."
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
//                 <input
//                   type="text"
//                   name="lastName"
//                   value={formData.lastName}
//                   onChange={handleChange}
//                   required
//                   className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   placeholder="Enter last name..."
//                 />
//               </div>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                   className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   placeholder="Enter email address..."
//                 />
//               </div>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Section *</label>
//                 <select
//                   name="section"
//                   value={formData.section}
//                   onChange={handleChange}
//                   required
//                   className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 >
//                   <option value="">Select Section</option>
//                   <option value="technology">Technology</option>
//                   <option value="marketing">Marketing</option>
//                   <option value="operations">Operations</option>
//                   <option value="logistics">Logistics</option>
//                   <option value="registration">Registration</option>
//                 </select>
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Availability</label>
//                 <select
//                   name="availability"
//                   value={formData.availability}
//                   onChange={handleChange}
//                   className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 >
//                   <option value="">Select Availability</option>
//                   <option value="full-time">Full Time</option>
//                   <option value="part-time">Part Time</option>
//                   <option value="weekends">Weekends Only</option>
//                   <option value="evenings">Evenings Only</option>
//                   <option value="flexible">Flexible</option>
//                 </select>
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Skills & Expertise</label>
//               <textarea
//                 name="skills"
//                 value={formData.skills}
//                 onChange={handleChange}
//                 rows={3}
//                 className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 placeholder="List relevant skills, experience, or areas of expertise..."
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Previous Volunteer Experience</label>
//               <textarea
//                 name="experience"
//                 value={formData.experience}
//                 onChange={handleChange}
//                 rows={3}
//                 className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 placeholder="Describe any previous volunteer experience..."
//               />
//             </div>

//             <div className="flex justify-end space-x-3">
//               <button
//                 type="button"
//                 onClick={() => navigate('/volunteers')}
//                 className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center"
//               >
//                 <UserPlus size={20} className="mr-2" />
//                 Add Volunteer
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>

//       <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
//         <div className="flex items-center text-blue-700">
//           <User size={20} className="mr-2" />
//           <h3 className="font-medium">Volunteer Onboarding</h3>
//         </div>
//         <p className="text-sm text-blue-600 mt-2">
//           After adding a volunteer, they will receive a welcome email with login credentials and orientation materials.
//         </p>
//       </div>
//     </div>
//   );
// };

// export default AddVolunteer;



import React, { useState } from 'react';
import { UserPlus, User, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AddVolunteer = () => {
  const navigate = useNavigate();
  const [volunteers, setVolunteers] = useLocalStorage('volunteers', []);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    section: '',
    skills: '',
    availability: '',
    experience: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const newVolunteer = {
      id: Date.now().toString(),
      ...formData,
      status: 'Active',
      joinDate: new Date().toISOString().split('T')[0],
      hoursContributed: 0
    };

    setVolunteers([...volunteers, newVolunteer]);

    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      section: '',
      skills: '',
      availability: '',
      experience: ''
    });

    navigate('/volunteers');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/volunteers')}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Add New Volunteer</h1>
        </div>
      </div>

      <div className="max-w-4xl">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter first name..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter last name..."
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter email address..."
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Section *</label>
                <select
                  name="section"
                  value={formData.section}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select Section</option>
                  <option value="technology">Technology</option>
                  <option value="marketing">Marketing</option>
                  <option value="operations">Operations</option>
                  <option value="logistics">Logistics</option>
                  <option value="registration">Registration</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Availability</label>
                <select
                  name="availability"
                  value={formData.availability}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select Availability</option>
                  <option value="full-time">Full Time</option>
                  <option value="part-time">Part Time</option>
                  <option value="weekends">Weekends Only</option>
                  <option value="evenings">Evenings Only</option>
                  <option value="flexible">Flexible</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Skills & Expertise</label>
              <textarea
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                rows={3}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="List relevant skills, experience, or areas of expertise..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Previous Volunteer Experience</label>
              <textarea
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                rows={3}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Describe any previous volunteer experience..."
              />
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => navigate('/volunteers')}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center"
              >
                <UserPlus size={20} className="mr-2" />
                Add Volunteer
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center text-blue-700">
          <User size={20} className="mr-2" />
          <h3 className="font-medium">Volunteer Onboarding</h3>
        </div>
        <p className="text-sm text-blue-600 mt-2">
          After adding a volunteer, they will receive a welcome email with login credentials and orientation materials.
        </p>
      </div>
    </div>
  );
};

export default AddVolunteer;



