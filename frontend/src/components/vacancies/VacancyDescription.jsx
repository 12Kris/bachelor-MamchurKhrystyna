import { useMemo } from 'react';
import { FileText, CheckCircle2 } from 'lucide-react';
import Card from '../Card';
import IconTile from '../IconTile';
import { stripEmoji } from '../../utils/jobUtils';

const APPLY_CTA_RE = /^(відгук(нутис[ья]|и)|подати\s+за|apply\s+(now|for|to)|відправити\s+резюме|надіслати\s+резюме)/i;
function isApplyCta(text) {
  return APPLY_CTA_RE.test(String(text || '').trim());
}

function parseLooseDescription(text) {
  if (!text) return [];
  const lines = text.split(/\n/).map((l) => l.trim()).filter(Boolean);
  const sections = [];
  let cur = { heading: null, items: [] };

  for (const line of lines) {
    if (isApplyCta(line)) continue;
    const isBullet = /^([•\-—*]|\d+[.)])\s+/.test(line);
    const isHeading = !isBullet && line.endsWith(':') && line.length < 60;

    if (isHeading) {
      if (cur.items.length || cur.heading) sections.push(cur);
      cur = { heading: line.replace(/[:：]\s*$/, '').trim(), items: [] };
    } else if (isBullet) {
      cur.items.push({ bullet: true, text: line.replace(/^([•\-—*]|\d+[.)])\s+/, '') });
    } else {
      cur.items.push({ bullet: false, text: line });
    }
  }
  if (cur.items.length || cur.heading) sections.push(cur);
  return sections;
}

function normaliseSections(sections) {
  if (!sections) return [];
  const order = [
    { key: 'summary',          heading: null },
    { key: 'about',            heading: 'About the company' },
    { key: 'responsibilities', heading: 'Responsibilities' },
    { key: 'requirements',     heading: 'Requirements' },
    { key: 'niceToHave',       heading: 'Nice to have' },
    { key: 'benefits',         heading: 'Benefits' },
  ];
  return order
    .filter(({ key }) => sections[key]?.length)
    .map(({ key, heading }) => ({
      heading,
      items: sections[key].filter((item) => !isApplyCta(item?.text ?? item)),
    }))
    .filter((s) => s.items.length);
}

function SectionGroup({ section }) {
  return (
    <div>
      {section.heading && (
        <h3 className="font-bold text-slate-800 text-base mb-3">{section.heading}</h3>
      )}
      <div className="space-y-2">
        {section.items.map((item, i) =>
          item.bullet || section.heading ? (
            <div key={i} className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-rose-400 mt-1 shrink-0" />
              <span className="text-slate-600 text-[15px] leading-relaxed">{stripEmoji(item.text)}</span>
            </div>
          ) : (
            <p key={i} className="text-slate-600 text-[15px] leading-relaxed">{stripEmoji(item.text)}</p>
          )
        )}
      </div>
    </div>
  );
}

function VacancyDescription({ serverSections, fullDescription, jobUrl }) {
  const sections = useMemo(() => {
    const fromServer = normaliseSections(serverSections);
    if (fromServer.length > 1 || (fromServer.length === 1 && fromServer[0].heading)) return fromServer;
    return parseLooseDescription(fullDescription);
  }, [serverSections, fullDescription]);

  return (
    <Card className="p-6 sm:p-8 mb-4">
      <div className="flex items-center gap-3 mb-5">
        <IconTile className="w-9 h-9 rounded-xl">
          <FileText className="w-4 h-4 text-rose-500" />
        </IconTile>
        <div className="flex-1 min-w-0">
          <h2 className="font-extrabold text-slate-900 text-lg">About the role</h2>
        </div>
      </div>

      <div className="h-px bg-gradient-to-r from-rose-100 to-orange-100 mb-5" />

      {sections.length > 0 ? (
        <div className="space-y-6">
          {sections.map((section, i) => <SectionGroup key={i} section={section} />)}
        </div>
      ) : (
        <div className="text-center py-4">
          <p className="text-slate-400 text-sm mb-2">No description available in the preview.</p>
          {jobUrl && (
            <p className="text-xs text-slate-400">
              Click <span className="font-semibold text-rose-500">Apply Now</span> to read the full description on the job page.
            </p>
          )}
        </div>
      )}
    </Card>
  );
}

export default VacancyDescription;
