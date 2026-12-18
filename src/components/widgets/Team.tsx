import { TeamProps } from '~/shared/types';
import Headline from '../common/Headline';
import ItemTeam from '../common/ItemTeam';
import WidgetWrapper from '../common/WidgetWrapper';

const Team = ({ header, teams, id, hasBackground = false }: TeamProps) => (
  <WidgetWrapper id={id ? id : ''} hasBackground={hasBackground} containerClass="">
    {header && (
      <Headline
        header={header}
        titleClass="text-3xl sm:text-4xl lg:text-5xl"
        subtitleClass="text-base md:text-lg"
      />
    )}
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {teams.map(({ name, occupation, bio, image, items }, index) => (
        <div
          key={`item-team-${index}`}
          className="rounded-[1.75rem] border border-ink/10 bg-cream/45 p-7 transition-colors duration-300 hover:border-primary-700/30 dark:border-white/10 dark:bg-slate-900/70 dark:hover:border-highlight-500/40"
        >
          <ItemTeam
            name={name}
            occupation={occupation}
            bio={bio}
            image={image}
            items={items}
            containerClass="h-full"
            imageClass="h-16 w-16"
            panelClass=""
            nameClass=""
            occupationClass=""
            itemsClass=""
          />
        </div>
      ))}
    </div>
  </WidgetWrapper>
);

export default Team;
