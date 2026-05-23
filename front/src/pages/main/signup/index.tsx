import { RegisterCard } from "./components/RegisterCard";

export const Signup = () => {
 

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[rgb(74,68,102)] relative overflow-hidden py-8">
      {/* Ambient background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full bg-[rgb(159,203,173)] opacity-[0.12] blur-3xl" />
        <div className="absolute -bottom-40 -left-20 w-[600px] h-[600px] rounded-full bg-[rgb(110,173,188)] opacity-[0.12] blur-3xl" />
        <div className="absolute top-1/3 right-1/3 w-[280px] h-[280px] rounded-full bg-[rgb(241,247,212)] opacity-[0.06] blur-2xl" />
      </div>

      <RegisterCard />
    </div>
  );
};
