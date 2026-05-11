import { CheckCircle2, Heart } from "lucide-react";

const benefits = ["Track your progress", "Ad-free learning", "Build and host websites"];

export function AuthShowcase({ mode }: { mode: "login" | "register" }) {
  return (
    <div className="overflow-hidden rounded-[30px] bg-[#282a35] p-8 text-white lg:min-h-[760px] lg:p-14">
      <div className="mb-10">
        <div className="text-[82px] font-black tracking-[-0.08em] text-[var(--brand)]">A+</div>
        <div className="-mt-4 text-4xl font-black text-[var(--brand)]">schools</div>
      </div>

      <div className="flex flex-wrap gap-6 text-lg text-white/92">
        {benefits.map((item) => (
          <div key={item} className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-[var(--brand)]" />
            <span>{item}</span>
          </div>
        ))}
      </div>

      <div className="mt-14 max-w-2xl">
        <h2 className="text-6xl font-black leading-[1.1]">
          {mode === "login" ? "Enjoy 7-days of Hero plan for free" : "Join and unlock your coding learning hub"}
          <Heart className="ml-4 inline-block h-12 w-12 fill-[var(--brand)] text-[var(--brand)]" />
        </h2>
        <p className="mt-10 text-2xl leading-10 text-white/90">
          Get access to dashboards, progress tracking, assessments, coding challenges, saved resources, and admin-ready
          learning tools. Your plan can be changed at any time.
        </p>
      </div>

      <div className="mt-16 flex justify-start">
        <div className="relative h-[250px] w-[240px]">
          <div className="absolute bottom-0 left-3 h-[170px] w-[170px] rounded-full bg-[#cc7e3f]" />
          <div className="absolute bottom-[150px] left-[48px] h-[64px] w-[64px] rounded-full bg-[#f0c38d]" />
          <div className="absolute bottom-[150px] left-[124px] h-[64px] w-[64px] rounded-full bg-[#f0c38d]" />
          <div className="absolute bottom-[176px] left-[32px] h-0 w-0 border-b-[44px] border-l-[18px] border-r-[18px] border-b-[#7b4826] border-l-transparent border-r-transparent" />
          <div className="absolute bottom-[176px] left-[146px] h-0 w-0 border-b-[44px] border-l-[18px] border-r-[18px] border-b-[#7b4826] border-l-transparent border-r-transparent" />
          <div className="absolute bottom-[40px] left-[72px] h-[92px] w-[110px] rounded-[24px] bg-[var(--brand)]" />
          <div className="absolute bottom-[100px] left-[55px] h-[92px] w-[130px] rounded-full bg-[#f3d3aa]" />
          <div className="absolute bottom-[128px] left-[83px] h-3 w-3 rounded-full bg-[#5f351a]" />
          <div className="absolute bottom-[128px] left-[138px] h-3 w-3 rounded-full bg-[#5f351a]" />
          <div className="absolute bottom-[112px] left-[111px] h-[16px] w-[18px] rounded-b-full bg-[#5f351a]" />
          <div className="absolute bottom-[30px] left-0 h-[46px] w-[92px] -rotate-3 rounded-[14px] bg-[#f0f3f7]" />
        </div>
      </div>
    </div>
  );
}
