import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { socialIcons, type SocialIcon } from '@/lib/social-icons';

function Mark({ icon }: { icon: SocialIcon }) {
  if (icon === 'enterscholar') return <Image className="social-mark" src="/visuals/social/enterscholar.png" alt="" width={28} height={28} unoptimized />;
  if (icon === 'jike') return <span className="social-mark is-letter" aria-hidden="true">即</span>;
  const { path } = socialIcons[icon];
  return <svg className={`social-mark is-${icon}`} viewBox="0 0 24 24" aria-hidden="true"><path d={path} fill="currentColor" /></svg>;
}

export function SocialCard({ social, className }: { social: { name: string; handle: string; icon: SocialIcon; url: string }; className?: string }) {
  return <a className={`social-card ${className ?? ''}`} href={social.url} target="_blank" rel="noopener noreferrer">
    <Mark icon={social.icon} /><span className="social-text"><strong>{social.name}</strong><small>{social.handle}</small></span><ArrowUpRight size={16} />
  </a>;
}
