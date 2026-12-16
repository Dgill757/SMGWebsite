import { Play, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BOOKING_LINKS } from '@/data/company';

interface HeroActionsProps {
  isPlaying: boolean;
  onScrollToWidget: (event: React.MouseEvent) => void;
  calendarOpen?: boolean;
  setCalendarOpen?: (open: boolean) => void;
}

// The demo request now goes straight to the booking page. No modal.
const HeroActions: React.FC<HeroActionsProps> = ({ isPlaying, onScrollToWidget }) => (
  <div className="mt-8 flex flex-col gap-6 sm:flex-row">
    <Button asChild className="btn-primary gap-3 px-8 py-6 text-center text-lg shadow-2xl shadow-voiceai-primary/40">
      <a href={BOOKING_LINKS.book}>
        <Calendar size={22} />
        Book a 30 minute call
      </a>
    </Button>

    <Button onClick={onScrollToWidget} className="btn-secondary group gap-3 px-8 py-6 text-lg">
      <div
        className={`flex items-center justify-center rounded-full bg-gradient-to-r from-voiceai-primary to-voiceai-secondary p-2 shadow-lg shadow-voiceai-primary/50 transition-transform duration-300 group-hover:scale-110 ${isPlaying ? 'animate-pulse' : ''}`}
      >
        <Play fill="white" size={20} className="ml-0.5 text-white" />
      </div>
      Hear It In Action
    </Button>
  </div>
);

export default HeroActions;
