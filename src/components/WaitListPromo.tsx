import { Users } from "lucide-react";

function WaitListPromo({ centered }: { centered?: boolean }) {
  return (
    <div
      className={`flex items-center ${
        !centered ? "justify-center sm:justify-start" : "justify-center"
      } gap-3 py-2`}
    >
      <span className="grid sm:h-9 sm:w-9 h-7 w-7 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
        <Users className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
      </span>
      <p
        className={`text-[.6rem] sm:text-[.7rem] md:text-xs ${
          centered ? "text-white/70" : "text-muted-foreground"
        }`}
      >
        Early access is open to travellers and visa professionals
      </p>
    </div>
  );
}

export default WaitListPromo;
