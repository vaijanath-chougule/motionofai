import { Bell, Bot, ClipboardList, FileText, PhoneCall, UserRound } from 'lucide-react';

export const ENQUIRY_STEPS = [
  {
    label: 'Website enquiry', icon: FileText, title: 'A visitor requests a site visit',
    quote: 'Morgan Lee: Could someone visit next week to discuss our office refit?',
    caption: 'The visitor sends a request through the website form.',
  },
  {
    label: 'Details captured', icon: Bot, title: 'The assistant captures the visit details',
    fields: [['Project', 'Office refit'], ['Location', 'Westside'], ['Preferred time', 'Tuesday morning']],
    caption: 'The assistant uses the team’s approved intake questions to gather the details.',
  },
  {
    label: 'Lead record created', icon: ClipboardList, title: 'The request becomes a lead record',
    fields: [['Contact', 'Morgan Lee'], ['Request', 'Office refit site visit'], ['Status', 'Ready for review']],
    caption: 'The team can find the enquiry and its details in one place.',
  },
  {
    label: 'Team notified', icon: Bell, title: 'The project team gets a handoff note',
    fields: [['Sent to', 'Project enquiries inbox'], ['They receive', 'Visit request, location and preferred time'], ['Next step', 'Reply to Morgan with a time']],
    caption: 'The project team checks availability and follows up.',
  },
];

export const CALL_JOURNEY = [
  {
    label: 'Call', icon: PhoneCall, title: 'An incoming call after hours',
    quote: 'Caller: Are you open tomorrow? I’d like someone to call me about an appointment.',
    caption: 'An inbound assistant answers and identifies the reason for the call.',
  },
  {
    label: 'Reply', icon: Bot, title: 'An answer from approved information',
    quote: 'Assistant: The office opens at 9. I can take your details and ask reception to call.',
    caption: 'The assistant shares the office hours and confirms the callback details.',
  },
  {
    label: 'Handoff', icon: UserRound, title: 'Reception gets a callback note',
    fields: [['Sent to', 'Reception'], ['Caller request', 'Discuss an appointment'], ['What staff receive', 'Name, callback number and preferred time']],
    caption: 'Staff can return the call with the context they need.',
  },
];
