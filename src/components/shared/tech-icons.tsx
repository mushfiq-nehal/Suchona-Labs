import * as React from "react"; import * as si from "simple-icons";
type IconProps = { className?: string; title?: string };

function SiIcon({ icon, className, title }: IconProps & { icon: { path: string; hex: string } }) {
  return (
    <svg role="img" viewBox="0 0 24 24" aria-label={title} className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      {title ? <title>{title}</title> : null}
      <path d={icon.path} />
    </svg>
  );
}

export const SiNextdotjs = (p: IconProps) => <SiIcon icon={si.siNextdotjs} {...p} />;
export const SiReact = (p: IconProps) => <SiIcon icon={si.siReact} {...p} />;
export const SiNodedotjs = (p: IconProps) => <SiIcon icon={si.siNodedotjs} {...p} />;
export const SiTypescript = (p: IconProps) => <SiIcon icon={si.siTypescript} {...p} />;
export const SiPython = (p: IconProps) => <SiIcon icon={si.siPython} {...p} />;
export const SiPostgresql = (p: IconProps) => <SiIcon icon={si.siPostgresql} {...p} />;
export const SiDocker = (p: IconProps) => <SiIcon icon={si.siDocker} {...p} />;
export const SiAnthropic = (p: IconProps) => <SiIcon icon={si.siAnthropic} {...p} />;
export const SiClaude = (p: IconProps) => <SiIcon icon={si.siClaude} {...p} />;
export const SiGooglecloud = (p: IconProps) => <SiIcon icon={si.siGooglecloud} {...p} />;

/**
 * Microsoft Azure - simple-icons does not include Azure or Microsoft.
 * Using the canonical Azure "A" chevron mark from Microsoft's official brand kit.
 */
export const SiMicrosoftazure = ({ className, title = "Microsoft Azure" }: IconProps) => (
  <svg role="img" viewBox="0 0 24 24" aria-label={title} className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    {title ? <title>{title}</title> : null}
    <path d="M11.495 2.035a.583.583 0 0 1 .9 0l1.93 2.79a.604.604 0 0 1-.103.789.57.57 0 0 1-.806-.105L12 3.472l-3.014 4.36 4.118 7.157H7.114a.583.583 0 0 1-.498-.282.617.617 0 0 1 0-.61Zm1.005 16.93a.583.583 0 0 1-.9 0L7.732 13.21a.604.604 0 0 1 .103-.789.57.57 0 0 1 .806.105L11.5 15.528l3.014-4.36-4.118-7.157h5.96a.583.583 0 0 1 .498.282.617.617 0 0 1 0-.61Z" />
  </svg>
);
