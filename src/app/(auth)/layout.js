export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-background relative flex items-center justify-center p-4 overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-accent-blue/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-accent-orange/10 blur-[120px] pointer-events-none" />
      
      {/* Content */}
      <div className="z-10 w-full flex justify-center">
        {children}
      </div>
    </div>
  );
}
