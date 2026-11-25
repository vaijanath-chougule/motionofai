import { ClipboardList, MessageSquare, Users } from 'lucide-react';

const useCases = [
  {
    title: 'Capture the details once',
    icon: ClipboardList,
    channel: 'Website enquiry',
    description: 'Ask for the project type, location and preferred time. Put the answers with the original request so your team can follow up.',
    destination: 'Send to a shared inbox, spreadsheet or CRM.',
  },
  {
    title: 'Answer routine questions',
    icon: MessageSquare,
    channel: 'Chat or an incoming call',
    description: 'Use your approved answers for questions about opening hours or services. When a request needs a person, take callback details.',
    destination: 'Send the question and callback details to your team.',
  },
  {
    title: 'Route requests to the right person',
    icon: Users,
    channel: 'Team handoff',
    description: 'Decide who handles each type of enquiry. A sales request can notify sales while a support question creates a task for support.',
    destination: 'Choose a destination your team already checks.',
  },
];

export default function AutomationUseCases() {
  return (
    <section aria-labelledby="automation-use-cases" className="bg-canvas pb-9 pt-2 md:pb-12">
      <div className="shell max-w-6xl">
        <h2 id="automation-use-cases" className="text-center text-display-sm font-bold">
          What can you automate <em className="text-accent">first</em>?
        </h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-3 sm:gap-4 md:mt-7">
          {useCases.map(({ title, icon: Icon, channel, description, destination }) => (
            <article key={title} className="flex flex-col rounded-[24px] border border-surface-border bg-surface p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                  <Icon aria-hidden="true" size={19} />
                </span>
                <span className="text-sm font-medium text-muted">{channel}</span>
              </div>
              <h3 className="mt-4 text-lg font-semibold leading-snug sm:text-xl">{title}</h3>
              <p className="mb-4 mt-2 text-base leading-relaxed text-muted">{description}</p>
              <p className="mt-auto border-t border-surface-border pt-3 text-sm font-medium leading-snug text-ink">{destination}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
