import { getCompanyAvatar } from '../utils/jobUtils';

function CompanyAvatar({ company, avatar: avatarProp, className = '' }) {
  const avatar = getCompanyAvatar(company, avatarProp);
  return (
    <div
      className={`bg-gradient-to-br ${avatar.gradient} text-white font-bold flex items-center justify-center shrink-0 shadow-sm ${className}`}
      aria-hidden
    >
      {avatar.initials}
    </div>
  );
}

export default CompanyAvatar;
