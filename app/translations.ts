type TeamMember = {
  name: string
  role: string
  education: string[]
  expertise: string[]
  languages: string[]
  email: string
}

type TranslationObject = {
  about: {
    title: string
    content: string
    details: string[]
    history: {
      title: string
      content: string[]
    }
    values: {
      title: string
      items: {
        title: string
        description: string
      }[]
    }
  }
  services: {
    title: string
    subtitle: string
    corporate: {
      title: string
      description: string
      details: string[]
    }
    commercial: {
      title: string
      description: string
      details: string[]
    }
    foreign: {
      title: string
      description: string
      details: string[]
    }
    litigation: {
      title: string
      description: string
      details: string[]
    }
    real_estate: {
      title: string
      description: string
      details: string[]
    }
    intellectual: {
      title: string
      description: string
      details: string[]
    }
  }
  team: {
    title: string
    subtitle: string
    members: TeamMember[]
  }
  contact: {
    title: string
    details: string
    form: {
      name: string
      email: string
      message: string
      send: string
      success: string
    }
  }
  hero: {
    title: string
    subtitle: string
    cta: string
  }
  newsletter: {
    title: string
    description: string
    placeholder: string
    button: string
  }
  footer: {
    rights: string
    privacy: string
    terms: string
    followUs: string
  }
}

export const translations: Record<"en" | "fr", TranslationObject> = {
  en: {
    about: {
      title: "About Us",
      content:
        "Founded in 1995, Cabinet Chevalier stands as a leading law firm in Haiti, specializing in business law. Our team of experienced lawyers is committed to providing high-quality legal advice and tailored solutions to meet the needs of our national and international clients.",
      details: [
        "Education: Graduated from the Faculty of Law, State University of Haiti, 1993.",
        "Types of Practice: Administrative, Banking, Civil, Commercial, Criminal (except rape-related cases), Fiscal, Insurance, International (except immigration cases), Labor, Maritime.",
        "Languages: Creole, French, English",
        "Member of the Haitian Bar Association",
      ],
      history: {
        title: "Our History",
        content: [
          "Established in 1995, Cabinet Chevalier began as a small practice focused on commercial law.",
          "Over the years, we have expanded our expertise to cover a wide range of legal services, becoming one of Haiti's most respected law firms.",
          "Today, we serve both local and international clients, maintaining our commitment to excellence and professional integrity.",
        ],
      },
      values: {
        title: "Our Values",
        items: [
          {
            title: "Excellence",
            description:
              "We strive for excellence in every aspect of our practice, ensuring the highest quality legal services for our clients.",
          },
          {
            title: "Integrity",
            description: "We maintain the highest ethical standards and professional integrity in all our dealings.",
          },
          {
            title: "Innovation",
            description: "We embrace innovative solutions while respecting legal traditions and principles.",
          },
        ],
      },
    },
    services: {
      title: "Our Services",
      subtitle: "Comprehensive Legal Solutions for Your Business",
      corporate: {
        title: "Corporate Law",
        description: "Comprehensive assistance in corporate matters and business operations in Haiti.",
        details: [
          "Company formation and registration",
          "Corporate governance and compliance",
          "Mergers and acquisitions",
          "Corporate restructuring",
          "Shareholder agreements",
        ],
      },
      commercial: {
        title: "Commercial Law",
        description: "Expert advice and representation in commercial transactions and disputes.",
        details: [
          "Contract drafting and negotiation",
          "Commercial litigation",
          "Debt recovery",
          "Distribution agreements",
          "Commercial arbitration",
        ],
      },
      foreign: {
        title: "Foreign Investments",
        description: "Strategic guidance for international investors in Haiti.",
        details: [
          "Investment structuring",
          "Regulatory compliance",
          "Local partnership arrangements",
          "Investment protection",
          "Market entry strategy",
        ],
      },
      litigation: {
        title: "Litigation & Dispute Resolution",
        description: "Expert representation in courts and arbitration proceedings.",
        details: [
          "Civil litigation",
          "Commercial disputes",
          "Administrative proceedings",
          "Alternative dispute resolution",
          "International arbitration",
        ],
      },
      real_estate: {
        title: "Real Estate & Construction",
        description: "Comprehensive legal services for real estate transactions and construction projects.",
        details: [
          "Property acquisition and sale",
          "Construction contracts",
          "Land use and zoning",
          "Real estate development",
          "Property disputes",
        ],
      },
      intellectual: {
        title: "Intellectual Property",
        description: "Protection and management of intellectual property rights.",
        details: [
          "Trademark registration",
          "Patent applications",
          "Copyright protection",
          "IP litigation",
          "Licensing agreements",
        ],
      },
    },
    team: {
      title: "Our Team",
      subtitle: "Expert Legal Professionals at Your Service",
      members: [
        {
          name: "Me Martine Chevalier",
          role: "PDG (Avocat Responsable)",
          education: [
            "Faculty of Law, State University of Haiti",
            "Master's in International Business Law, Sorbonne University",
          ],
          expertise: ["Corporate Law", "International Business", "Mergers & Acquisitions"],
          languages: ["Creole", "French", "English"],
          email: "martine.chevalier@cabinetchevalier.com",
        },
        {
          name: "Me Jacques Juno Dorvilier",
          role: "Avocat Associé",
          education: ["Faculty of Law, State University of Haiti", "LLM in Commercial Law, McGill University"],
          expertise: ["Commercial Litigation", "Banking Law", "Insurance Law"],
          languages: ["Creole", "French", "English"],
          email: "jacques.dorvilier@cabinetchevalier.com",
        },
        {
          name: "Me Elysee Jean Chadick",
          role: "Avocat Associé",
          education: ["Faculty of Law, State University of Haiti", "Master's in Business Law, University of Montreal"],
          expertise: ["Corporate Law", "Labor Law", "Administrative Law"],
          languages: ["Creole", "French", "English"],
          email: "elysee.chadick@cabinetchevalier.com",
        },
      ],
    },
    contact: {
      title: "Contact Us",
      details: "Our Contact Details",
      form: {
        name: "Name",
        email: "Email",
        message: "Message",
        send: "Send",
        success: "Thank you for your message. We will contact you shortly.",
      },
    },
    hero: {
      title: "Cabinet Chevalier & Associés",
      subtitle: "Excellence in Legal Services Since 1995",
      cta: "Contact Us",
    },
    newsletter: {
      title: "Legal Updates",
      description: "Subscribe to receive our latest insights on Haitian law and business environment.",
      placeholder: "Your email address",
      button: "Subscribe",
    },
    footer: {
      rights: "All rights reserved.",
      privacy: "Privacy Policy",
      terms: "Terms of Use",
      followUs: "Connect With Us",
    },
  },
  fr: {
    about: {
      title: "À Propos",
      content:
        "Fondé en 1995, Cabinet Chevalier est un cabinet d'avocats de premier plan en Haïti, spécialisé dans le droit des affaires. Notre équipe d'avocats expérimentés s'engage à fournir des conseils juridiques de haute qualité et des solutions sur mesure pour répondre aux besoins de nos clients nationaux et internationaux.",
      details: [
        "Formation : Diplômé de la Faculté de Droit, Université d'État d'Haïti, 1993.",
        "Domaines de pratique : Droit administratif, bancaire, civil, commercial, pénal (sauf affaires de viol), fiscal, des assurances, international (sauf affaires d'immigration), du travail, maritime.",
        "Langues : Créole, Français, Anglais",
        "Membre du Barreau Haïtien",
      ],
      history: {
        title: "Notre Histoire",
        content: [
          "Établi en 1995, Cabinet Chevalier a débuté comme un petit cabinet spécialisé en droit commercial.",
          "Au fil des années, nous avons élargi notre expertise pour couvrir un large éventail de services juridiques, devenant l'un des cabinets d'avocats les plus respectés d'Haïti.",
          "Aujourd'hui, nous servons des clients locaux et internationaux, maintenant notre engagement envers l'excellence et l'intégrité professionnelle.",
        ],
      },
      values: {
        title: "Nos Valeurs",
        items: [
          {
            title: "Excellence",
            description:
              "Nous visons l'excellence dans tous les aspects de notre pratique, assurant des services juridiques de la plus haute qualité pour nos clients.",
          },
          {
            title: "Intégrité",
            description:
              "Nous maintenons les plus hauts standards éthiques et l'intégrité professionnelle dans toutes nos relations.",
          },
          {
            title: "Innovation",
            description:
              "Nous adoptons des solutions innovantes tout en respectant les traditions et principes juridiques.",
          },
        ],
      },
    },
    services: {
      title: "Nos Services",
      subtitle: "Solutions Juridiques Complètes pour Votre Entreprise",
      corporate: {
        title: "Droit des Sociétés",
        description: "Assistance complète en matière de droit des sociétés et opérations commerciales en Haïti.",
        details: [
          "Formation et enregistrement de sociétés",
          "Gouvernance d'entreprise et conformité",
          "Fusions et acquisitions",
          "Restructuration d'entreprise",
          "Accords d'actionnaires",
        ],
      },
      commercial: {
        title: "Droit Commercial",
        description: "Conseil et représentation en matière de transactions commerciales et litiges.",
        details: [
          "Rédaction et négociation de contrats",
          "Contentieux commercial",
          "Recouvrement de créances",
          "Accords de distribution",
          "Arbitrage commercial",
        ],
      },
      foreign: {
        title: "Investissements Étrangers",
        description: "Accompagnement stratégique des investisseurs internationaux en Haïti.",
        details: [
          "Structuration des investissements",
          "Conformité réglementaire",
          "Arrangements de partenariat local",
          "Protection des investissements",
          "Stratégie d'entrée sur le marché",
        ],
      },
      litigation: {
        title: "Contentieux & Résolution des Litiges",
        description: "Représentation experte devant les tribunaux et en arbitrage.",
        details: [
          "Contentieux civil",
          "Litiges commerciaux",
          "Procédures administratives",
          "Résolution alternative des litiges",
          "Arbitrage international",
        ],
      },
      real_estate: {
        title: "Immobilier & Construction",
        description: "Services juridiques complets pour les transactions immobilières et projets de construction.",
        details: [
          "Acquisition et vente de propriétés",
          "Contrats de construction",
          "Utilisation des terres et zonage",
          "Développement immobilier",
          "Litiges immobiliers",
        ],
      },
      intellectual: {
        title: "Propriété Intellectuelle",
        description: "Protection et gestion des droits de propriété intellectuelle.",
        details: [
          "Enregistrement des marques",
          "Demandes de brevets",
          "Protection des droits d'auteur",
          "Contentieux de PI",
          "Accords de licence",
        ],
      },
    },
    team: {
      title: "Notre Équipe",
      subtitle: "Professionnels Juridiques Experts à Votre Service",
      members: [
        {
          name: "Me Martine Chevalier",
          role: "PDG (Avocat Responsable)",
          education: [
            "Faculté de Droit, Université d'État d'Haïti",
            "Master en Droit International des Affaires, Université de la Sorbonne",
          ],
          expertise: ["Droit des Sociétés", "Affaires Internationales", "Fusions et Acquisitions"],
          languages: ["Créole", "Français", "Anglais"],
          email: "martine.chevalier@cabinetchevalier.com",
        },
        {
          name: "Me Jacques Juno Dorvilier",
          role: "Avocat Associé",
          education: ["Faculté de Droit, Université d'État d'Haïti", "LLM en Droit Commercial, Université McGill"],
          expertise: ["Contentieux Commercial", "Droit Bancaire", "Droit des Assurances"],
          languages: ["Créole", "Français", "Anglais"],
          email: "jacques.dorvilier@cabinetchevalier.com",
        },
        {
          name: "Me Elysee Jean Chadick",
          role: "Avocat Associé",
          education: [
            "Faculté de Droit, Université d'État d'Haïti",
            "Maîtrise en Droit des Affaires, Université de Montréal",
          ],
          expertise: ["Droit des Sociétés", "Droit du Travail", "Droit Administratif"],
          languages: ["Créole", "Français", "Anglais"],
          email: "elysee.chadick@cabinetchevalier.com",
        },
      ],
    },
    contact: {
      title: "Contactez-nous",
      details: "Nos Coordonnées",
      form: {
        name: "Nom",
        email: "Email",
        message: "Message",
        send: "Envoyer",
        success: "Merci pour votre message. Nous vous contacterons prochainement.",
      },
    },
    hero: {
      title: "Cabinet Chevalier & Associés",
      subtitle: "Excellence en Services Juridiques Depuis 1995",
      cta: "Contactez-nous",
    },
    newsletter: {
      title: "Actualités Juridiques",
      description:
        "Abonnez-vous pour recevoir nos dernières analyses sur le droit et l'environnement des affaires en Haïti.",
      placeholder: "Votre adresse email",
      button: "S'abonner",
    },
    footer: {
      rights: "Tous droits réservés.",
      privacy: "Politique de confidentialité",
      terms: "Conditions d'utilisation",
      followUs: "Suivez-nous",
    },
  },
}

