"use client";

interface IconProps {
  className?: string;
}

export function StrategyIcon({ className = "w-10 h-10" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none">
      <rect x="4" y="4" width="40" height="40" rx="8" fill="url(#strat-grad)" fillOpacity="0.15" />
      <path d="M16 32L24 14L32 32" stroke="url(#strat-grad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18.5 27H29.5" stroke="url(#strat-grad)" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="24" cy="14" r="3" fill="url(#strat-grad)" />
      <defs>
        <linearGradient id="strat-grad" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00E5FF" />
          <stop offset="1" stopColor="#00b8cc" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function EnterpriseIcon({ className = "w-10 h-10" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none">
      <rect x="4" y="4" width="40" height="40" rx="8" fill="url(#ent-grad)" fillOpacity="0.15" />
      <rect x="14" y="12" width="20" height="24" rx="2" stroke="url(#ent-grad)" strokeWidth="2.5" />
      <path d="M14 20H34" stroke="url(#ent-grad)" strokeWidth="2.5" />
      <path d="M14 28H34" stroke="url(#ent-grad)" strokeWidth="2.5" />
      <path d="M22 12V36" stroke="url(#ent-grad)" strokeWidth="2.5" />
      <defs>
        <linearGradient id="ent-grad" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00E5FF" />
          <stop offset="1" stopColor="#00b8cc" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function DataIcon({ className = "w-10 h-10" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none">
      <rect x="4" y="4" width="40" height="40" rx="8" fill="url(#data-grad)" fillOpacity="0.15" />
      <ellipse cx="24" cy="16" rx="10" ry="4" stroke="url(#data-grad)" strokeWidth="2.5" />
      <path d="M14 16V24C14 26.2 18.5 28 24 28C29.5 28 34 26.2 34 24V16" stroke="url(#data-grad)" strokeWidth="2.5" />
      <path d="M14 24V32C14 34.2 18.5 36 24 36C29.5 36 34 34.2 34 32V24" stroke="url(#data-grad)" strokeWidth="2.5" />
      <defs>
        <linearGradient id="data-grad" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00E5FF" />
          <stop offset="1" stopColor="#00b8cc" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function AgentsIcon({ className = "w-10 h-10" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none">
      <rect x="4" y="4" width="40" height="40" rx="8" fill="url(#agent-grad)" fillOpacity="0.15" />
      <circle cx="24" cy="20" r="6" stroke="url(#agent-grad)" strokeWidth="2.5" />
      <circle cx="14" cy="32" r="4" stroke="url(#agent-grad)" strokeWidth="2" />
      <circle cx="34" cy="32" r="4" stroke="url(#agent-grad)" strokeWidth="2" />
      <path d="M20 25L16 29" stroke="url(#agent-grad)" strokeWidth="2" strokeLinecap="round" />
      <path d="M28 25L32 29" stroke="url(#agent-grad)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="22" cy="18.5" r="1.5" fill="url(#agent-grad)" />
      <circle cx="26" cy="18.5" r="1.5" fill="url(#agent-grad)" />
      <defs>
        <linearGradient id="agent-grad" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00E5FF" />
          <stop offset="1" stopColor="#00b8cc" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function LLMIcon({ className = "w-10 h-10" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none">
      <rect x="4" y="4" width="40" height="40" rx="8" fill="url(#llm-grad)" fillOpacity="0.15" />
      <path d="M15 16H33" stroke="url(#llm-grad)" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M15 22H29" stroke="url(#llm-grad)" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M15 28H33" stroke="url(#llm-grad)" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M15 34H25" stroke="url(#llm-grad)" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="35" cy="33" r="5" stroke="url(#llm-grad)" strokeWidth="2.5" />
      <path d="M33 33L35 35L38 31" stroke="url(#llm-grad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <defs>
        <linearGradient id="llm-grad" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00E5FF" />
          <stop offset="1" stopColor="#00b8cc" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const iconMap: Record<string, React.ComponentType<IconProps>> = {
  strategy: StrategyIcon,
  enterprise: EnterpriseIcon,
  data: DataIcon,
  agents: AgentsIcon,
  llm: LLMIcon,
};

export function getServiceIcon(key: string): React.ComponentType<IconProps> {
  return iconMap[key] || StrategyIcon;
}
