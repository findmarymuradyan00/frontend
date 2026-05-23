import { LoginCard } from "./components/LoginCard";

export const Signin = () => {

  
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[rgb(74,68,102)] relative overflow-hidden">
      {/* Ambient background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-[rgb(110,173,188)] opacity-[0.12] blur-3xl" />
        <div className="absolute -bottom-40 -right-20 w-[600px] h-[600px] rounded-full bg-[rgb(159,203,173)] opacity-[0.12] blur-3xl" />
        <div className="absolute top-1/2 left-1/3 w-[300px] h-[300px] rounded-full bg-[rgb(241,247,212)] opacity-[0.06] blur-2xl" />
      </div>

      <LoginCard />
    </div>
  );
};
