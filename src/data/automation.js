import { Globe, MessageSquare, PhoneCall, Search, Workflow } from 'lucide-react';

export const SERVICE_AREAS = [
  {
    id: 'websites', label: 'Websites', icon: Globe, title: 'Websites and landing pages',
    copy: 'Give visitors a clear place to learn about a service and send an enquiry. Forms, chat and booking can be connected to the way your team follows up.',
    example: 'A landing page sends a site-visit request to the project team with the location and preferred day.',
    to: '/3d-websites', linkLabel: 'Explore 3D Websites',
  },
  {
    id: 'chatbots', label: 'Chatbots', icon: MessageSquare, title: 'AI chatbots',
    copy: 'A website assistant answers from information you approve, asks for relevant details and can route unresolved questions to your team.',
    example: 'A visitor asks what an introductory call covers. The chatbot answers from your FAQ and shares the booking link when asked.',
    to: '#workflow', linkLabel: 'See the enquiry example',
  },
  {
    id: 'voice', label: 'Voice agents', icon: PhoneCall, title: 'Inbound AI voice agents',
    copy: 'An assistant answers incoming calls, uses approved answers and captures what the caller needs. Your phone setup and staff availability determine the handoff.',
    example: 'A caller asks about opening hours after your office closes. Reception gets a callback note with the request and contact details.',
    to: '/voice-agents', linkLabel: 'Explore AI Voice Agents',
  },
  {
    id: 'workflow', label: 'Workflows', icon: Workflow, title: 'Workflow automation',
    copy: 'Move routine enquiries into a tool your team already uses, assign them to the right person and set up approved follow-ups. Routine reporting is a planned capability.',
    example: 'A new enquiry becomes a lead record and creates a follow-up task for the person who handles that service.',
    to: '#workflow', linkLabel: 'Explore the example workflow',
  },
  {
    id: 'seo', label: 'SEO', icon: Search, title: 'SEO and ongoing growth support',
    copy: 'Ongoing SEO is planned. Potential work includes page structure, metadata, crawlability, internal links and reporting. The priorities depend on the site and what you want to measure.',
    example: 'On a service page, we would check whether search engines can find significant pages and track search impressions and clicks where Search Console is available.',
    to: '#faq', linkLabel: 'Read the SEO FAQ',
  },
];

export const FAQS = [
  {
    q: 'Can you work with our existing website and tools?',
    a: 'Often, yes. An existing website may support an embedded assistant or connected form. We check your platform, account access and the tools you use for email, calendars, spreadsheets or lead management before agreeing on the setup.',
  },
  {
    q: 'What information does the chatbot use?',
    a: 'It answers from the business information you approve, such as service details, opening hours and intake questions. You review the answers and the handoff rules before launch.',
  },
  {
    q: 'What happens when it cannot answer?',
    a: 'It tells the visitor when it lacks an approved answer and follows the handoff you choose. Depending on the setup, that might mean taking callback details or directing the visitor to your team.',
  },
  {
    q: 'Where does an enquiry go?',
    a: 'We agree on where your team should receive the enquiry and which details it needs. With the right access, that can be a team inbox, spreadsheet, lead system or follow-up task.',
  },
  {
    q: 'What SEO work is planned, and what could we measure?',
    a: 'Ongoing SEO is planned. Work could include checking indexing, improving page titles and internal links, or reviewing performance. What we measure depends on scope and access, such as impressions, search clicks or enquiries attributed to search.',
  },
];
