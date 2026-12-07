import React, { useState, useEffect } from 'react';
import { Phone, Mail, Instagram, Sparkles, User, ExternalLink, Languages } from 'lucide-react';
import api, { fallbackTeam } from '../services/api';

// Helper to get initials from name
const getInitials = (name) => {
  if (!name) return 'WH';
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
};

// Component for member photo with missing photo fallback & anti-download / anti-screenshot protection
const MemberAvatar = ({ photoUrl, name, sizeClass = 'w-36 h-36' }) => {
  const [imgError, setImgError] = useState(false);
  const [screenshotBlocked, setScreenshotBlocked] = useState(false);
  const [rightClickWarning, setRightClickWarning] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [photoUrl]);

  // Anti-screenshot & Print-Screen protection listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        e.key === 'PrintScreen' ||
        (e.ctrlKey && e.key === 'p') ||
        (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'S')) ||
        (e.metaKey && e.shiftKey && (e.key === '3' || e.key === '4' || e.key === '5'))
      ) {
        setScreenshotBlocked(true);
        setTimeout(() => setScreenshotBlocked(false), 3000);
      }
    };

    // When screen snippet tool or window loses focus during capture attempt, blur photos
    const handleWindowBlur = () => {
      setScreenshotBlocked(true);
      setTimeout(() => setScreenshotBlocked(false), 2000);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('blur', handleWindowBlur);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('blur', handleWindowBlur);
    };
  }, []);

  const handleContextMenu = (e) => {
    e.preventDefault();
    setRightClickWarning(true);
    setTimeout(() => setRightClickWarning(false), 2500);
  };

  // Adjust object-position for optimal portrait alignment
  const isAnoop = name.toLowerCase().includes('anoop');
  const isAyush = name.toLowerCase().includes('ayush');
  const objectPositionClass = isAnoop
    ? 'object-top sm:object-center'
    : isAyush
    ? 'object-top sm:object-center'
    : 'object-center';

  return (
    <div
      className={`relative ${sizeClass} mx-auto mb-6 shrink-0 select-none`}
      onContextMenu={handleContextMenu}
    >
      {/* Red glowing backdrop halo */}
      <div className="absolute -inset-1.5 rounded-full bg-[#E10600]/30 blur-md pointer-events-none group-hover:bg-[#E10600]/60 transition-all duration-500"></div>

      <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-[#E10600] shadow-[0_0_20px_rgba(225,6,0,0.45)] bg-neutral-950 flex items-center justify-center p-0.5 select-none">
        {!imgError && photoUrl ? (
          <>
            <img
              src={photoUrl}
              alt={name}
              draggable="false"
              onDragStart={(e) => e.preventDefault()}
              onContextMenu={(e) => e.preventDefault()}
              onError={() => setImgError(true)}
              className={`w-full h-full object-cover rounded-full ${objectPositionClass} transition-all duration-500 group-hover:scale-105 pointer-events-none select-none ${
                screenshotBlocked ? 'blur-xl contrast-200' : 'filter brightness-95 group-hover:brightness-105'
              }`}
              loading="lazy"
            />

            {/* Anti-download Transparent Protection Shield */}
            <div
              onContextMenu={handleContextMenu}
              onDragStart={(e) => e.preventDefault()}
              className="absolute inset-0 z-10 bg-transparent cursor-default select-none rounded-full"
            ></div>

            {/* Security Digital Watermark Pattern across profile picture */}
            <div className="absolute inset-0 z-15 pointer-events-none rounded-full flex flex-col justify-end items-center pb-2 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity">
              <span className="text-[8px] font-black tracking-widest text-neutral-300 uppercase drop-shadow-[0_1px_3px_rgba(0,0,0,1)]">
                WH STUDIO
              </span>
            </div>

            {/* Screenshot / Copy Protection Warning Overlay */}
            {(screenshotBlocked || rightClickWarning) && (
              <div className="absolute inset-0 z-20 rounded-full bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-2 text-center animate-fadeIn select-none">
                <span className="w-2 h-2 rounded-full bg-[#E10600] animate-ping mb-1.5"></span>
                <span className="text-[9px] font-black uppercase tracking-wider text-white">
                  Protected Asset
                </span>
                <span className="text-[7px] text-[#E10600] font-bold uppercase tracking-widest mt-0.5">
                  Screenshots Restricted
                </span>
              </div>
            )}
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-neutral-900 to-black text-[#E10600]">
            <span className="font-heading font-black text-2xl tracking-widest text-glow-subtle">
              {getInitials(name)}
            </span>
            <span className="text-[9px] uppercase tracking-wider text-neutral-500 mt-0.5">
              WH Studio
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

// Component for a team card
const TeamCard = ({ member, isManager = false, index = 0 }) => {
  const phoneNumbers = member.phone
    ? member.phone.split('/').map((p) => p.trim()).filter(Boolean)
    : [];

  const lowerName = (member.name || '').toLowerCase();
  const displayRole = lowerName.includes('ayush') ? 'Co-Ordinator' : member.role;
  const preferredLanguages =
    Array.isArray(member.languages) && member.languages.length > 0
      ? member.languages
      : lowerName.includes('ayush')
      ? ['Tamil', 'Malayalam']
      : lowerName.includes('anoop')
      ? ['Kannada', 'Hindi']
      : lowerName.includes('bisaj')
      ? ['English']
      : [];

  return (
    <div
      style={{ animationDelay: `${index * 150}ms` }}
      className={`group relative rounded-3xl bg-neutral-950 border border-neutral-800 p-8 sm:p-10 transition-all duration-500 hover:border-[#E10600] hover:shadow-[0_0_40px_rgba(225,6,0,0.4)] hover:-translate-y-2 flex flex-col justify-between text-center ${
        isManager ? 'max-w-2xl mx-auto w-full' : 'w-full'
      }`}
    >
      {/* Background radial glow on hover */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-[#E10600]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

      <div>
        {/* Manager Badge if manager */}
        {isManager && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E10600]/20 border border-[#E10600]/40 text-[#E10600] text-[10px] font-black uppercase tracking-widest mb-4 shadow-[0_0_12px_rgba(225,6,0,0.3)]">
            <Sparkles className="w-3 h-3" />
            Executive Leadership
          </div>
        )}

        {/* Member Photo */}
        <MemberAvatar
          photoUrl={member.photoUrl}
          name={member.name}
          sizeClass={isManager ? 'w-40 h-40 sm:w-44 sm:h-44' : 'w-36 h-36 sm:w-40 sm:h-40'}
        />

        {/* Member Name in Red */}
        <h3
          className={`font-black uppercase tracking-wide text-[#E10600] text-glow-subtle transition-colors ${
            isManager ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
          }`}
        >
          {member.name}
        </h3>

        {/* Role in White */}
        <p className="text-white font-bold text-xs sm:text-sm uppercase tracking-widest mt-1 mb-3">
          {displayRole}
        </p>

        {/* Preferred Languages */}
        {preferredLanguages.length > 0 && (
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 px-3 py-1.5 rounded-full bg-neutral-900/90 border border-neutral-800 mb-4">
            <Languages className="w-3.5 h-3.5 text-[#E10600] shrink-0" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
              Languages:
            </span>
            <span className="text-[11px] font-bold text-white">
              {preferredLanguages.join(' • ')}
            </span>
          </div>
        )}

        {/* Short Bio */}
        <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed mb-6 max-w-xl mx-auto font-normal">
          {member.bio}
        </p>
      </div>

      {/* Social / Contact Icons (ONLY show available ones) */}
      <div className="pt-6 border-t border-neutral-900 flex flex-wrap items-center justify-center gap-3">
        {/* Phone Links */}
        {phoneNumbers.map((phoneNum, pIdx) => {
          const cleanPhone = phoneNum.replace(/[^0-9+]/g, '');
          return (
            <a
              key={pIdx}
              href={`tel:${cleanPhone}`}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-[#E10600] hover:bg-[#E10600]/10 transition-all text-xs font-semibold cursor-pointer"
              title={`Call ${cleanPhone}`}
            >
              <Phone className="w-3.5 h-3.5 text-[#E10600]" />
              <span>{phoneNum}</span>
            </a>
          );
        })}

        {/* Email Link */}
        {member.email && (
          <a
            href={`mailto:${member.email}`}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-[#E10600] hover:bg-[#E10600]/10 transition-all text-xs font-semibold cursor-pointer"
            title={`Email ${member.email}`}
          >
            <Mail className="w-3.5 h-3.5 text-[#E10600]" />
            <span className="truncate max-w-[170px]">{member.email}</span>
          </a>
        )}

        {/* Instagram Link */}
        {member.socialLinks?.instagram && (
          <a
            href={member.socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-[#E10600] hover:bg-[#E10600]/10 transition-all text-xs font-semibold cursor-pointer"
            title="Instagram Profile"
          >
            <Instagram className="w-3.5 h-3.5 text-[#E10600]" />
            <span>Instagram</span>
            <ExternalLink className="w-3 h-3 text-neutral-500" />
          </a>
        )}
      </div>
    </div>
  );
};

export const TeamSection = () => {
  const [teamMembers, setTeamMembers] = useState(fallbackTeam);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchTeam = async () => {
      try {
        setLoading(true);
        const res = await api.get('/team');
        if (isMounted && res.data && res.data.data && res.data.data.length > 0) {
          setTeamMembers(res.data.data);
        }
      } catch (err) {
        console.warn('[TeamSection] Using official team configuration:', err.message);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchTeam();
    return () => {
      isMounted = false;
    };
  }, []);

  // Separate manager (top centered) and designers (side by side below)
  const manager = teamMembers.find(
    (m) => m.position === 'manager' || m.role?.toLowerCase().includes('manager')
  ) || teamMembers[0];

  const designers = teamMembers.filter((m) => m._id !== manager?._id);

  return (
    <section id="team" className="relative py-28 bg-black overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#E10600]/10 rounded-full blur-[160px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-[#E10600] inline-block mb-3">
            LEADERSHIP & CREATIVES
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight">
            MEET OUR <span className="text-[#E10600] text-glow">TEAM</span>
          </h2>
          <div className="w-20 h-1 bg-[#E10600] mx-auto mt-4 mb-6 shadow-[0_0_12px_#E10600]"></div>
          <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-semibold">
            The people behind <span className="text-[#E10600] font-black">WORK HITS DIFFERENT</span>
          </p>
        </div>

        {/* Layout: Manager Centered on Top, Designers Below */}
        <div className="space-y-10">
          {/* 1. Manager Card (Larger, Centered) */}
          {manager && (
            <div className="flex justify-center">
              <TeamCard member={manager} isManager={true} index={0} />
            </div>
          )}

          {/* 2. Designers Grid (Side by side on desktop, stacked on mobile) */}
          {designers.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {designers.map((designer, idx) => (
                <TeamCard
                  key={designer._id || idx}
                  member={designer}
                  isManager={false}
                  index={idx + 1}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
