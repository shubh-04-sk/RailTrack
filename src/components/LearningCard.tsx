const LearningCard = () => {
  return (
    <div className="rounded-2xl border border-[#f9cfd7] bg-[#FDF2F4] from-primary-50/60 to-white p-5 shadow-xs">
      <span className="rounded-full bg-[#f7e7eb] px-2 py-0.5 text-[10px] font-extrabold text-[#902D41] uppercase tracking-wider">
        Tailwind & React Stack
      </span>
      <ul className="mt-3 space-y-2 text-xs text-slate-600">
        <li className="flex items-start gap-2">
          <span className=" text-[#902D41] font-bold">✓</span>
          <span>
            <strong>Design Tokens:</strong> Curated primary palette, card
            shadows, and smooth radius
          </span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-[#902D41] font-bold">✓</span>
          <span>
            <strong>Micro-Interactions:</strong> Hover scales, rotators, and
            focus rings
          </span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-[#902D41] font-bold">✓</span>
          <span>
            <strong>Client-Side:</strong> React Hooks + LocalStorage + Axios
          </span>
        </li>
      </ul>
    </div>
  );
};

export default LearningCard;
