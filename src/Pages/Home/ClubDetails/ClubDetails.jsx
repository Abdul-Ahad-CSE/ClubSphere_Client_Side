import { useQuery } from "@tanstack/react-query";
import React from "react";
import { useParams } from "react-router";
import axios, { isAxiosError } from "axios";
import Loading from "../../Shared/Loading/Loading";
import { motion } from "framer-motion";
import {
  MapPin,
  Tag,
  Users,
  CreditCard,
  Mail,
  Trophy,
  Calendar,
  Activity,
  ArrowLeft,
} from "lucide-react";
import { useNavigate } from "react-router";
import Error from "../../Shared/Error/Error";

export default function ClubDetails() {
  const { _id } = useParams();
  const navigate = useNavigate();

  const { data: club, isLoading, isError } = useQuery({
    queryKey: ["club", _id],
    queryFn: async () => {
      const res = await axios.get(`http://localhost:5001/clubs/${_id}`);
      return res.data;
    },
  });

  if (isLoading) return <Loading />;
  if (isError) return <Error />;

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10 px-4">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="max-w-5xl mx-auto flex items-center gap-2 text-slate-500 hover:text-black mb-6 transition-colors group"
      >
        <ArrowLeft
          size={18}
          className="group-hover:-translate-x-1 transition-transform"
        />
        <span className="font-medium">Back to Clubs</span>
      </button>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="max-w-5xl mx-auto bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden"
      >
        {/* Banner Section */}
        <div className="relative h-[300px] w-full">
          <img
            src={
              club.bannerImage ||
              "https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&q=80"
            }
            className="w-full h-full object-cover"
            alt="Club Banner"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />

          <div className="absolute bottom-8 left-8 right-8">
            <motion.div variants={itemVariants} className="flex gap-2 mb-3">
              <span className="bg-blue-500 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                {club.status || "Active"}
              </span>
              <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                {club.category}
              </span>
            </motion.div>
            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-5xl font-bold text-white tracking-tight"
            >
              {club.clubName}
            </motion.h1>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left: Main Info */}
            <div className="lg:col-span-2 space-y-8">
              <motion.div variants={itemVariants}>
                <h3 className="text-lg font-bold text-slate-900 mb-3 border-b border-slate-100 pb-2">
                  Description
                </h3>
                <p className="text-slate-600 leading-relaxed text-lg italic font-light">
                  "{club.description}"
                </p>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="grid grid-cols-1 sm:grid-cols-2 gap-6"
              >
                <DetailCard
                  icon={<MapPin size={20} />}
                  label="Location"
                  value={club.location}
                />
                <DetailCard
                  icon={<Mail size={20} />}
                  label="Manager"
                  value={club.managerEmail}
                  isLink
                />
                <DetailCard
                  icon={<CreditCard size={20} />}
                  label="Membership Fee"
                  value={`${club.membershipFee} BDT`}
                />
                <DetailCard
                  icon={<Trophy size={20} />}
                  label="Current Standing"
                  value={club.CurrentStanding}
                />
              </motion.div>
            </div>

            {/* Right: Quick Stats Sidebar */}
            <motion.div
              variants={itemVariants}
              className="bg-slate-50 rounded-2xl p-6 h-fit border border-slate-100"
            >
              <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                <Activity size={18} className="text-blue-500" /> Club Stats
              </h3>

              <div className="space-y-5">
                <SidebarItem
                  icon={<Users />}
                  label="Members"
                  value={club.currentMembers}
                />
                <SidebarItem
                  icon={<Calendar />}
                  label="Established"
                  value={new Date(club.createdAt).toLocaleDateString()}
                />
                <SidebarItem
                  icon={<Activity />}
                  label="Last Activity"
                  value={new Date(club.updatedAt).toLocaleDateString()}
                />
              </div>

              <button className="w-full mt-8 bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-blue-600 transition-all shadow-lg shadow-slate-200">
                Register Now
              </button>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// Sub-components for cleaner code structure
function DetailCard({ icon, label, value, isLink }) {
  return (
    <div className="flex items-center p-4 rounded-xl border border-slate-50 hover:border-blue-100 hover:bg-blue-50/30 transition-all duration-300">
      <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-blue-500 shadow-sm border border-slate-100">
        {icon}
      </div>
      <div className="ml-4">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          {label}
        </p>
        {isLink ? (
          <a
            href={`mailto:${value}`}
            className="text-slate-700 font-semibold truncate hover:text-blue-600 underline decoration-blue-200 decoration-2 underline-offset-4"
          >
            {value}
          </a>
        ) : (
          <p className="text-slate-700 font-semibold">
            {value || "Not Specified"}
          </p>
        )}
      </div>
    </div>
  );
}

function SidebarItem({ icon, label, value }) {
  return (
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-3 text-slate-500">
        {React.cloneElement(icon, { size: 16 })}
        <span className="text-sm font-medium">{label}</span>
      </div>
      <span className="text-sm font-bold text-slate-900">{value}</span>
    </div>
  );
}

/*

1. Full Code Workflow
2. Tanstack wrokflow
3. QueryKey workflow
4. isLoading and idError


1. Full code Explanation: https://chatgpt.com/share/69aa6cff-4cd4-800c-b4cc-3d68e34b219a

full workflow: 

User clicks club
      ↓
URL changes to
/club-details/:id
      ↓
React Router loads ClubDetails page
      ↓
useParams() extracts id
      ↓
useQuery runs axios request
      ↓
Frontend → Backend API
      ↓
Backend → MongoDB
      ↓
MongoDB returns club
      ↓
Backend sends JSON
      ↓
React Query receives data
      ↓
club variable gets assigned
      ↓
React re-renders component
      ↓
club.clubName appears on screen

*/

/*

2. Tanstack queary explanation: https://chatgpt.com/share/69aa701b-526c-800c-9918-ce1a85c59718

workflow: 

React Component
       │
       ▼
   useQuery
       │
       ▼
   queryKey
 (cache check)
       │
   ┌──Yes───► return cached data
   │
   No
   │
       ▼
   queryFn()
       │
       ▼
 axios.get(API)
       │
       ▼
 server response
       │
       ▼
React Query cache
       │
       ▼
 component re-render

 3. QueryKey explanation : https://chatgpt.com/share/69aadb5d-1b04-800c-b1f1-fc323cae14c9

 4. isLoading and isError explanation: https://chatgpt.com/share/69aadd0e-45e8-800c-9ec6-9cc63f339dab

    isLoading and isError workflow: 

    Component loads
      │
      ▼
useQuery starts API request
      │
      ▼
isLoading = true
(show spinner)
      │
      ▼
API finished
      │
 ┌────┴─────┐
 ▼          ▼
Success     Failed
 ▼          ▼
data        isError=true
render UI   show error
 

*/
