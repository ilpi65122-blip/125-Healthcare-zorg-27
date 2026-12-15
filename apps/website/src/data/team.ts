/** Team members. Confirm wording with each person; photos only with written consent. */
export interface TeamMember { name: string; role: { en: string; nl: string }; focus: { en: string; nl: string } }
export const team: TeamMember[] = [
  {
    name: 'Oscan',
    role: { en: 'Clinical lead', nl: 'Inhoudelijk leidinggevende' },
    focus: { en: 'Clinical care, staff, behavioural scientists and referral sources.', nl: 'TODO(nl-translation)' },
  },
  {
    name: 'Angela',
    role: { en: 'Partner, municipal relations', nl: 'Partner, gemeentelijke relaties' },
    focus: { en: 'Municipal relations, network, coordination and real estate.', nl: 'TODO(nl-translation)' },
  },
  {
    name: 'George',
    role: { en: 'Operations and systems', nl: 'Operatie en systemen' },
    focus: { en: 'Operations, systems and properties.', nl: 'TODO(nl-translation)' },
  },
];
