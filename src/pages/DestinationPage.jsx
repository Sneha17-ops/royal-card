import React from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, Download, MapPin } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/wedding';
import { CornerFiligree, LotusDivider } from '../components/RoyalOrnaments';

export function DestinationPage({ onToast }) {
  const gcalParams = new URLSearchParams({
    action: 'TEMPLATE',
    text: WEDDING_CONFIG.calendarTitle,
    dates: '20270127/20270128',
    details: WEDDING_CONFIG.calendarDescription,
    location: WEDDING_CONFIG.calendarLocation,
  });
  const gcalUrl = `https://calendar.google.com/calendar/render?${gcalParams.toString()}`;

  const handleDownloadICS = () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Singh Family//Royal Wedding Invite//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      'UID:singh-family-wedding-20270127@invite',
      'DTSTAMP:20261223T093000Z',
      'DTSTART;VALUE=DATE:20270127',
      'DTEND;VALUE=DATE:20270128',
      `SUMMARY:${WEDDING_CONFIG.calendarTitle}`,
      `DESCRIPTION:${WEDDING_CONFIG.calendarDescription}`,
      `LOCATION:${WEDDING_CONFIG.calendarLocation}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Singh-Family-Wedding-27-Jan-2027.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    onToast?.('Calendar invite saved!');
  };

  return (
    <div className="page-card page-parchment">
      <CornerFiligree />

      <div className="page-inner">
        <LotusDivider delay={0.14} />

        <motion.p
          className="section-eyebrow"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22 }}
        >
          Where Tradition Meets Grandeur
        </motion.p>

        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          {WEDDING_CONFIG.city}
        </motion.h2>

        <motion.p
          className="city-sub"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.36 }}
        >
          {WEDDING_CONFIG.state} &bull; {WEDDING_CONFIG.cityTagline}
        </motion.p>

        <motion.div
          className="courtyard-card"
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="courtyard-img-wrap">
            <motion.img
              src="/assets/palace-courtyard.jpg"
              alt="Twilight North Indian palace courtyard adorned with crimson roses, jasmine garlands, and glowing brass diyas"
              className="courtyard-img"
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* Living flickering diya warm glow spots overlaid softly */}
            <span className="lamp-spark" style={{ left: '25%', bottom: '18%', animationDelay: '0s' }} aria-hidden="true" />
            <span className="lamp-spark" style={{ left: '38%', bottom: '11%', animationDelay: '0.6s' }} aria-hidden="true" />
            <span className="lamp-spark" style={{ left: '63%', bottom: '12%', animationDelay: '1.1s' }} aria-hidden="true" />
            <span className="lamp-spark" style={{ left: '76%', bottom: '19%', animationDelay: '0.3s' }} aria-hidden="true" />

            <div className="courtyard-overlay-badge">
              <span>{WEDDING_CONFIG.day} Jan 2027</span>
              <span className="badge-sep">&bull;</span>
              <span>{WEDDING_CONFIG.city}</span>
            </div>
          </div>

          <div className="courtyard-body">
            <p className="courtyard-text">
              Preparations for a truly unforgettable royal celebration are underway.
              Exact palace venue &amp; auspicious ceremony timings will be shared personally soon.
            </p>

            <div className="action-btn-row">
              <a
                className="royal-btn royal-btn-primary"
                href={gcalUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <CalendarPlus size={15} />
                <span>Add to Calendar</span>
              </a>
              <button type="button" className="royal-btn royal-btn-outline" onClick={handleDownloadICS}>
                <Download size={15} />
                <span>Download .ICS</span>
              </button>
            </div>

            <a
              className="map-link"
              href={WEDDING_CONFIG.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapPin size={14} />
              <span>View {WEDDING_CONFIG.city} on Google Maps</span>
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
