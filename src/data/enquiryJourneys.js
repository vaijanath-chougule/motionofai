import { Bell, Bot, ClipboardList, FileText, Mail, PhoneCall, UserRound } from 'lucide-react';

export const ENQUIRY_STEPS = [
  {
    label: 'Enquiry arrives', icon: FileText, title: 'A visitor requests a site visit',
    quote: 'Morgan Lee: Could someone visit next week to discuss our office refit?',
    caption: 'The form passes Morgan’s request to the workflow, so nobody has to check a separate inbox for it.',
  },
  {
    label: 'Reply sent', icon: Mail, title: 'Morgan gets an acknowledgement',
    quote: 'Thanks for your office refit enquiry, Morgan. The project team will check availability and get back to you.',
    caption: 'The workflow sends an approved acknowledgement, so the team can skip writing the first reply.',
  },
  {
    label: 'Details saved', icon: ClipboardList, title: 'The request becomes a lead record',
    fields: [['Contact', 'Morgan Lee'], ['Request', 'Office refit site visit'], ['Location', 'Westside'], ['Preferred time', 'Tuesday morning']],
    caption: 'The workflow saves the form details in a lead record, so the team can skip copying them into another tool.',
  },
  {
    label: 'Team notified', icon: Bell, title: 'The project team gets a handoff note',
    fields: [['Sent to', 'Project enquiries inbox'], ['They receive', 'Visit request, location and preferred time'], ['Next step', 'Reply to Morgan with a time']],
    caption: 'The notification replaces a manual reminder. The project team still checks availability and confirms the next step with Morgan.',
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
