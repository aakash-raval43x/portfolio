/**
 * Internship work write-up for the Alian Software internship, written for
 * recruiters and HR readers: plain language first, technical detail second.
 *
 * Lives here (not in JSX) so the copy can be edited without touching components.
 */

export const alianhubWork = {
  route: '/alianhub-work',
  pageLabel: 'AlianHub work',
  company: 'Alian Software',
  product: 'AlianHub',
  role: 'AI Engineer Intern',
  duration: '5 months',
  period: 'August 3, 2026 – January 3, 2027',
  location: 'Nadiad, Gujarat, India',
  tagline:
    'AI features built inside AlianHub — the project management platform Alian Software builds and ships to real delivery teams.',

  /* Two short paragraphs an HR reader can skim before any technical detail. */
  summary:
    'During my internship at Alian Software I worked as an AI Engineer on AlianHub, the company’s own project management platform. My work was focused on the AI side of the product: making the platform answer questions in plain English, and making it usable as a set of tools by external AI assistants.',
  context:
    'AlianHub is a live product. Teams use it every day to run projects, sprints, tasks, time logs and documents. That meant everything I built had to work against real data, respect what each user is allowed to see, and fail safely when the AI gets something wrong — not just work in a demo.',

  /* Quick-scan stats for the top of the page. */
  highlights: [
    { label: 'Duration', value: '5 months' },
    { label: 'Role', value: 'AI Engineer Intern' },
    { label: 'Live AI features', value: '2 shipped' },
    { label: 'Environment', value: 'Production product' },
  ],

  workSection: {
    title: 'Live project work',
    subtitle: 'Both features are running in the product — open them from the links below.',
  },

  /* The live work, each with a link HR / a reviewer can open and try. */
  liveWork: [
    {
      title: 'Ask AI — in-app AI assistant',
      status: 'Live',
      links: [
        {
          href: 'https://demo.alianhub.com/#/6af945ee6fe030b82a87d882/ai/ask',
          label: 'Open Ask AI',
        },
      ],
      plain:
        'A chat box inside AlianHub. A user types a normal question — “what is overdue in this sprint?”, “summarise this task for me”, “who is free this week?” — and gets an answer built from their own live workspace, instead of having to dig through screens and filters.',
      work: [
        'Built the request flow behind the Ask AI screen: user question in, model response streamed back into the UI.',
        'Designed the context layer — selecting the right project, list, task, dates and member data to send with each question so answers stay grounded in real records instead of guesses.',
        'Wrote and iterated on the prompts that decide how the assistant answers, what it refuses, and when it asks a follow-up question.',
        'Connected product actions as tools the model can call, so a question can turn into a real read or update in AlianHub.',
        'Handled the unglamorous parts: empty workspaces, long conversations, date and time-zone correctness, and graceful fallbacks when a model call fails.',
      ],
      stack: ['LLM APIs', 'Prompt & context engineering', 'Tool calling', 'Node.js', 'React'],
    },
    {
      title: 'MCP integration — AlianHub as tools for AI assistants',
      status: 'Live',
      links: [
        {
          href: 'https://demo.alianhub.com/#/6af945ee6fe030b82a87d882/ai/customize',
          label: 'Open MCP integration',
        },
      ],
      plain:
        'MCP (Model Context Protocol) is the standard that lets an outside AI assistant plug into a system and actually use it. This screen is where a workspace connects AlianHub to an AI client — so the assistant can list projects, search tasks, create a task or log time on the user’s behalf, from wherever they already work.',
      work: [
        'Exposed AlianHub capabilities as MCP tools — projects, tasks, lists, comments, time logs — each with a clear schema and a description the model can act on correctly.',
        'Scoped every tool to the connected user’s own permissions, so an assistant can never read or change more than the person behind it can.',
        'Validated and normalised tool inputs (ids, dates, statuses, assignees) so a confident-but-wrong model call is rejected instead of corrupting data.',
        'Separated read tools from write tools and made changes traceable back to the person the assistant acted for.',
        'Tested the integration end to end from real AI clients and wrote the setup notes so a workspace can enable it without help.',
      ],
      stack: ['MCP server', 'Tool schema design', 'Auth & permission scoping', 'Node.js', 'REST APIs'],
    },
  ],

  /* Skills, grouped the way a hiring team reads them. */
  skills: [
    {
      category: 'AI Engineering',
      summary: 'Turning a model into a feature that holds up in production.',
      items: [
        'LLM integration',
        'Prompt engineering',
        'Context engineering',
        'Streaming responses',
        'Evaluation & iteration',
        'Token and cost awareness',
        'Failure handling & fallbacks',
      ],
    },
    {
      category: 'AI Agents & MCP',
      summary: 'Letting a model do things, safely, inside a real system.',
      items: [
        'AI agents',
        'Tool / function calling',
        'MCP server development',
        'Tool schema design',
        'Permission scoping',
        'Guardrails & input validation',
        'Multi-step task execution',
      ],
    },
    {
      category: 'Engineering',
      summary: 'The full-stack work an AI feature sits on top of.',
      items: [
        'Node.js',
        'Express.js',
        'React.js',
        'REST APIs',
        'MongoDB',
        'Python',
        'Git & GitHub',
        'Docker',
      ],
    },
    {
      category: 'Ways of working',
      summary: 'How the work actually got shipped with a team.',
      items: [
        'Sprint-based delivery',
        'Writing clear task updates',
        'Code review',
        'QA & bug triage',
        'Technical documentation',
        'Working with a team lead',
      ],
    },
  ],

  /* "What I learned" — deliberately plain, no jargon. */
  learnings: [
    {
      title: 'Context beats model choice',
      detail:
        'Most of the quality of an AI feature comes from what you put in front of the model — the right records, in the right shape, at the right time. Prompt wording matters far less than that.',
    },
    {
      title: 'An AI feature needs guardrails, not just answers',
      detail:
        'Permissions, input validation and a sane response when the model is wrong are the difference between a demo and something a company can put in front of customers.',
    },
    {
      title: 'Testing something non-deterministic',
      detail:
        'The same question can return two different answers. I learned to test behaviour and boundaries — did it use the right data, did it refuse what it should refuse — rather than exact wording.',
    },
    {
      title: 'Shipping inside a real product',
      detail:
        'Working in sprints, taking review feedback, and releasing to a product with live users taught me to scope small, ship, and improve on feedback instead of building everything at once.',
    },
  ],

  /* Closing note for a recruiter reading top to bottom. */
  closing:
    'Both features are live and can be opened from the links above. I’m happy to walk through the design decisions, the prompt and context layer, or the MCP tool definitions in detail.',
}

export default alianhubWork
