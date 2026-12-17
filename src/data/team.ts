export type Member = {
  role: string;
  onDemand?: boolean;
};

export const team = {
  leads: {
    talan: { name: "Philippe Chanet", role: "Agentic Program Manager" },
    cma: { name: "Lydia Ouakli" },
  },
  business: {
    talan: [
      { role: "Product Owner" },
      { role: "Proxy PO & QA" },
      { role: "Senior Business Consultant" },
      { role: "UX/UI Consultant", onDemand: true },
    ] as Member[],
    cma: [
      "Audrey Manforti, Jérôme Thibault",
      "Vincent Saubin, Sarah Mezzine, Magali Peycru",
      "Rémy Marssoukine, Isabelle Letard",
    ],
  },
  tech: {
    talan: [
      { role: "Agentic / Harness Tech Lead" },
      { role: "Agentic Engineer" },
      { role: "Agentic Data Engineer" },
      { role: "DevOps Engineer" },
    ] as Member[],
    cma: ["Othman Idiken, Nicolas Correia", "Jérôme Marza, Céline Picard"],
  },
};
