# Usability and accessibility mapping

This mapping records how the current Servora site supports Nielsen Norman's 10 usability heuristics, Shneiderman's 8 Golden Rules, and selected WCAG 2.1 AA criteria. It describes implemented interface behavior; it is not a claim of independent WCAG certification.

## Nielsen Norman's 10 usability heuristics

| Heuristic | Site implementation |
| --- | --- |
| Visibility of system status | The current section is marked in navigation; project subviews update the URL and document title; contact submissions display a live status message. |
| Match between system and the real world | Navigation and page headings use familiar labels; team profiles explain each member's displayed role in plain language. |
| User control and freedom | Standard links support browser navigation; project views support Back/Forward and persistent section navigation; profile and project views provide clear return links; Escape closes the mobile menu. |
| Consistency and standards | Shared navigation, focus styling, buttons, headings, cards, and spacing are used throughout the pages. |
| Error prevention | Contact fields use native input types, visible labels, required constraints, and browser validation. |
| Recognition rather than recall | Page titles, current navigation state, member roles, form labels, and section headings keep key context visible; profile pages show direct links to every teammate. |
| Flexibility and efficiency of use | Keyboard-operable links and controls, a skip link, browser history, responsive project navigation, and previous/next profile links support different ways of using the site. |
| Aesthetic and minimalist design | Content is grouped under descriptive headings; decorative icons are hidden from assistive technology where appropriate. |
| Help users recognize, diagnose, and recover from errors | Contact submission feedback distinguishes success from failure; unknown member links explain the issue and offer a route back to the team. |
| Help and documentation | The Contact page provides direct email and phone links, office location, and working hours. |

## Shneiderman's 8 Golden Rules

| Golden Rule | Site implementation |
| --- | --- |
| Strive for consistency | Shared site navigation and consistent interaction patterns across pages. |
| Seek universal usability | Responsive layouts, semantic HTML controls, keyboard access, and visible focus indicators. |
| Offer informative feedback | Active navigation state, project URL/title changes, and announced contact-form feedback. |
| Design dialogs to yield closure | Project subviews present a clear heading and return/next actions; form responses identify the result. |
| Prevent errors | Native form validation, visible labels, email/telephone input semantics, and descriptive links. |
| Permit easy reversal of actions | Browser Back/Forward and explicit return links from project and member details. |
| Support an internal locus of control | Users choose navigation and profile links; Escape dismisses the mobile menu without changing page context. |
| Reduce short-term memory load | Member cards show names and roles before selection; profile pages repeat identity and role with focused role details. |

## WCAG 2.1 AA implementation mapping

| WCAG success criterion | Supporting implementation |
| --- | --- |
| 1.1.1 Non-text Content (A) | Informative team portraits have text alternatives; decorative graphics are marked as decorative. |
| 1.3.1 Info and Relationships (A) | Landmarks, heading structure, explicit form labels, navigation labels, and scoped table headers expose structure. |
| 1.3.2 Meaningful Sequence (A) | DOM order follows the visual reading and interaction sequence. |
| 1.3.4 Orientation (AA) | Responsive layouts do not lock content to a single screen orientation. |
| 1.4.3 Contrast (Minimum) (AA) | Navigation and form placeholder colors use stronger contrast; text and controls retain explicit foreground/background styling. |
| 1.4.4 Resize Text (AA) | Text uses scalable CSS sizing and responsive layout utilities. |
| 1.4.10 Reflow (AA) | Layouts adapt to narrow viewports; wide data tables are placed in a horizontally scrollable region. |
| 2.1.1 Keyboard (A) | Navigation and actions use native links and buttons and are keyboard operable. |
| 2.1.2 No Keyboard Trap (A) | The mobile menu does not trap focus and can be dismissed with Escape. |
| 2.4.1 Bypass Blocks (A) | Every page provides a visible-on-focus skip link to the main content. |
| 2.4.3 Focus Order (A) | Interactive controls follow document order; project subview changes move focus to the new heading. |
| 2.4.4 Link Purpose (In Context) (A) | Team cards have visible profile actions and profile-specific accessible names; member navigation, project section navigation, social links, and return links describe their destination. |
| 2.4.6 Headings and Labels (AA) | Pages use descriptive headings and visible labels for form fields. |
| 2.4.7 Focus Visible (AA) | Keyboard focus has a high-contrast outline; focused project headings remain visually identifiable. |
| 3.2.3 Consistent Navigation (AA) | Primary navigation retains the same order and labels across pages. |
| 3.3.1 Error Identification (A) | Required fields and typed inputs use native browser validation; submission feedback identifies failure. |
| 3.3.2 Labels or Instructions (A) | Contact fields have visible labels; required fields use native required semantics. |
| 4.1.2 Name, Role, Value (A) | Native elements are used for controls; the mobile menu exposes its expanded state and controlled region. |
| 4.1.3 Status Messages (AA) | Contact form feedback uses a polite live status region. |

### Validation notes

The mappings above identify implemented support, not a complete conformance audit. Automated checks and manual keyboard, screen-reader, zoom/reflow, and contrast testing are still needed before making a formal WCAG 2.1 AA conformance claim.
